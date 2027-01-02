import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Home,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  pauseAudio,
  replayLastAudio,
  resumeAudio,
  setSpeechRate,
  SPEECH_RATE_OPTIONS,
  subscribeAudioState,
  unlockAudioFromGesture,
} from '../utils/audio.js';

export default function HeaderNav({
  currentStage,
  onSelectStage,
  onGoAllLessons,
  onBack,
  onGoHome,
  audioMuted,
  onToggleMute,
}) {
  const [voice, setVoice] = useState({ speaking: false, paused: false, blocked: false, rate: 0.88, hasReplay: false });

  useEffect(() => subscribeAudioState(setVoice), []);

  const showBackHome = currentStage !== 'welcome';
  const isLessons = currentStage === 'lessons';
  const isPractice = currentStage === 'practice';
  const isExam = currentStage === 'assessment' || currentStage === 'results' || currentStage === 'completion';

  const cycleRate = () => {
    const idx = SPEECH_RATE_OPTIONS.indexOf(voice.rate);
    const next = SPEECH_RATE_OPTIONS[(idx + 1) % SPEECH_RATE_OPTIONS.length];
    setSpeechRate(next);
  };

  return (
    <header className="aeis-header">
      <div className="container-page aeis-header-inner">
        {/* Intellia360 AEIS Brand Mark */}
        <button
          type="button"
          onClick={onGoHome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 16,
              fontFamily: 'var(--font-heading)',
              boxShadow: '0 4px 10px -2px rgba(106, 60, 240, 0.35)',
            }}
            aria-hidden="true"
          >
            360
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-ink)', lineHeight: 1.15 }}>
              Intellia360 · P3 English
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--color-muted)', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              AEIS PREPARATION
            </div>
          </div>
        </button>

        {/* Clean Exam-Prep Top Navigation + Accessible Child-Friendly Voice Bar */}
        <nav aria-label="AEIS Exam Prep Navigation" className="aeis-nav-group">
          {showBackHome && (
            <button type="button" className="btn-outline aeis-nav-btn" onClick={onBack} style={{ minHeight: 38, padding: '5px 11px', fontSize: 14 }}>
              <ArrowLeft size={15} /> Back
            </button>
          )}

          <button
            type="button"
            className="btn-outline aeis-nav-btn"
            onClick={onGoHome}
            style={{
              minHeight: 38,
              padding: '5px 12px',
              fontSize: 14,
              borderColor: currentStage === 'welcome' ? 'var(--color-royal)' : undefined,
              background: currentStage === 'welcome' ? 'var(--color-lavender-soft)' : undefined,
              color: currentStage === 'welcome' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Home size={15} /> Home
          </button>

          <button
            type="button"
            className="btn-outline aeis-nav-btn"
            onClick={onGoAllLessons}
            style={{
              minHeight: 38,
              padding: '5px 12px',
              fontSize: 14,
              borderColor: isLessons ? 'var(--color-royal)' : undefined,
              background: isLessons ? 'var(--color-lavender-soft)' : undefined,
              color: isLessons ? 'var(--color-royal)' : undefined,
            }}
          >
            <Layers size={15} /> All Lessons
          </button>

          <button
            type="button"
            className="btn-outline aeis-nav-btn"
            onClick={() => onSelectStage('practice')}
            style={{
              minHeight: 38,
              padding: '5px 12px',
              fontSize: 14,
              borderColor: isPractice ? 'var(--color-royal)' : undefined,
              background: isPractice ? 'var(--color-lavender-soft)' : undefined,
              color: isPractice ? 'var(--color-royal)' : undefined,
            }}
          >
            <BookOpen size={15} /> Exam Practise
          </button>

          <button
            type="button"
            className="btn-outline aeis-nav-btn"
            onClick={() => onSelectStage('assessment')}
            style={{
              minHeight: 38,
              padding: '5px 12px',
              fontSize: 14,
              borderColor: isExam ? 'var(--color-royal)' : undefined,
              background: isExam ? 'var(--color-lavender-soft)' : undefined,
              color: isExam ? 'var(--color-royal)' : undefined,
            }}
          >
            <ClipboardCheck size={15} /> Mock Exam
          </button>

          {/* Compact Consistent Teacher Voice Controls */}
          <div className="aeis-voice-bar">
            {voice.blocked && !audioMuted && (
              <button
                type="button"
                onClick={() => replayLastAudio(audioMuted)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#ffc83d',
                  color: '#1b1238',
                  fontSize: 12.5,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                Tap to Enable Voice
              </button>
            )}

            {voice.speaking && !audioMuted && (
              <button
                type="button"
                onClick={() => (voice.paused ? resumeAudio() : pauseAudio())}
                title={voice.paused ? 'Resume Voice' : 'Pause Voice'}
                style={{
                  minHeight: 32,
                  padding: '4px 9px',
                  borderRadius: 999,
                  border: 'none',
                  background: voice.paused ? '#d1fae5' : '#ede7ff',
                  color: voice.paused ? '#14532d' : '#6a3cf0',
                  fontSize: 12.5,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                }}
              >
                {voice.paused ? <Play size={13} fill="currentColor" /> : <Pause size={13} />}
                <span>{voice.paused ? 'Resume' : 'Pause'}</span>
              </button>
            )}

            {voice.hasReplay && !audioMuted && (
              <button
                type="button"
                onClick={() => replayLastAudio(audioMuted)}
                title="Replay current voice guide"
                aria-label="Replay current voice guide"
                style={{
                  minHeight: 32,
                  padding: '4px 8px',
                  borderRadius: 999,
                  border: 'none',
                  background: 'transparent',
                  color: '#2a0f63',
                  fontSize: 12.5,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={13} />
                <span>Replay</span>
              </button>
            )}

            <button
              type="button"
              onClick={cycleRate}
              title="Change voice reading speed"
              aria-label={`Voice speed ${voice.rate}x`}
              style={{
                minHeight: 32,
                padding: '4px 8px',
                borderRadius: 999,
                border: 'none',
                background: 'transparent',
                color: '#0f766e',
                fontSize: 12.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {voice.rate}x
            </button>

            <button
              type="button"
              onClick={() => {
                unlockAudioFromGesture();
                onToggleMute();
              }}
              aria-label={audioMuted ? 'Turn voice on' : 'Mute voice'}
              style={{
                minHeight: 32,
                padding: '4px 10px',
                borderRadius: 999,
                border: 'none',
                background: audioMuted ? '#fff4d6' : '#6a3cf0',
                color: audioMuted ? '#92400e' : '#ffffff',
                fontSize: 12.5,
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
              }}
            >
              {audioMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span>{audioMuted ? 'Sound Off' : 'Sound On'}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
