import React, { useState } from 'react';
import { Award, Compass, RotateCcw, Star } from 'lucide-react';
import { LESSONS, LISTENING_LESSONS, SPEAKING_LESSONS } from '../../data/lessons.js';
import { TOPICS } from '../../data/topics.js';
import LessonCard from '../../components/LessonCard/LessonCard.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import { getLessonProgress } from '../../utils/storage.js';

export default function LessonSelection({
  progress,
  muted,
  onOpenLesson,
  onOpenFinale,
  onOpenRewards,
  onResetProgress,
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'listening' | 'speaking'

  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const totalStars = LESSONS.reduce(
    (sum, l) => sum + Object.keys(getLessonProgress(progress, l.id).practiceSolved || {}).length,
    0
  );
  const maxStars = LESSONS.reduce((sum, l) => sum + (l.practice?.length || 6), 0);
  const hasAnyProgress = LESSONS.some(
    (l) => getLessonProgress(progress, l.id).status !== 'not_started'
  );

  const visibleTopics = filter === 'all' ? TOPICS : TOPICS.filter((t) => t.id === filter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Top Progress Banner */}
      <div className="learn-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: '#6a3cf0', textTransform: 'uppercase' }}>
              Module E · 2 Main Topics · 12 Lessons
            </div>
            <h1 className="screen-title" style={{ fontSize: 28 }}>Choose Your Adventure</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="status-chip is-completed" style={{ fontSize: 13.5, padding: '6px 13px' }}>
              ✓ {completedCount} / {LESSONS.length} Done
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 13px',
                borderRadius: 999,
                background: 'var(--color-accent-soft)',
                color: '#92400e',
                fontSize: 13.5,
                fontWeight: 800,
              }}
            >
              <Star size={14} fill="#ffc83d" color="#d97706" /> {totalStars} / {maxStars} Stars
            </span>
            <button type="button" className="btn-outline" onClick={onOpenRewards} style={{ minHeight: 40, fontSize: 14 }}>
              <Award size={15} color="#6a3cf0" /> Badges
            </button>
          </div>
        </div>

        <ProgressBar value={Math.round((completedCount / LESSONS.length) * 100)} color="#6a3cf0" />

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
          {[
            { id: 'all', label: 'All 12 Lessons' },
            { id: 'listening', label: '🎧 Listening (1–5)' },
            { id: 'speaking', label: '🎤 Speaking (6–12)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className="btn-outline"
              onClick={() => setFilter(tab.id)}
              style={{
                minHeight: 40,
                fontSize: 14,
                borderColor: filter === tab.id ? '#6a3cf0' : undefined,
                background: filter === tab.id ? '#6a3cf0' : '#fff',
                color: filter === tab.id ? '#fff' : undefined,
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <OwlCompanionBar
        mood={completedCount === LESSONS.length ? 'celebrating' : 'happy'}
        message={
          completedCount === LESSONS.length
            ? 'Hoo-hoo! All 12 lessons complete! Try The Great English Communication Adventure finale!'
            : 'Pick any lesson below! Start with Topic 1 Listening Skills (1–5), then shine in Topic 2 Speaking Skills (6–12).'
        }
        autoPlay={true}
        muted={muted}
        resetKey={`dash-${completedCount}`}
        accentColor="#6a3cf0"
      />

      {visibleTopics.map((topic) => {
        const list = topic.id === 'listening' ? LISTENING_LESSONS : SPEAKING_LESSONS;
        return (
          <section key={topic.id} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              className="topic-banner"
              style={{
                background: topic.softBg,
                border: `2px solid ${topic.borderColor}`,
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: topic.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Topic {topic.num} · {topic.subtitle}
                </div>
                <h2 style={{ fontSize: 23, fontWeight: 800, color: 'var(--color-ink)' }}>
                  {topic.emoji} {topic.title}
                </h2>
                <p style={{ fontSize: 14.5, color: 'var(--color-muted)', marginTop: 2 }}>{topic.description}</p>
              </div>
              <span className="sticker-chip" style={{ fontSize: 13.5 }}>
                🏅 Topic Badge: {topic.badgeTitle}
              </span>
            </div>

            <div className="grid-3">
              {list.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  lessonProgress={getLessonProgress(progress, lesson.id)}
                  onOpen={onOpenLesson}
                />
              ))}
            </div>
          </section>
        );
      })}

      {/* Final Challenge Banner */}
      <div
        className="learn-card"
        style={{
          padding: 22,
          background: 'linear-gradient(135deg, #2a0f63 0%, #6a3cf0 55%, #0f766e 100%)',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#ffc83d', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Final Module Challenge
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff', marginTop: 2 }}>
            The Great English Communication Adventure
          </h2>
          <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.9)', marginTop: 4 }}>
            Combine listening, sequencing, pronunciation, picture talk, and polite conversations in 5 capstone missions!
          </p>
        </div>
        <button type="button" className="btn-accent" onClick={onOpenFinale} style={{ minHeight: 48 }}>
          <Compass size={17} /> Start Final Challenge
        </button>
      </div>

      {hasAnyProgress && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              if (window.confirm('Reset all saved progress and badges on this browser?')) {
                onResetProgress();
              }
            }}
          >
            <RotateCcw size={15} /> Reset Progress
          </button>
        </div>
      )}
    </div>
  );
}
