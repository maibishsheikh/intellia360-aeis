import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import OwlMascot from '../OwlMascot/OwlMascot.jsx';
import FeedbackPanel from '../FeedbackPanel.jsx';
import ProgressBar from '../ProgressBar.jsx';
import SmoothImage from '../SmoothImage.jsx';
import { STORY_INTERACTIONS } from '../../data/storyInteractions.js';

function getSceneThumbPath(imagePath = '') {
  // './images/listening/lesson-01-scene-1.webp' -> './images/thumbs/listening/lesson-01-scene-1-thumb.webp'
  const m = String(imagePath).match(/^(.*\/images\/)(listening|speaking)\/([^/]+)\.webp$/);
  if (!m) return imagePath;
  return `${m[1]}thumbs/${m[2]}/${m[3]}-thumb.webp`;
}
import {
  ArrangeOrderWidget,
  ChoiceWidget,
  MatchPairsWidget,
} from '../Games/ActivityWidgets.jsx';
import {
  pauseCurrentAudio,
  playAudioEntry,
  preloadAudioTurns,
  resumeCurrentAudio,
  stopAllAudio,
} from '../../services/audioService.js';
import { checkOptionAnswer } from '../../utils/scoring.js';

/**
 * StoryPlayer — Closely matches the Intellia360 Primary 2 Reference Story Layout:
 *
 * LEFT COLUMN (Sticky Story Theater):
 *   1. Scene X of 4 + Prev / Next / Replay Full Story controls
 *   2. Large 16:9 3D animated scene illustration + stage tag overlay
 *   3. Scene title + speaker summary + Listened chip
 *   4. Story narration panel + Audio controls (Play / Pause / Resume / Replay Scene / Stop) + progress bar
 *   5. Four clickable scene thumbnails BELOW the narration panel (highlighting & syncing active scene)
 *   6. Clickable character dialogue buttons (ONLY characters present in the active scene!)
 *
 * RIGHT COLUMN (Interactive Learning Area):
 *   A. Pip the Owl · Story Guide card
 *   B. Story-Related Interactive Activity (unique per lesson, with Reset, instant feedback & completion)
 *   C. Story Listening Challenge (comprehension question with immediate feedback & explanation)
 *   D. Next Phase: Practice Activities button
 */

