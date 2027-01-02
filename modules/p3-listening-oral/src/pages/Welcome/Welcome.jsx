import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Play, RotateCcw, Sparkles, Star } from 'lucide-react';
import { LESSONS, LISTENING_LESSONS, SPEAKING_LESSONS } from '../../data/lessons.js';
import { TOPICS } from '../../data/topics.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import { getLessonProgress } from '../../utils/storage.js';
import { markAudioUnlocked } from '../../services/audioService.js';
import SmoothImage from '../../components/SmoothImage.jsx';

const WELCOME_SPEECH =
  'Hello, Primary 3 explorer! I am Pip the Owl. Get ready to listen closely, speak proudly, and explore twelve fun English adventures with me!';

export default function Welcome({ progress, muted, onStart, onOpenLesson, onOpenFinale, onResetProgress }) {
  const [imgErr, setImgErr] = useState(false);

  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const hasStarted = LESSONS.some(
    (l) => getLessonProgress(progress, l.id).status !== 'not_started'
  );
  const totalStars = LESSONS.reduce(
    (sum, l) => sum + Object.keys(getLessonProgress(progress, l.id).practiceSolved || {}).length,
    0
  );
  const maxStars = LESSONS.reduce((sum, l) => sum + (l.practice?.length || 6), 0);

  return (
    <div style={{ maxWidth: 1020, margin: '0 auto' }}>
      <div className="learn-card">
        {/* Intellia360 Hero Band */}
        <div className="card-hero-band" style={{ padding: '18px 24px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '3px 12px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.2)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            <Sparkles size={13} /> INTELLIA360 · PRIMARY 3 ENGLISH · MODULE E
          </div>
          <h1 className="screen-title" style={{ margin: 0, fontSize: 'clamp(24px, 3vw, 33px)' }}>
            Listening and Oral Communication
          </h1>
          <div className="journey-ribbon" aria-label="Learning journey">
            {['🎧 Listen', '📖 Story', '🎮 Play', '🎤 Speak', '⭐ Earn Badges'].map((step, i) => (
              <React.Fragment key={step}>
                <span className="journey-step-chip">{step}</span>
                {i < 4 && (
                  <span aria-hidden="true" style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 800, fontSize: 12 }}>
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: 22 }}>
          {/* Hero 3D Illustration + Primary CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 15 }}>
            <div
              style={{
                width: '100%',
                maxWidth: 740,
                borderRadius: 24,
                padding: 5,
                background: 'linear-gradient(135deg, #a78bfa 0%, #ffc83d 48%, #2dd4bf 100%)',
                boxShadow: '0 20px 42px -16px rgba(42, 15, 99, 0.34)',
              }}
            >
              <div
                style={{
                  borderRadius: 19,
                  overflow: 'hidden',
                  aspectRatio: '16 / 9',
                  maxHeight: 300,
                  width: '100%',
                  background: '#ede9fe',
                }}
              >
                <SmoothImage
                  src="./images/mascot/welcome-hero.webp"
                  alt="Pip the Owl with headphones beside two smiling Primary 3 children holding a storybook and microphone"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  objectPosition="center 38%"
                  fallback={
                    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)' }} />
                  }
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-main"
                onClick={() => {
                  markAudioUnlocked();
                  onStart();
                }}
                style={{ minWidth: 230 }}
              >
                <Play size={18} fill="currentColor" />
                <span>{hasStarted ? 'Continue Learning' : 'Start Learning'}</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="btn-accent"
                onClick={() => {
                  markAudioUnlocked();
                  onOpenFinale();
                }}
                style={{ minHeight: 52 }}
              >
                <Compass size={18} />
                <span>Final Challenge</span>
              </button>

              {hasStarted && (
                <span className="status-chip is-completed" style={{ fontSize: 13.5, padding: '8px 14px' }}>
                  <Star size={14} fill="#ffc83d" color="#d97706" /> {totalStars}/{maxStars} Stars · {completedCount}/12 Lessons
                </span>
              )}
            </div>
          </div>

          {/* Two Visually Distinct Main Topic Cards */}
          <div className="grid-2" style={{ gap: 16 }}>
            {TOPICS.map((topic) => {
              const list = topic.id === 'listening' ? LISTENING_LESSONS : SPEAKING_LESSONS;
              const doneInTopic = list.filter(
                (l) => getLessonProgress(progress, l.id).status === 'completed'
              ).length;
              return (
                <section
                  key={topic.id}
                  style={{
                    borderRadius: 22,
                    padding: 18,
                    background: topic.softBg,
                    border: `2px solid ${topic.borderColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: topic.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Topic {topic.num} · {topic.subtitle}
                      </div>
                      <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-ink)' }}>
                        {topic.emoji} {topic.title}
                      </h2>
                    </div>
                    <span className="status-chip" style={{ background: '#fff', color: topic.color, border: `1.5px solid ${topic.borderColor}` }}>
                      {doneInTopic} / {list.length} Done
                    </span>
                  </div>
                  <p style={{ fontSize: 14.5, color: 'var(--color-muted)', margin: 0 }}>{topic.description}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {list.map((lesson) => {
                      const done = getLessonProgress(progress, lesson.id).status === 'completed';
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => onOpenLesson(lesson.id)}
                          className="btn-outline"
                          style={{
                            width: '100%',
                            minHeight: 46,
                            padding: '7px 12px',
                            justifyContent: 'space-between',
                            textAlign: 'left',
                            fontSize: 14.5,
                            borderColor: done ? '#86efac' : topic.borderColor,
                            background: done ? '#ecfdf5' : '#ffffff',
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                            <span
                              style={{
                                width: 26,
                                height: 26,
                                borderRadius: 8,
                                background: topic.color,
                                color: '#fff',
                                fontSize: 12.5,
                                fontWeight: 800,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                              }}
                            >
                              {lesson.num}
                            </span>
                            <span style={{ color: 'var(--color-ink)', fontWeight: 700 }}>{lesson.title}</span>
                          </span>
                          {done ? <CheckCircle2 size={16} color="#1b7f3b" /> : <ArrowRight size={15} color={topic.color} />}
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Pip Greeting Companion Bar */}
          <OwlCompanionBar
            mood="happy"
            message={WELCOME_SPEECH}
            autoPlay={true}
            muted={muted}
            resetKey="p3-welcome"
            accentColor="#6a3cf0"
          />

          {hasStarted && (
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  if (window.confirm('Reset all saved Primary 3 progress on this browser?')) {
                    onResetProgress();
                  }
                }}
              >
                <RotateCcw size={15} /> Reset Progress
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
