import { AUDIO_MANIFEST } from '../data/audioManifest.js';

/**
 * Primary 3 Audio Playback Engine — Matched to Primary 2 ElevenLabs Architecture:
 * 1. Pre-generated MP3 assets via AUDIO_MANIFEST (when generated via `npm run generate-audio`).
 * 2. Live secure server-side `/api/elevenlabs` synthesis using Alice (`Xb7hH8MSUJpSbSDYk0k2`,
 *    model `eleven_multilingual_v2`) with in-memory Blob caching, in-flight request deduplication,
 *    next-scene preloading (`preloadAudioTurns`), and timeout guards.
 * 3. Graceful browser SpeechSynthesis fallback ONLY if backend is unconfigured or unreachable.
 * 4. Guarantees zero overlapping narration via unique Symbol tokens, clean cancellation on
 *    scene/lesson transitions, Pause/Resume/Stop/Replay, and browser autoplay detection.
 */

const clipCache = new Map();
const inflightRequests = new Map();

let activeToken = null;
let activeAudioEl = null;
let activeTimeout = null;
let isPausedState = false;
let pauseResolver = null;
let apiStatusTs = 0;
let apiConfigured = false;
let audioUnlocked = false;
let autoplayBlockedState = false;

const STATUS_TTL_MS = 30000;
const stopListeners = new Set();
const autoplayListeners = new Set();

export function subscribeAudioReset(listener) {
  stopListeners.add(listener);
  return () => stopListeners.delete(listener);
}

export function subscribeAutoplayState(listener) {
  autoplayListeners.add(listener);
  return () => autoplayListeners.delete(listener);
}

function notifyStopListeners() {
  for (const fn of stopListeners) {
    try { fn(); } catch { /* ignore */ }
  }
}

function notifyAutoplayListeners() {
  const snap = { audioUnlocked, autoplayBlocked: autoplayBlockedState };
  for (const fn of autoplayListeners) {
    try { fn(snap); } catch { /* ignore */ }
  }
}

export function getAutoplayState() {
  return { audioUnlocked, autoplayBlocked: autoplayBlockedState };
}

export function markAudioUnlocked() {
  if (!audioUnlocked || autoplayBlockedState) {
    audioUnlocked = true;
    autoplayBlockedState = false;
    notifyAutoplayListeners();
  }
}

function resolveAssetUrl(relPath) {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${String(relPath).replace(/^\//, '')}`;
}

export async function checkAudioBackendStatus({ force = false } = {}) {
  const now = Date.now();
  if (!force && apiStatusTs > 0 && now - apiStatusTs < STATUS_TTL_MS) {
    return apiConfigured;
  }
  try {
    const res = await fetch(resolveAssetUrl('api/elevenlabs'), {
      method: 'GET',
      signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(4000) : undefined,
    });
    if (res.ok) {
      const data = await res.json();
      apiConfigured = Boolean(data?.configured);
    } else {
      apiConfigured = false;
    }
  } catch {
    apiConfigured = false;
  }
  apiStatusTs = Date.now();
  return apiConfigured;
}

export function stopAllAudio() {
  activeToken = null;
  isPausedState = false;
  if (pauseResolver) {
    const fn = pauseResolver;
    pauseResolver = null;
    fn();
  }
  if (activeTimeout) {
    clearTimeout(activeTimeout);
    activeTimeout = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.ontimeupdate = null;
    } catch { /* ignore */ }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
  notifyStopListeners();
}

export function pauseCurrentAudio() {
  isPausedState = true;
  if (activeAudioEl && !activeAudioEl.paused) {
    try { activeAudioEl.pause(); } catch { /* ignore */ }
  }
  if (typeof window !== 'undefined' && window.speechSynthesis?.speaking) {
    try { window.speechSynthesis.pause(); } catch { /* ignore */ }
  }
}

export function resumeCurrentAudio() {
  isPausedState = false;
  if (pauseResolver) {
    const fn = pauseResolver;
    pauseResolver = null;
    fn();
  }
  if (activeAudioEl && activeAudioEl.paused) {
    activeAudioEl.play().then(() => markAudioUnlocked()).catch(() => {});
  }
  if (typeof window !== 'undefined' && window.speechSynthesis?.paused) {
    try { window.speechSynthesis.resume(); } catch { /* ignore */ }
  }
}

function makeCacheKey(text, style = 'narration') {
  return `alice|${style}|${String(text || '').trim()}`;
}

async function fetchElevenLabsClip({ text, style = 'narration', forceStatusCheck = false }) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return null;

  const key = makeCacheKey(cleanText, style);
  if (clipCache.has(key)) return clipCache.get(key);
  if (inflightRequests.has(key)) return inflightRequests.get(key);

  const isReady = await checkAudioBackendStatus({ force: forceStatusCheck });
  if (!isReady) return null;

  const req = (async () => {
    try {
      const res = await fetch(resolveAssetUrl('api/elevenlabs'), {
        method: 'POST',
        signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, style, voiceRole: 'narrator' }),
      });
      if (res.ok) {
        const blob = await res.blob();
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          clipCache.set(key, url);
          return url;
        }
      }
      if (res.status === 401 || res.status === 403 || res.status === 503) {
        apiConfigured = false;
        apiStatusTs = Date.now();
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(key);
    }
  })();

  inflightRequests.set(key, req);
  return req;
}

