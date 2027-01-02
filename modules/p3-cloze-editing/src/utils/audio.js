import { audioMap } from './audioMap.js';
import { toSpokenText } from './spokenText.js';

export const DEFAULT_SPEECH_RATE = 0.88; // Comfortable 0.85–0.90 teacher speed for Primary 3 learners
export const SPEECH_RATE_OPTIONS = [0.85, 0.88, 0.95];

export const RIGHT_VOICE_PHRASE = "Excellent! That's correct. You did a great job!";
export const WRONG_VOICE_PHRASE = "Good try! Let's think again. Look carefully at the sentence.";
export const HINT_VOICE_PREFIX = "Here's a little clue to help you.";

let activeAudio = null;
let activePlayId = 0;
let activeTimerId = null;
let proxyDisabled = false;
const clipCache = new Map();
const listeners = new Set();

const voiceState = {
  speaking: false,
  paused: false,
  blocked: false,
  rate: DEFAULT_SPEECH_RATE,
  unlocked: false,
  lastItems: null,
  lastKey: '',
};

function emitState() {
  const snapshot = {
    speaking: voiceState.speaking,
    paused: voiceState.paused,
    blocked: voiceState.blocked,
    rate: voiceState.rate,
    unlocked: voiceState.unlocked,
    hasReplay: Boolean(voiceState.lastItems && voiceState.lastItems.length),
  };
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {}
  });
}

export function subscribeAudioState(fn) {
  listeners.add(fn);
  fn({
    speaking: voiceState.speaking,
    paused: voiceState.paused,
    blocked: voiceState.blocked,
    rate: voiceState.rate,
    unlocked: voiceState.unlocked,
    hasReplay: Boolean(voiceState.lastItems && voiceState.lastItems.length),
  });
  return () => listeners.delete(fn);
}

export function getAudioState() {
  return {
    speaking: voiceState.speaking,
    paused: voiceState.paused,
    blocked: voiceState.blocked,
    rate: voiceState.rate,
    unlocked: voiceState.unlocked,
    hasReplay: Boolean(voiceState.lastItems && voiceState.lastItems.length),
  };
}

export function getSpeechRate() {
  return voiceState.rate;
}

export function setSpeechRate(nextRate) {
  const clamped = Math.max(0.75, Math.min(1.15, Number(nextRate) || DEFAULT_SPEECH_RATE));
  voiceState.rate = clamped;
  if (activeAudio) {
    try {
      activeAudio.playbackRate = clamped;
    } catch {}
  }
  emitState();
}

export function unlockAudioFromGesture() {
  voiceState.unlocked = true;
  voiceState.blocked = false;
  emitState();
}

export function resolveAssetUrl(path) {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${String(path).replace(/^\//, '')}`;
}

export function stopAudio() {
  activePlayId += 1;
  if (activeTimerId) {
    clearTimeout(activeTimerId);
    activeTimerId = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio = null;
  }
  voiceState.speaking = false;
  voiceState.paused = false;
  emitState();
}

export function pauseAudio() {
  if (!voiceState.speaking || voiceState.paused) return;
  if (activeAudio) {
    try {
      activeAudio.pause();
    } catch {}
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.pause();
    } catch {}
  }
  voiceState.paused = true;
  emitState();
}

export function resumeAudio() {
  if (!voiceState.paused) return;
  voiceState.paused = false;
  if (activeAudio) {
    try {
      activeAudio.play();
    } catch {}
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.resume();
    } catch {}
  }
  emitState();
}

async function fetchNarrationUrl(text, style = 'statement') {
  if (!text) return null;
  const spoken = toSpokenText(text);
  if (audioMap[text] || audioMap[spoken]) {
    return resolveAssetUrl(audioMap[text] || audioMap[spoken]);
  }
  if (proxyDisabled) return null;

  const key = `${style}|${spoken}`;
  if (clipCache.has(key)) return clipCache.get(key);

  try {
    const res = await fetch(resolveAssetUrl('api/elevenlabs'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: spoken, style }),
    });
    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      clipCache.set(key, url);
      return url;
    }
    if (res.status === 401 || res.status === 403 || res.status === 404 || res.status === 503) {
      proxyDisabled = true;
    }
  } catch {
    // Graceful browser SpeechSynthesis fallback below
  }
  return null;
}

