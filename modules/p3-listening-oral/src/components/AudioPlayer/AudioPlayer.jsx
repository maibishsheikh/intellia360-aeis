import React from 'react';
import { AlertCircle, Loader2, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import ProgressBar from '../ProgressBar.jsx';
import { useAudio } from '../../hooks/useAudio.js';

export default function AudioPlayer({
  label = 'Listen to the Audio',
  text = '',
  turns = null,
  audioId = '',
  voiceRole = 'narrator',
  style = 'narration',
  rate,
  muted = false,
  accentColor = '#6A3CF0',
  showTranscript = true,
  transcriptLabel = 'Show Text',
}) {
  const [revealText, setRevealText] = React.useState(false);
  const {
    isPlaying,
    isPaused,
    isLoading,
    hasPlayed,
    progress,
    voiceMode,
    errorMessage,
    autoplayBlocked,
    activeTurn,
    play,
    pause,
    resume,
    stop,
  } = useAudio({
    muted,
    resetKey: `${audioId || text}`,
  });

  const handlePlay = (forceRetry = false) => {
    play({
      audioId,
      text,
      turns,
      voiceRole,
      style,
      rate,
      forceRetry,
      isUserGesture: true,
    });
  };

  return (
    <div className="audio-card" style={{ borderColor: `${accentColor}40` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 15, color: 'var(--color-ink)' }}>
          <Volume2 size={18} color={accentColor} />
          <span>{label}</span>
        </div>
        <span
          style={{
            fontSize: 11.5,
            fontWeight: 800,
            padding: '3px 10px',
            borderRadius: 999,
            background: voiceMode === 'fallback' ? '#fffbeb' : '#f3efff',
            color: voiceMode === 'fallback' ? '#92400e' : '#5228d6',
            border: `1px solid ${voiceMode === 'fallback' ? '#fde68a' : '#ddd6fe'}`,
          }}
        >
          {voiceMode === 'elevenlabs-asset'
            ? 'Studio Voice Ready'
            : voiceMode === 'elevenlabs-live'
            ? 'ElevenLabs · Alice'
            : 'Voice Fallback'}
        </span>
      </div>

      {autoplayBlocked && !muted && !isPlaying && !isLoading && (
        <div
          style={{
            marginBottom: 10,
            padding: '8px 12px',
            borderRadius: 12,
            background: '#fffbeb',
            border: '1.5px solid #fcd34d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 13.5, fontWeight: 700, color: '#78350f' }}>
            Tap Enable Sound to hear Alice read this aloud!
          </span>
          <button
            type="button"
            className="btn-accent"
            onClick={() => handlePlay(false)}
            style={{ minHeight: 38, padding: '4px 12px', fontSize: 13.5 }}
          >
            <Volume2 size={15} /> Enable Sound
          </button>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        {!isPlaying && !isPaused && !isLoading && (
          <button
            type="button"
            className="btn-main"
            disabled={muted}
            onClick={() => handlePlay(false)}
            style={{ minHeight: 42, padding: '6px 16px', fontSize: 14.5, background: muted ? '#94a3b8' : accentColor, boxShadow: 'none' }}
          >
            {hasPlayed ? <RotateCcw size={15} /> : <Play size={15} fill="currentColor" />}
            <span>{muted ? 'Sound Muted' : hasPlayed ? 'Replay' : 'Play'}</span>
          </button>
        )}

        {isLoading && (
          <button
            type="button"
            className="btn-outline"
            onClick={stop}
            style={{ minHeight: 42, fontSize: 14, borderColor: accentColor, color: accentColor }}
          >
            <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Preparing Alice...
          </button>
        )}

        {isPlaying && (
          <>
            <button
              type="button"
              className="btn-outline"
              onClick={pause}
              style={{ minHeight: 42, padding: '6px 14px', fontSize: 14, borderColor: accentColor, color: accentColor }}
            >
              <Pause size={15} /> Pause
            </button>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 3, height: 22 }} aria-hidden="true">
              <span className="audio-wave-bar" style={{ animationDelay: '0ms', background: accentColor }} />
              <span className="audio-wave-bar" style={{ animationDelay: '150ms', background: accentColor }} />
              <span className="audio-wave-bar" style={{ animationDelay: '300ms', background: accentColor }} />
            </div>
          </>
        )}

        {isPaused && (
          <button
            type="button"
            className="btn-main"
            onClick={resume}
            style={{ minHeight: 42, padding: '6px 16px', fontSize: 14, background: accentColor, boxShadow: 'none' }}
          >
            <Play size={15} fill="currentColor" /> Resume
          </button>
        )}

        {(isPlaying || isPaused) && (
          <>
            <button
              type="button"
              className="btn-outline"
              onClick={() => handlePlay(false)}
              disabled={muted}
              style={{ minHeight: 42, padding: '6px 12px', fontSize: 13.5 }}
            >
              <RotateCcw size={14} /> Replay
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={stop}
              style={{ minHeight: 42, padding: '6px 12px', fontSize: 13.5, borderColor: '#dc2626', color: '#dc2626' }}
            >
              <Square size={13} fill="currentColor" /> Stop
            </button>
          </>
        )}

        {showTranscript && (text || (turns && turns.length > 0)) && (
          <button
            type="button"
            className="btn-outline"
            onClick={() => setRevealText((v) => !v)}
            style={{ minHeight: 42, padding: '6px 12px', fontSize: 13.5 }}
          >
            {revealText ? 'Hide Text' : transcriptLabel}
          </button>
        )}
      </div>

      <ProgressBar value={progress} color={accentColor} label={label} />

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: 'var(--color-muted)', marginTop: 5 }}>
        <span>
          {isPlaying && activeTurn?.speaker
            ? `Speaking: ${activeTurn.speaker}`
            : isPlaying
            ? 'Playing Alice narration...'
            : isPaused
            ? 'Paused'
            : isLoading
            ? 'Loading audio...'
            : hasPlayed
            ? 'Finished listening'
            : 'Ready to play'}
        </span>
        <span>{progress}%</span>
      </div>

      {errorMessage && (
        <div className="feedback-panel is-retry" style={{ marginTop: 10 }}>
          <AlertCircle size={19} color="#b45309" style={{ flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 14 }}>Audio could not play</div>
            <div style={{ fontSize: 13.5, marginBottom: 6 }}>{errorMessage}</div>
            {!muted && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => handlePlay(true)}
                style={{ minHeight: 38, fontSize: 13.5 }}
              >
                <RotateCcw size={14} /> Retry Audio
              </button>
            )}
          </div>
        </div>
      )}

      {revealText && (
        <div
          style={{
            marginTop: 10,
            padding: '10px 13px',
            borderRadius: 12,
            background: '#fff9ee',
            border: '1.5px solid #f3e6c8',
            fontSize: 15,
            color: 'var(--color-ink)',
            lineHeight: 1.5,
          }}
        >
          {Array.isArray(turns) && turns.length > 0 ? (
            turns.map((t, idx) => (
              <div key={idx} style={{ marginBottom: idx < turns.length - 1 ? 6 : 0 }}>
                {t.speaker && <strong style={{ color: accentColor }}>{t.speaker}: </strong>}
                <span>{t.text}</span>
              </div>
            ))
          ) : (
            <span>{text}</span>
          )}
        </div>
      )}
    </div>
  );
}