/**
 * Quietly warm the cache for upcoming Story scenes so automatic progression
 * (Scene 1 -> 2 -> 3 -> 4) transitions cleanly without extra wait time.
 */
export function preloadAudioTurns(turns = []) {
  if (!Array.isArray(turns) || turns.length === 0 || typeof window === 'undefined') return;
  turns.forEach((turn) => {
    const text = String(turn?.text || '').trim();
    if (!text) return;
    if (turn.file) {
      try {
        const el = new Audio();
        el.preload = 'auto';
        el.src = resolveAssetUrl(turn.file);
        el.load();
      } catch { /* ignore */ }
      return;
    }
    const key = makeCacheKey(text, turn.style || 'narration');
    if (clipCache.has(key) || inflightRequests.has(key)) return;
    // Fire-and-forget cache warm (uses existing deduplication!)
    fetchElevenLabsClip({ text, style: turn.style || 'narration' }).catch(() => {});
  });
}

async function waitIfPaused(token) {
  while (isPausedState && activeToken === token) {
    await new Promise((resolve) => { pauseResolver = resolve; });
  }
  return activeToken === token;
}

function waitPause(ms, token) {
  return new Promise((resolve) => {
    activeTimeout = setTimeout(() => {
      activeTimeout = null;
      resolve(activeToken === token);
    }, ms);
  });
}

function playAudioUrl(url, token, { onProgress } = {}) {
  return new Promise((resolve, reject) => {
    if (activeToken !== token) return resolve(false);
    const audio = new Audio(url);
    activeAudioEl = audio;
    let settled = false;

    const loadTimer = setTimeout(() => {
      if (!settled && !isPausedState && activeAudioEl === audio && audio.readyState < 2) {
        settled = true;
        activeAudioEl = null;
        reject(new Error('Audio took too long to load. Tap Retry to play again.'));
      }
    }, 15000);

    const cleanup = () => {
      clearTimeout(loadTimer);
      if (activeAudioEl === audio) activeAudioEl = null;
    };

    audio.ontimeupdate = () => {
      if (activeToken === token && audio.duration > 0 && onProgress) {
        onProgress(Math.min(1, audio.currentTime / audio.duration));
      }
    };
    audio.onended = () => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(activeToken === token);
    };
    audio.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Audio clip could not be played.'));
    };

    audio.play()
      .then(() => markAudioUnlocked())
      .catch((err) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (err?.name === 'NotAllowedError') {
          const e = new Error('AUTOPLAY_BLOCKED');
          e.code = 'AUTOPLAY_BLOCKED';
          reject(e);
        } else {
          reject(err);
        }
      });
  });
}