function playSingleClip(text, style, playToken, onError) {
  return new Promise(async (resolve) => {
    if (activePlayId !== playToken || !text) {
      resolve();
      return;
    }
    const spoken = toSpokenText(text);
    if (!spoken) {
      resolve();
      return;
    }

    try {
      const url = await fetchNarrationUrl(text, style);
      if (activePlayId !== playToken) {
        resolve();
        return;
      }

      if (url) {
        const audio = new Audio(url);
        audio.playbackRate = voiceState.rate;
        activeAudio = audio;
        audio.onended = () => {
          if (activeAudio === audio) activeAudio = null;
          resolve();
        };
        audio.onerror = () => {
          if (activeAudio === audio) activeAudio = null;
          if (onError) onError('Audio clip could not be played.');
          resolve();
        };
        try {
          await audio.play();
          voiceState.blocked = false;
          voiceState.unlocked = true;
          emitState();
        } catch (err) {
          if (activeAudio === audio) activeAudio = null;
          if (err && err.name === 'NotAllowedError') {
            voiceState.blocked = true;
            emitState();
          }
          resolve();
        }
        return;
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(spoken);
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const preferred =
          voices.find((v) => /singapore|en-sg/i.test(`${v.lang} ${v.name}`)) ||
          voices.find((v) => /alice|natural|aria|jenny|libby|samantha|zira|uk english female/i.test(v.name)) ||
          voices.find((v) => /en-gb|en-au|en/i.test(v.lang));
        if (preferred) utter.voice = preferred;
        utter.lang = preferred?.lang || 'en-GB';
        utter.rate = voiceState.rate;
        utter.pitch = 1.04;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
        return;
      }
    } catch {
      if (onError) onError('Audio could not start.');
    }
    resolve();
  });
}

function waitPause(ms, playToken) {
  return new Promise((resolve) => {
    if (!ms || ms <= 0 || activePlayId !== playToken) {
      resolve();
      return;
    }
    activeTimerId = setTimeout(() => {
      activeTimerId = null;
      resolve();
    }, ms);
  });
}

/**
 * Queued sequential narrator with natural Primary 3 pauses, cancelling any prior speech cleanly.
 * Each item: string OR { text, style?: string, pauseAfter?: number }
 */
export async function speakSequence(items = [], { muted = false, dedupeKey = '', onEnd, onError } = {}) {
  const normalized = (items || [])
    .map((item) => (typeof item === 'string' ? { text: item, style: 'statement', pauseAfter: 350 } : item))
    .filter((item) => item && item.text && String(item.text).trim().length > 0);

  if (!normalized.length) {
    if (onEnd) onEnd();
    return;
  }

  // Prevent accidental duplicate replay on rapid React double-renders
  if (dedupeKey && voiceState.speaking && voiceState.lastKey === dedupeKey) {
    return;
  }

  voiceState.lastItems = normalized;
  voiceState.lastKey = dedupeKey || '';
  stopAudio();

  if (muted) {
    emitState();
    if (onEnd) onEnd();
    return;
  }

  const token = activePlayId;
  voiceState.speaking = true;
  voiceState.paused = false;
  emitState();

  for (let i = 0; i < normalized.length; i += 1) {
    if (activePlayId !== token) break;
    const step = normalized[i];
    await playSingleClip(step.text, step.style || 'statement', token, onError);
    if (activePlayId !== token) break;
    if (i < normalized.length - 1 && step.pauseAfter) {
      await waitPause(step.pauseAfter, token);
    }
  }

  if (activePlayId === token) {
    voiceState.speaking = false;
    voiceState.paused = false;
    emitState();
    if (onEnd) onEnd();
  }
}

/**
 * Single utterance helper (backwards-compatible across ReadAloudButton & tap handlers).
 */
export function playOnTap(text, { muted = false, style = 'statement', dedupeKey = '', onEnd, onError } = {}) {
  if (!text) {
    if (onEnd) onEnd();
    return Promise.resolve();
  }
  return speakSequence([{ text, style, pauseAfter: 0 }], { muted, dedupeKey, onEnd, onError });
}

/**
 * Replays the most recent page, lesson, or question narration.
 */
export function replayLastAudio(muted = false) {
  if (!voiceState.lastItems || !voiceState.lastItems.length) return;
  unlockAudioFromGesture();
  speakSequence(voiceState.lastItems, { muted, dedupeKey: '' });
}

/**
 * Child-friendly answer feedback: warm encouragement + simple explanation.
 */
export function speakRightWrong(isCorrect, muted = false, detailText = '') {
  if (muted) return;
  if (isCorrect) {
    const seq = [{ text: RIGHT_VOICE_PHRASE, style: 'celebration', pauseAfter: detailText ? 320 : 0 }];
    if (detailText) seq.push({ text: detailText, style: 'statement', pauseAfter: 0 });
    speakSequence(seq, { muted });
  } else {
    const seq = [{ text: WRONG_VOICE_PHRASE, style: 'encouragement', pauseAfter: detailText ? 320 : 0 }];
    if (detailText) seq.push({ text: detailText, style: 'instruction', pauseAfter: 0 });
    speakSequence(seq, { muted });
  }
}

/**
 * Speaks a gentle clue hint with warm lead-in.
 */
export function speakHint(hintText, muted = false) {
  if (muted || !hintText) return;
  speakSequence(
    [
      { text: HINT_VOICE_PREFIX, style: 'encouragement', pauseAfter: 280 },
      { text: hintText, style: 'instruction', pauseAfter: 0 },
    ],
    { muted }
  );
}
