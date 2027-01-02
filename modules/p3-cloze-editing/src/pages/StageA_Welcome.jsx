import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Sparkles } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { SUBTOPICS } from '../data/subtopics.js';
import { speakSequence, stopAudio, unlockAudioFromGesture } from '../utils/audio.js';

const WELCOME_SPEECH =
  'Hello Learner! I am Pip the Owl. Join me across Singapore to master Primary 3 Cloze, Editing, and Language Application step by step!';

const LEARN_PALETTE = [
  { color: '#6a3cf0', bg: '#f4efff' },
  { color: '#0f766e', bg: '#e9fbf4' },
  { color: '#1f5fbf', bg: '#edf4ff' },
  { color: '#7c3aed', bg: '#f6f0ff' },
  { color: '#0284c7', bg: '#ecfaff' },
  { color: '#b45309', bg: '#fff7e6' },
  { color: '#be185d', bg: '#fdf0f7' },
  { color: '#4338ca', bg: '#eef1ff' },
  { color: '#0d9488', bg: '#ebfbf9' },
  { color: '#6a3cf0', bg: '#f4efff' },
];

export default function StageA_Welcome({
  completedCount = 0,
  completedLessonsCount = 0,
  muted,
  onStart,
  onOpenTopic,
  onResetProgress,
}) {
  const hasStarted = completedCount > 0 || completedLessonsCount > 0;

  useEffect(() => {
    const seq = [
      {
        text: 'Welcome to AEIS Primary 3 English: Cloze, Editing, and Language Application!',
        style: 'statement',
        pauseAfter: 450,
      },
      {
        text: WELCOME_SPEECH,
        style: 'instruction',
        pauseAfter: 450,
      },
      {
        text: 'What You Will Learn. Let us explore all 10 lessons together.',
        style: 'statement',
        pauseAfter: 400,
      },
      ...SUBTOPICS.map((topic) => ({
        text: `Lesson ${topic.num}: ${topic.title}. ${topic.objective}`,
        style: 'statement',
        pauseAfter: 380,
      })),
      {
        text: hasStarted
          ? 'Tap Continue Learning or pick any lesson card below to keep going!'
          : 'Tap Start Learning or pick any lesson card below to begin!',
        style: 'instruction',
        pauseAfter: 0,
      },
    ];
    speakSequence(seq, { muted, dedupeKey: 'stage-welcome' });
    return () => stopAudio();
  }, [muted]);

  return (
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <div className="learn-card">
        {/* COMPACT HEADER: AEIS PREPARATION · PRIMARY 3 ENGLISH · MODULE F */}
        <div
          className="card-hero-band"
          style={{
            padding: '16px 22px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.18)',
              fontSize: 12.5,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            <Sparkles size={14} /> AEIS PREPARATION · PRIMARY 3 ENGLISH · MODULE F
          </div>
          <h1 className="screen-title" style={{ margin: 0, fontSize: 'clamp(23px, 3vw, 31px)' }}>
            Cloze, Editing &amp; Language Application
          </h1>
        </div>

        <div className="p3-welcome-body">
          {/* BOLD EXTRA-GLOSSY HERO ARTWORK + START/CONTINUE ACTION */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 880,
                borderRadius: 28,
                padding: 6,
                background: 'linear-gradient(135deg, #6a3cf0 0%, #ffc83d 48%, #0f766e 100%)',
                boxShadow: '0 26px 54px -16px rgba(42, 15, 99, 0.44), 0 0 0 3px rgba(255,255,255,0.85)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  borderRadius: 22,
                  overflow: 'hidden',
                  background: '#ffffff',
                  boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.95)',
                }}
              >
                <img
                  src="./assets/images/welcome-p3-modf.jpg"
                  alt="Cloze, Editing and Language Application adventure with Singapore landmarks, detective magnifying glass, and learning helper"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="p3-welcome-hero-img"
                />
                {/* Top Glossy Specular Highlight */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: -42,
                    left: '-6%',
                    width: '112%',
                    height: 92,
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0) 100%)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn-main p3-start-btn"
              onClick={() => {
                unlockAudioFromGesture();
                onStart();
              }}
              style={{
                minHeight: 54,
                fontSize: 18,
                padding: '12px 24px',
                boxShadow: '0 14px 30px -10px rgba(106, 60, 240, 0.55), inset 0 2px 0 rgba(255,255,255,0.38)',
              }}
            >
              <Play size={19} fill="currentColor" />
              <span>{hasStarted ? 'Continue Learning' : 'Start Learning'}</span>
              <ArrowRight size={19} />
            </button>
          </div>

          {/* GLOSSY SHINY "WHAT YOU WILL LEARN" BOX (ALL 10 MODULE F TOPICS) */}
          <section
            aria-label="What You Will Learn"
            style={{
              position: 'relative',
              borderRadius: 26,
              padding: 4,
              background: 'linear-gradient(135deg, rgba(106,60,240,0.42), rgba(255,200,61,0.55), rgba(15,118,110,0.42))',
              boxShadow: '0 22px 46px -18px rgba(42, 15, 99, 0.28)',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 22,
                padding: '22px 22px 20px',
                background: 'linear-gradient(155deg, #ffffff 0%, #f5f1ff 50%, #edfdf8 100%)',
                boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.98)',
                overflow: 'hidden',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -48,
                  left: '-8%',
                  width: '116%',
                  height: 112,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.22) 70%, rgba(255,255,255,0) 100%)',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 13px',
                        borderRadius: 999,
                        background: 'linear-gradient(90deg, #6a3cf0, #1f5fbf, #0f766e)',
                        color: '#ffffff',
                        fontSize: 12.5,
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        boxShadow: '0 4px 12px -4px rgba(106,60,240,0.45)',
                        marginBottom: 6,
                      }}
                    >
                      ✨ AEIS Primary 3 Module F · Tap to Begin
                    </span>
                    <h2 className="lesson-heading" style={{ color: '#2a0f63', fontSize: 24 }}>
                      What You Will Learn
                    </h2>
                  </div>
                  <ReadAloudButton
                    text={`What you will learn: ${SUBTOPICS.map((t) => t.title).join('. ')}`}
                    muted={muted}
                    label="Listen to Topics"
                  />
                </div>

                <div className="grid-2" style={{ gap: 11 }}>
                  {SUBTOPICS.map((topic, idx) => {
                    const pal = LEARN_PALETTE[idx % LEARN_PALETTE.length];
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          unlockAudioFromGesture();
                          onOpenTopic(topic.id);
                        }}
                        className="learn-card--interactive"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          padding: '12px 14px',
                          borderRadius: 15,
                          background: `linear-gradient(135deg, rgba(255,255,255,0.98) 0%, ${pal.bg} 100%)`,
                          border: `1.5px solid ${pal.color}38`,
                          borderLeft: `5px solid ${pal.color}`,
                          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.96), 0 8px 18px -10px rgba(27,18,56,0.18)',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span
                            style={{
                              width: 30,
                              height: 30,
                              borderRadius: 10,
                              background: `linear-gradient(145deg, ${pal.color}, #2a0f63)`,
                              color: '#ffffff',
                              fontSize: 13.5,
                              fontWeight: 800,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              boxShadow: `inset 0 1px 0 rgba(255,255,255,0.45), 0 4px 10px -3px ${pal.color}70`,
                            }}
                          >
                            {topic.num}
                          </span>
                          <span style={{ fontSize: 15.5, fontWeight: 700, color: '#1b1238', lineHeight: 1.35 }}>
                            {topic.title}
                          </span>
                        </div>
                        <ArrowRight size={16} color={pal.color} style={{ flexShrink: 0 }} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* CLEAN PIP SPEECH FOOTER + PROGRESS */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
              padding: '14px 18px',
              borderRadius: 18,
              background: 'var(--color-cream)',
              border: '1.5px solid #f3e6c8',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 240 }}>
              <ReadingMascot mood="happy" size={70} />
              <div>
                <p style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 6 }}>&ldquo;{WELCOME_SPEECH}&rdquo;</p>
                <ReadAloudButton text={WELCOME_SPEECH} muted={muted} label="Listen to Pip" />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              {completedLessonsCount > 0 && (
                <span style={{ padding: '5px 12px', borderRadius: 999, background: '#ecfdf5', color: '#1b7f3b', fontWeight: 800, fontSize: 14 }}>
                  <CheckCircle2 size={14} style={{ verticalAlign: 'text-bottom', marginRight: 4 }} />
                  {completedLessonsCount} / {SUBTOPICS.length} Tasks Done
                </span>
              )}
              {hasStarted && (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    if (window.confirm('Reset your saved P3 Module F progress on this browser?')) {
                      onResetProgress();
                    }
                  }}
                >
                  <RotateCcw size={16} /> Reset Progress
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