function speakBrowserFallback(text, { rate = 0.92, pitch = 1.03 }, token, { onProgress } = {}) {
  return new Promise((resolve) => {
    if (activeToken !== token) return resolve(false);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      const est = Math.min(4200, Math.max(1600, text.split(/\s+/).length * 250));
      const start = Date.now();
      const t = setInterval(() => {
        if (activeToken !== token) { clearInterval(t); return resolve(false); }
        const frac = Math.min(1, (Date.now() - start) / est);
        if (onProgress) onProgress(frac);
        if (frac >= 1) { clearInterval(t); resolve(true); }
      }, 150);
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const english = voices.filter((v) => /^en/i.test(v.lang));
    const v = english.find((x) => /alice|libby|aria|jenny|samantha|zira|female/i.test(x.name)) || english[0];
    if (v) utter.voice = v;
    utter.lang = 'en-GB';
    utter.rate = rate;
    utter.pitch = pitch;

    const estMs = Math.max(1300, text.split(/\s+/).length * 410);
    const startTime = Date.now();
    const timer = setInterval(() => {
      if (activeToken !== token) { clearInterval(timer); return; }
      if (!isPausedState && onProgress) {
        onProgress(Math.min(0.95, (Date.now() - startTime) / estMs));
      }
    }, 140);

    let finished = false;
    const finish = (ok) => {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      if (ok && onProgress) onProgress(1);
      resolve(ok && activeToken === token);
    };

    utter.onend = () => finish(true);
    utter.onerror = (ev) => {
      if (ev?.error === 'not-allowed') {
        autoplayBlockedState = true;
        notifyAutoplayListeners();
      }
      finish(false);
    };

    try { window.speechSynthesis.speak(utter); } catch { finish(false); }
  });
}

export async function playAudioEntry({
  audioId = '',
  text = '',
  turns: customTurns = null,
  muted = false,
  isUserGesture = false,
  forceRetry = false,
  style = 'narration',
  voiceRole = 'narrator',
  rate = 0.93,
  pitch = 1.03,
  pauseMs = 340,
  onLoading,
  onModeChange,
  onTurnChange,
  onProgress,
  onAutoplayBlocked,
  onError,
  onEnd,
} = {}) {
  if (isUserGesture) markAudioUnlocked();
  stopAllAudio();

  if (muted) {
    if (onEnd) onEnd();
    return 'stopped';
  }

  const manifestEntry = audioId ? AUDIO_MANIFEST[audioId] : null;
  const turns = manifestEntry?.turns
    || (Array.isArray(customTurns) && customTurns.length > 0 ? customTurns : null)
    || [{ speaker: '', voiceRole, style, text: String(text || '').trim(), rate, pitch }].filter((t) => t.text);

  if (!turns || turns.length === 0) {
    if (onEnd) onEnd();
    return 'completed';
  }

  const token = Symbol('p3Audio');
  activeToken = token;
  isPausedState = false;

  try {
    if (onLoading) onLoading(true);
    const resolved = [];
    let mode = 'fallback';

    for (const turn of turns) {
      let url = null;
      if (turn.file) {
        url = resolveAssetUrl(turn.file);
        mode = 'elevenlabs-asset';
      } else {
        url = await fetchElevenLabsClip({
          text: turn.text,
          style: turn.style || style,
          forceStatusCheck: forceRetry,
        });
        if (url) mode = 'elevenlabs-live';
      }
      if (activeToken !== token) return 'stopped';
      resolved.push({ ...turn, url });
    }

    if (onLoading) onLoading(false);
    if (onModeChange) onModeChange(mode);

    for (let i = 0; i < resolved.length; i += 1) {
      const okPause = await waitIfPaused(token);
      if (!okPause) return 'stopped';

      const turn = resolved[i];
      if (onTurnChange) onTurnChange(i, resolved.length, turn.speaker || '');

      const report = (frac) => {
        if (onProgress) onProgress(Math.round(((i + frac) / resolved.length) * 100));
      };

      if (turn.url) {
        await playAudioUrl(turn.url, token, { onProgress: report });
      } else {
        await speakBrowserFallback(turn.text, {
          rate: turn.rate ?? rate,
          pitch: turn.pitch ?? pitch,
        }, token, { onProgress: report });
      }

      if (activeToken !== token) return 'stopped';
      if (i < resolved.length - 1) {
        const cont = await waitPause(pauseMs, token);
        if (!cont) return 'stopped';
      }
    }

    if (activeToken === token) {
      if (onProgress) onProgress(100);
      activeToken = null;
      if (onEnd) onEnd();
      return 'completed';
    }
    return 'stopped';
  } catch (err) {
    if (onLoading) onLoading(false);
    if (activeToken === token) {
      activeToken = null;
      if (err?.code === 'AUTOPLAY_BLOCKED' || err?.message === 'AUTOPLAY_BLOCKED') {
        autoplayBlockedState = true;
        notifyAutoplayListeners();
        if (onAutoplayBlocked) onAutoplayBlocked();
        return 'blocked';
      }
      if (onError) onError(err?.message || 'Unable to play audio right now.');
      return 'error';
    }
    return 'stopped';
  }
}
