import React from 'react';
import { ArrowLeft, Award, Compass, Home, Layers, Target, Volume2, VolumeX } from 'lucide-react';

export default function Navigation({
  view,
  activeLessonCode,
  audioMuted,
  onToggleMute,
  onGoWelcome,
  onGoObjectives,
  onGoLessons,
  onGoFinale,
  onGoRewards,
  onBack,
  completedCount = 0,
}) {
  const showBack = view !== 'welcome';

  return (
    <header className="aeis-header">
      <div className="container-page aeis-header-inner">
        <button
          type="button"
          onClick={onGoWelcome}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
            minHeight: 46,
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
              fontSize: 15.5,
              fontFamily: 'var(--font-heading)',
              boxShadow: '0 4px 10px -2px rgba(106, 60, 240, 0.35)',
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            360
          </span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--color-ink)', lineHeight: 1.15 }}>
              Intellia360 · P3 English
            </div>
            <div
              style={{
                fontSize: 11,
                color: 'var(--color-muted)',
                fontWeight: 800,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
              }}
            >
              {activeLessonCode ? `MODULE E · ${activeLessonCode}` : 'LISTENING & ORAL COMMUNICATION'}
            </div>
          </div>
        </button>

        <nav aria-label="Main navigation" style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {showBack && (
            <button
              type="button"
              className="btn-outline"
              onClick={onBack}
              style={{ minHeight: 40, padding: '5px 11px', fontSize: 13.5 }}
            >
              <ArrowLeft size={15} /> Back
            </button>
          )}

          <button
            type="button"
            className="btn-outline"
            onClick={onGoWelcome}
            style={{
              minHeight: 40,
              padding: '5px 11px',
              fontSize: 13.5,
              borderColor: view === 'welcome' ? 'var(--color-royal)' : undefined,
              background: view === 'welcome' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'welcome' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Home size={15} /> Home
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoObjectives}
            style={{
              minHeight: 40,
              padding: '5px 11px',
              fontSize: 13.5,
              borderColor: view === 'objectives' ? 'var(--color-royal)' : undefined,
              background: view === 'objectives' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'objectives' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Target size={15} /> Goals
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoLessons}
            style={{
              minHeight: 40,
              padding: '5px 11px',
              fontSize: 13.5,
              borderColor: view === 'dashboard' || view === 'lesson' ? 'var(--color-royal)' : undefined,
              background: view === 'dashboard' || view === 'lesson' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'dashboard' || view === 'lesson' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Layers size={15} /> Lessons
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoFinale}
            style={{
              minHeight: 40,
              padding: '5px 11px',
              fontSize: 13.5,
              borderColor: view === 'finale' ? '#d97706' : undefined,
              background: view === 'finale' ? '#fef3c7' : undefined,
              color: view === 'finale' ? '#92400e' : undefined,
            }}
          >
            <Compass size={15} /> Final Challenge
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onGoRewards}
            style={{
              minHeight: 40,
              padding: '5px 11px',
              fontSize: 13.5,
              borderColor: view === 'results' ? 'var(--color-royal)' : undefined,
              background: view === 'results' ? 'var(--color-lavender-soft)' : undefined,
              color: view === 'results' ? 'var(--color-royal)' : undefined,
            }}
          >
            <Award size={15} /> Badges ({completedCount}/12)
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={onToggleMute}
            aria-label={audioMuted ? 'Turn audio on' : 'Mute audio'}
            aria-pressed={audioMuted}
            style={{ minHeight: 40, padding: '5px 11px', fontSize: 13.5 }}
          >
            {audioMuted ? <VolumeX size={15} color="#b45309" /> : <Volume2 size={15} color="#6a3cf0" />}
            <span>{audioMuted ? 'Muted' : 'Sound On'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