function StoryDragTask({ task, solved, accentColor, onSuccess, onRetry }) {
  const [selectedItem, setSelectedItem] = useState('');
  const [placements, setPlacements] = useState(solved ? task.correctMapping : {});
  const [dragOverZone, setDragOverZone] = useState('');

  const assign = (zoneId, itemId) => {
    if (solved || !itemId) return;
    const next = { ...placements, [zoneId]: itemId };
    setPlacements(next);
    setSelectedItem('');
  };

  const check = () => {
    if (task.allowAnyOrderIds) {
      const vals = Object.values(placements);
      const ok =
        vals.length === task.allowAnyOrderIds.length &&
        task.allowAnyOrderIds.every((id) => vals.includes(id));
      if (ok) onSuccess();
      else onRetry();
      return;
    }
    const keys = Object.keys(task.correctMapping);
    const ok = keys.every((k) => placements[k] === task.correctMapping[k]);
    if (ok) onSuccess();
    else onRetry();
  };

  const usedIds = Object.values(placements);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="game-tray" style={{ padding: 10, minHeight: 54 }}>
        {task.items.map((item) => {
          const used = usedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              draggable={!solved}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', item.id);
                setSelectedItem(item.id);
              }}
              onClick={() => setSelectedItem(selectedItem === item.id ? '' : item.id)}
              className={`game-tile ${selectedItem === item.id ? 'is-selected' : used ? 'is-used' : ''}`}
              style={{ fontSize: 14, minHeight: 40, padding: '6px 12px' }}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(task.zones.length, 3)}, 1fr)`, gap: 8 }}>
        {task.zones.map((zone) => {
          const placedObj = task.items.find((x) => x.id === placements[zone.id]);
          return (
            <div
              key={zone.id}
              className={`drop-zone ${dragOverZone === zone.id ? 'is-drag-over' : solved ? 'is-correct' : placedObj ? 'is-filled' : ''}`}
              style={{ minHeight: 62, padding: 8 }}
              onDragOver={(e) => { e.preventDefault(); setDragOverZone(zone.id); }}
              onDragLeave={() => setDragOverZone('')}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverZone('');
                assign(zone.id, e.dataTransfer.getData('text/plain') || selectedItem);
              }}
              onClick={() => { if (selectedItem) assign(zone.id, selectedItem); }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && selectedItem) {
                  e.preventDefault();
                  assign(zone.id, selectedItem);
                }
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 800, color: accentColor }}>{zone.label}</div>
              {placedObj ? (
                <div style={{ fontWeight: 800, fontSize: 13.5 }}>{placedObj.emoji} {placedObj.label}</div>
              ) : (
                <div style={{ fontSize: 11.5, color: 'var(--color-muted)' }}>Tap / drop</div>
              )}
            </div>
          );
        })}
      </div>

      {!solved && (
        <button
          type="button"
          className="btn-main"
          disabled={Object.keys(placements).length < task.zones.length}
          onClick={check}
          style={{ alignSelf: 'flex-start', background: accentColor, minHeight: 42, fontSize: 14, boxShadow: 'none' }}
        >
          Check Answer
        </button>
      )}
    </div>
  );
}

export default function StoryPlayer({
  lesson,
  muted = false,
  onMarkStoryDone,
  onGoPractice,
}) {
  const story = lesson.story;
  const scenes = story?.scenes || [];
  const task = STORY_INTERACTIONS[lesson.id];

  const [sceneIdx, setSceneIdx] = useState(0);
  const [playStatus, setPlayStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'paused' | 'between'
  const [progress, setProgress] = useState(0);
  const [activeSpeaker, setActiveSpeaker] = useState('');
  const [activeCharKey, setActiveCharKey] = useState('');
  const [listenedScenes, setListenedScenes] = useState({});
  const [storyCompleted, setStoryCompleted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const [taskStatus, setTaskStatus] = useState(null); // null | 'correct' | 'retry'
  const [taskResetTick, setTaskResetTick] = useState(0);
  const [checkPick, setCheckPick] = useState('');
  const [checkStatus, setCheckStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [voiceMode, setVoiceMode] = useState('elevenlabs-live');
  const [imgErrMap, setImgErrMap] = useState({});

  const buildSceneTurns = (sc) => [
    { speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: sc.narration },
    ...(sc.dialogue || []).map((d, idx) => ({
      speaker: d.speaker,
      voiceRole: 'narrator',
      style: idx % 2 === 0 ? 'dialogueA' : 'dialogueB',
      text: d.line,
    })),
  ];

  const mountedRef = useRef(true);
  const runIdRef = useRef(0);
  const pausedRef = useRef(false);
  const pauseResolveRef = useRef(null);
  const gapTimerRef = useRef(null);

  const activeScene = scenes[sceneIdx] || scenes[0];

  const clearGap = () => {
    if (gapTimerRef.current) {
      clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
  };

  const releasePause = () => {
    if (pauseResolveRef.current) {
      const fn = pauseResolveRef.current;
      pauseResolveRef.current = null;
      fn();
    }
  };

  const cancelPlayback = () => {
    runIdRef.current += 1;
    pausedRef.current = false;
    clearGap();
    releasePause();
    stopAllAudio();
    setPlayStatus('idle');
    setActiveSpeaker('');
    setActiveCharKey('');
    setProgress(0);
  };

  const waitWhilePaused = async (runId) => {
    while (pausedRef.current && mountedRef.current && runId === runIdRef.current) {
      await new Promise((r) => { pauseResolveRef.current = r; });
    }
    return mountedRef.current && runId === runIdRef.current;
  };

  const runFromScene = async (startIdx = 0, { autoAdvance = true } = {}) => {
    clearGap();
    releasePause();
    stopAllAudio();

    const runId = ++runIdRef.current;
    pausedRef.current = false;
    setActiveCharKey('');
    if (autoAdvance && startIdx === 0) setStoryCompleted(false);

    if (muted || scenes.length === 0) {
      setPlayStatus('idle');
      return;
    }

    const endIdx = autoAdvance ? scenes.length : startIdx + 1;

    for (let i = startIdx; i < endIdx; i += 1) {
      if (!mountedRef.current || runId !== runIdRef.current) return;
      const sc = scenes[i];
      setSceneIdx(i);
      setProgress(0);
      setActiveSpeaker('');
      setErrorMessage('');
      setPlayStatus('loading');

      const turns = buildSceneTurns(sc);
      if (i + 1 < scenes.length) {
        preloadAudioTurns(buildSceneTurns(scenes[i + 1]));
      }

      const res = await playAudioEntry({
        turns,
        muted,
        isUserGesture: true,
        forceRetry: false,
        onLoading: (loading) => {
          if (mountedRef.current && runId === runIdRef.current && !pausedRef.current) {
            setPlayStatus(loading ? 'loading' : 'playing');
          }
        },
        onModeChange: (m) => {
          if (mountedRef.current && runId === runIdRef.current) setVoiceMode(m);
        },
        onTurnChange: (_tIdx, _tot, spk) => {
          if (mountedRef.current && runId === runIdRef.current) setActiveSpeaker(spk || '');
        },
        onProgress: (pct) => {
          if (mountedRef.current && runId === runIdRef.current) setProgress(pct);
        },
        onError: (msg) => {
          if (mountedRef.current && runId === runIdRef.current) {
            setErrorMessage(msg || `Scene ${i + 1} audio could not load.`);
            setPlayStatus('idle');
          }
        },
      });

      if (!mountedRef.current || runId !== runIdRef.current) return;
      if (res !== 'completed') {
        setPlayStatus('idle');
        return;
      }

      setListenedScenes((prev) => ({ ...prev, [sc.id]: true }));
      setProgress(100);

      if (autoAdvance && i + 1 < scenes.length) {
        setPlayStatus('between');
        await new Promise((r) => {
          gapTimerRef.current = setTimeout(() => { gapTimerRef.current = null; r(); }, 600);
        });
        const ok = await waitWhilePaused(runId);
        if (!ok) return;
      }
    }

    if (mountedRef.current && runId === runIdRef.current) {
      setPlayStatus('idle');
      setActiveSpeaker('');
      if (autoAdvance) {
        setStoryCompleted(true);
        onMarkStoryDone && onMarkStoryDone();
      }
    }
  };

  const handlePlayCharacterLine = async (dlg, idx) => {
    if (muted) return;
    cancelPlayback();
    const runId = ++runIdRef.current;
    const key = `${activeScene.id}-${idx}`;
    setActiveCharKey(key);
    setActiveSpeaker(dlg.speaker);
    setPlayStatus('loading');

    await playAudioEntry({
      text: dlg.line,
      voiceRole: 'narrator',
      style: idx % 2 === 0 ? 'dialogueA' : 'dialogueB',
      muted,
      isUserGesture: true,
      onLoading: (loading) => {
        if (mountedRef.current && runId === runIdRef.current) {
          setPlayStatus(loading ? 'loading' : 'playing');
        }
      },
      onModeChange: (m) => {
        if (mountedRef.current && runId === runIdRef.current) setVoiceMode(m);
      },
      onProgress: (pct) => {
        if (mountedRef.current && runId === runIdRef.current) setProgress(pct);
      },
      onError: (msg) => {
        if (mountedRef.current && runId === runIdRef.current) {
          setErrorMessage(msg || 'Character audio could not load.');
        }
      },
    });

    if (mountedRef.current && runId === runIdRef.current) {
      setActiveCharKey('');
      setActiveSpeaker('');
      setPlayStatus('idle');
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    cancelPlayback();
    setSceneIdx(0);
    setListenedScenes({});
    setStoryCompleted(false);
    setTaskStatus(null);
    setTaskResetTick((n) => n + 1);
    setCheckPick('');
    setCheckStatus(null);
    setErrorMessage('');
    setImgErrMap({});
    if (!muted && scenes[0]) {
      preloadAudioTurns(buildSceneTurns(scenes[0]));
    }
    return () => {
      mountedRef.current = false;
      cancelPlayback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);

  // Selective image preload: warm ONLY the next story scene in the background
  useEffect(() => {
    const nextImg = scenes[sceneIdx + 1]?.image;
    if (nextImg && typeof Image !== 'undefined') {
      const pre = new Image();
      pre.src = nextImg;
    }
  }, [sceneIdx, scenes]);

  useEffect(() => {
    if (muted) cancelPlayback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted]);

  const handlePause = () => {
    pausedRef.current = true;
    clearGap();
    pauseCurrentAudio();
    setPlayStatus('paused');
  };

  const handleResume = () => {
    pausedRef.current = false;
    resumeCurrentAudio();
    releasePause();
    setPlayStatus('playing');
  };

  const handleCheck = (optId) => {
    if (checkStatus === 'correct') return;
    setCheckPick(optId);
    if (checkOptionAnswer(optId, story.storyCheck.correctId)) {
      setCheckStatus('correct');
      onMarkStoryDone && onMarkStoryDone();
      playAudioEntry({ text: 'Hoo-hoo! You understood the story!', style: 'celebration', voiceRole: 'owl', muted, isUserGesture: true });
    } else {
      setCheckStatus('retry');
    }
  };

  const isPlaying = playStatus === 'playing' || playStatus === 'between';
  const isPaused = playStatus === 'paused';
  const isLoading = playStatus === 'loading';
  const activeListened = Boolean(listenedScenes[activeScene?.id]);

  const owlMood =
    checkStatus === 'correct' || taskStatus === 'correct' || storyCompleted
      ? 'celebrating'
      : checkStatus === 'retry' || taskStatus === 'retry'
      ? 'encouraging'
      : isPlaying
      ? 'listening'
      : 'happy';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Story Header Bar (matches P2 reference!) */}
      <div
        className="learn-card"
        style={{
          padding: '13px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
          background: 'linear-gradient(135deg, #ffffff 0%, #f6f3ff 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 800, fontSize: 19, color: lesson.color }}>{story.title}</span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '3px 11px',
              borderRadius: 999,
              background: '#eef5ff',
              color: '#1f5fbf',
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            <MapPin size={13} /> {story.setting}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {!isPlaying && !isPaused && !isLoading && (
            <button
              type="button"
              className="btn-main"
              disabled={muted}
              onClick={() => runFromScene(0, { autoAdvance: true })}
              style={{ minHeight: 44, padding: '7px 16px', fontSize: 14.5, background: muted ? '#94a3b8' : lesson.color, boxShadow: 'none' }}
            >
              {storyCompleted ? <RotateCcw size={15} /> : <Play size={15} fill="currentColor" />}
              {storyCompleted ? 'Replay Full Story' : 'Play Story (1–4)'}
            </button>
          )}
          {isPlaying && (
            <button type="button" className="btn-outline" onClick={handlePause} style={{ minHeight: 44, borderColor: lesson.color, color: lesson.color }}>
              <Pause size={15} /> Pause
            </button>
          )}
          {isPaused && (
            <button type="button" className="btn-main" onClick={handleResume} style={{ minHeight: 44, background: lesson.color, boxShadow: 'none' }}>
              <Play size={15} fill="currentColor" /> Resume
            </button>
          )}
          {(isPlaying || isPaused || isLoading) && (
            <button type="button" className="btn-outline" onClick={cancelPlayback} style={{ minHeight: 44, borderColor: '#dc2626', color: '#dc2626' }}>
              <Square size={14} fill="currentColor" /> Stop
            </button>
          )}
        </div>
      </div>

      {/* EXACT P2 TWO-COLUMN STORY WORKSPACE */}
      <div className="listening-workspace">
        {/* ================= LEFT COLUMN: STORY VIEWER ================= */}
        <section className="listening-paper-card listening-sticky" aria-label={`Story viewer: ${story.title}`}>
          {/* Top Scene Indicator & Nav Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: lesson.color,
                color: '#ffffff',
                fontSize: 13,
                fontWeight: 800,
              }}
            >
              Scene {sceneIdx + 1} of {scenes.length}
            </span>

            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => runFromScene(Math.max(0, sceneIdx - 1), { autoAdvance: false })}
                disabled={sceneIdx === 0}
                aria-label="Previous scene"
                style={{ minHeight: 40, padding: '4px 10px' }}
              >
                <SkipBack size={15} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => runFromScene(Math.min(scenes.length - 1, sceneIdx + 1), { autoAdvance: false })}
                disabled={sceneIdx === scenes.length - 1}
                aria-label="Next scene"
                style={{ minHeight: 40, padding: '4px 10px' }}
              >
                <SkipForward size={15} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => runFromScene(0, { autoAdvance: true })}
                disabled={muted}
                aria-label="Replay full story"
                style={{ minHeight: 40, padding: '4px 10px' }}
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          {/* Large 16:9 3D Scene Illustration */}
          <div
            key={`img-${activeScene.id}`}
            className="scene-pop"
            style={{
              position: 'relative',
              borderRadius: 18,
              overflow: 'hidden',
              border: `3px solid ${isPlaying ? lesson.color : '#e7e3f3'}`,
              background: '#ede9fe',
              marginBottom: 12,
              aspectRatio: '16 / 9',
              boxShadow: '0 12px 28px -12px rgba(42, 15, 99, 0.28)',
            }}
          >
            <SmoothImage
              src={activeScene.image}
              alt={`${story.title} — Scene ${sceneIdx + 1}: ${activeScene.title}`}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              objectPosition="center 30%"
              fallback={
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    gap: 6,
                    color: '#fff',
                    background: `linear-gradient(135deg, ${lesson.color}, #2a0f63)`,
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.9, textTransform: 'uppercase' }}>
                    Scene {sceneIdx + 1} · {activeScene.stageTag}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>{activeScene.title}</div>
                </div>
              }
            />

            <div
              style={{
                position: 'absolute',
                left: 10,
                bottom: 10,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(27, 18, 56, 0.8)',
                color: '#ffffff',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {activeScene.stageTag}
            </div>
          </div>

          {/* Narration & Audio Progress Panel */}
          <div
            style={{
              padding: 14,
              borderRadius: 16,
              background: '#ffffff',
              border: `2px solid ${lesson.color}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-ink)' }}>
                {activeScene.title}
              </div>
              {activeListened && <span className="status-chip is-completed">✓ Listened</span>}
            </div>

            {showTranscript && (
              <p style={{ fontSize: 15, color: 'var(--color-ink)', lineHeight: 1.5, margin: 0 }}>
                {activeScene.narration}
              </p>
            )}

            {/* Audio Controls Bar */}
            <div className="audio-card" style={{ padding: '10px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                {isLoading && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800, fontSize: 13.5, color: lesson.color }}>
                    <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> Loading Scene {sceneIdx + 1}...
                  </span>
                )}
                {isPlaying && (
                  <>
                    <button type="button" className="btn-outline" onClick={handlePause} style={{ minHeight: 38, padding: '4px 12px', fontSize: 13.5, borderColor: lesson.color, color: lesson.color }}>
                      <Pause size={14} /> Pause
                    </button>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, height: 18 }} aria-hidden="true">
                      <span className="audio-wave-bar" style={{ animationDelay: '0ms', background: lesson.color }} />
                      <span className="audio-wave-bar" style={{ animationDelay: '150ms', background: lesson.color }} />
                      <span className="audio-wave-bar" style={{ animationDelay: '300ms', background: lesson.color }} />
                    </div>
                  </>
                )}
                {isPaused && (
                  <button type="button" className="btn-main" onClick={handleResume} style={{ minHeight: 38, padding: '4px 12px', fontSize: 13.5, background: lesson.color, boxShadow: 'none' }}>
                    <Play size={14} fill="currentColor" /> Resume
                  </button>
                )}
                <button
                  type="button"
                  className="btn-outline"
                  disabled={muted}
                  onClick={() => runFromScene(sceneIdx, { autoAdvance: false })}
                  style={{ minHeight: 38, padding: '4px 12px', fontSize: 13.5 }}
                >
                  <RotateCcw size={14} /> Play Scene {sceneIdx + 1}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowTranscript((v) => !v)}
                  style={{ minHeight: 38, padding: '4px 10px', fontSize: 13 }}
                >
                  <FileText size={13} /> {showTranscript ? 'Hide Text' : 'Show Text'}
                </button>
              </div>

              <ProgressBar
                value={isPlaying || isPaused ? progress : activeListened ? 100 : 0}
                color={lesson.color}
                label="Story narration progress"
              />

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: 'var(--color-muted)', marginTop: 5, gap: 8, flexWrap: 'wrap' }}>
                <span>
                  {playStatus === 'between'
                    ? `Moving to Scene ${sceneIdx + 2}...`
                    : isPlaying && activeSpeaker
                    ? `Speaking: ${activeSpeaker}`
                    : isPlaying
                    ? `Playing Scene ${sceneIdx + 1} of ${scenes.length}...`
                    : isPaused
                    ? 'Paused'
                    : isLoading
                    ? 'Preparing Alice voice...'
                    : activeListened
                    ? 'Scene finished'
                    : 'Ready to play'}
                </span>
                <span>
                  {voiceMode === 'elevenlabs-live'
                    ? 'ElevenLabs · Alice'
                    : voiceMode === 'elevenlabs-asset'
                    ? 'Studio Voice'
                    : 'Voice Fallback'}{' '}
                  · {isPlaying || isPaused ? `${progress}%` : activeListened ? '100%' : '0%'}
                </span>
              </div>

              {errorMessage && (
                <div className="feedback-panel is-retry" style={{ marginTop: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 13.5 }}>Scene audio could not load</div>
                    <div style={{ fontSize: 13, marginBottom: 6 }}>{errorMessage}</div>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => runFromScene(sceneIdx, { autoAdvance: false })}
                      style={{ minHeight: 36, fontSize: 13 }}
                    >
                      <RotateCcw size={13} /> Retry Scene Audio
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4 SCENE THUMBNAILS BELOW THE NARRATION PANEL (Exact P2 Match, responsive 2x2 mobile / 4x1 tablet+) */}
          <div className="scene-thumb-grid" style={{ marginTop: 12 }}>
            {scenes.map((sc, idx) => {
              const isCur = idx === sceneIdx;
              const heard = Boolean(listenedScenes[sc.id]);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => runFromScene(idx, { autoAdvance: false })}
                  style={{
                    minHeight: 54,
                    padding: 5,
                    borderRadius: 12,
                    border: isCur ? `2.5px solid ${lesson.color}` : heard ? '1.5px solid #86efac' : '1.5px solid #e2d8be',
                    background: isCur ? `${lesson.color}18` : heard ? '#ecfdf5' : '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <div style={{ width: '100%', height: 42, borderRadius: 7, overflow: 'hidden', background: '#ede9fe' }}>
                    <SmoothImage
                      src={getSceneThumbPath(sc.image)}
                      alt={`Scene ${idx + 1}: ${sc.title}`}
                      loading="lazy"
                      decoding="async"
                      objectPosition="center 30%"
                      fallback={
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            background: `linear-gradient(135deg, ${lesson.color}bb, #2a0f63bb)`,
                            color: '#fff',
                            fontSize: 11,
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          #{idx + 1}
                        </div>
                      }
                    />
                  </div>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: isCur ? lesson.color : heard ? '#1b7f3b' : 'var(--color-ink)' }}>
                    {heard ? `✓ Scene ${idx + 1}` : `Scene ${idx + 1}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* CLICKABLE CHARACTER DIALOGUE BUTTONS (Only characters in the ACTIVE scene!) */}
          {(activeScene.dialogue || []).length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1.5px dashed #e2d8be' }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', marginBottom: 8 }}>
                Tap a Character to Hear Them Speak
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activeScene.dialogue.map((dlg, idx) => {
                  const key = `${activeScene.id}-${idx}`;
                  const speaking = activeCharKey === key && (isPlaying || isLoading);
                  const emoji =
                    /mrs|miss|madam|aunty|priya/i.test(dlg.speaker)
                      ? '👩‍🏫'
                      : /mr|uncle|coach/i.test(dlg.speaker)
                      ? '👨‍🏫'
                      : idx % 2 === 0
                      ? '👧'
                      : '👦';
                  return (
                    <button
                      key={key}
                      type="button"
                      className="btn-outline"
                      disabled={muted}
                      onClick={() => handlePlayCharacterLine(dlg, idx)}
                      style={{
                        minHeight: 44,
                        borderRadius: 999,
                        padding: '6px 14px',
                        fontSize: 13.5,
                        borderColor: speaking ? lesson.color : '#dfd6ff',
                        background: speaking ? `${lesson.color}18` : '#ffffff',
                      }}
                    >
                      <span aria-hidden="true" style={{ fontSize: 17 }}>{emoji}</span>
                      <span>{dlg.speaker}</span>
                      <Volume2 size={14} color={speaking ? lesson.color : '#64748b'} />
                    </button>
                  );
                })}
              </div>
              {activeScene.learningMoment && (
                <div style={{ marginTop: 10, padding: '8px 12px', borderRadius: 12, background: '#fff4cc', border: '1.5px solid #fcd34d', fontSize: 13, fontWeight: 700, color: '#78350f' }}>
                  💡 <strong>Learning Moment:</strong> {activeScene.learningMoment}
                </div>
              )}
            </div>
          )}
        </section>

        {/* ================= RIGHT COLUMN: MASCOT + ACTIVITY + CHALLENGE ================= */}
        <div className="learn-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* A. Mascot Story Guide */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: 14,
              borderRadius: 18,
              background: '#f5f2ff',
              border: '1.5px solid #e1d8ff',
            }}
          >
            <OwlMascot mood={owlMood} size={72} floating={true} speaking={isPlaying} />
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
                Pip the Owl · Story Guide
              </div>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--color-ink)', lineHeight: 1.4 }}>
                {isPlaying
                  ? `Listening to Scene ${sceneIdx + 1} of ${scenes.length}...`
                  : isPaused
                  ? 'Story paused! Tap Resume whenever you are ready.'
                  : checkStatus === 'correct'
                  ? 'Hoo-hoo! You understood the whole story! Ready for Practice!'
                  : storyCompleted
                  ? 'Great listening! Complete the activity and Story Challenge below!'
                  : 'Tap Play Story (1–4) to watch and hear every scene automatically!'}
              </div>
            </div>
          </div>

          {/* B. Story-Related Interactive Activity (Unique per lesson!) */}
          {task && (
            <div
              style={{
                padding: 16,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #fffdf5 0%, #f5f2ff 100%)',
                border: '2px solid #dfd6ff',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Sparkles size={15} /> {task.title}
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    setTaskStatus(null);
                    setTaskResetTick((n) => n + 1);
                  }}
                  style={{ minHeight: 34, padding: '3px 10px', fontSize: 12.5 }}
                >
                  <RotateCcw size={12} /> Reset
                </button>
              </div>

              <p style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--color-ink)', margin: 0 }}>
                {task.instruction}
              </p>

              {task.type === 'drag-drop' && (
                <StoryDragTask
                  key={`${lesson.id}-st-${taskResetTick}`}
                  task={task}
                  solved={taskStatus === 'correct'}
                  accentColor={lesson.color}
                  onSuccess={() => {
                    setTaskStatus('correct');
                    onMarkStoryDone && onMarkStoryDone();
                    playAudioEntry({ text: 'Wonderful effort!', style: 'celebration', voiceRole: 'owl', muted, isUserGesture: true });
                  }}
                  onRetry={() => setTaskStatus('retry')}
                />
              )}

              {task.type === 'arrange-order' && (
                <ArrangeOrderWidget
                  key={`${lesson.id}-st-${taskResetTick}`}
                  activity={task}
                  solved={taskStatus === 'correct'}
                  accentColor={lesson.color}
                  onSuccess={() => {
                    setTaskStatus('correct');
                    onMarkStoryDone && onMarkStoryDone();
                  }}
                  onRetry={() => setTaskStatus('retry')}
                />
              )}

              {task.type === 'match-pairs' && (
                <MatchPairsWidget
                  key={`${lesson.id}-st-${taskResetTick}`}
                  activity={task}
                  solved={taskStatus === 'correct'}
                  accentColor={lesson.color}
                  onSuccess={() => {
                    setTaskStatus('correct');
                    onMarkStoryDone && onMarkStoryDone();
                  }}
                  onRetry={() => setTaskStatus('retry')}
                />
              )}

              {task.type === 'choice' && (
                <ChoiceWidget
                  key={`${lesson.id}-st-${taskResetTick}`}
                  activity={task}
                  solved={taskStatus === 'correct'}
                  accentColor={lesson.color}
                  onSuccess={() => {
                    setTaskStatus('correct');
                    onMarkStoryDone && onMarkStoryDone();
                  }}
                  onRetry={() => setTaskStatus('retry')}
                />
              )}

              {taskStatus === 'correct' && (
                <FeedbackPanel status="correct" title="Story Helper!" message={task.feedback} />
              )}
              {taskStatus === 'retry' && (
                <FeedbackPanel status="retry" message="Nice try! Tap a character or replay a scene to hear the clue." />
              )}
            </div>
          )}

          {/* C. Story Listening Challenge */}
          {story.storyCheck && (
            <div style={{ padding: 16, borderRadius: 16, background: '#f8fafc', border: '1.5px solid var(--color-line)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', marginBottom: 6 }}>
                <CheckCircle2 size={15} /> Story Listening Challenge
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>{story.storyCheck.question}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {story.storyCheck.options.map((opt) => {
                  const sel = checkPick === opt.id;
                  const cls = sel && checkStatus === 'correct' ? 'is-correct' : sel && checkStatus === 'retry' ? 'is-retry' : '';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`btn-option ${cls}`}
                      onClick={() => handleCheck(opt.id)}
                      style={{ minHeight: 46, fontSize: 14.5 }}
                    >
                      <span>{opt.label}</span>
                      {sel && checkStatus === 'correct' && <CheckCircle2 size={16} color="#1b7f3b" />}
                    </button>
                  );
                })}
              </div>
              <FeedbackPanel
                status={checkStatus}
                message={
                  checkStatus === 'correct'
                    ? story.storyCheck.explanation
                    : checkStatus === 'retry'
                    ? 'Listen to the story scenes again and check the clue!'
                    : ''
                }
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, borderTop: '1px solid var(--color-line)', paddingTop: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-muted)' }}>
              <strong>Takeaway:</strong> {story.moral}
            </span>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                cancelPlayback();
                onMarkStoryDone && onMarkStoryDone();
                onGoPractice();
              }}
              style={{ background: lesson.color, minHeight: 46, boxShadow: 'none' }}
            >
              <span>Next Phase: Practice</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
