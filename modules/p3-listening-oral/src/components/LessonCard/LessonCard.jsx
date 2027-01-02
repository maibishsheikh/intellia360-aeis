import React from 'react';
import { ArrowRight, CheckCircle2, Play, RotateCcw, Star } from 'lucide-react';
import ProgressBar from '../ProgressBar.jsx';
import SmoothImage from '../SmoothImage.jsx';
import { getStatusLabel } from '../../utils/storage.js';

export default function LessonCard({ lesson, lessonProgress, onOpen }) {
  const status = lessonProgress?.status || 'not_started';
  const totalTasks = lesson.practice?.length || 6;
  const solvedCount = Object.keys(lessonProgress?.practiceSolved || {}).length;
  const completedPhases = (lessonProgress?.completedPhases || []).length;
  const progressPct = status === 'completed' ? 100 : Math.round((completedPhases / 3) * 100);

  const statusClass =
    status === 'completed'
      ? 'is-completed'
      : status === 'in_progress'
      ? 'is-in-progress'
      : 'is-not-started';

  const ctaLabel =
    status === 'completed'
      ? 'Review Lesson'
      : status === 'in_progress'
      ? 'Continue'
      : 'Start Lesson';

  return (
    <article
      className="learn-card learn-card--interactive"
      style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
    >
      <div style={{ position: 'relative', width: '100%', height: 168, background: '#ede9fe', overflow: 'hidden' }}>
        <SmoothImage
          src={lesson.image}
          alt={`${lesson.title} 3D scene illustration`}
          loading="lazy"
          decoding="async"
          objectPosition="center 30%"
          fallback={
            <div
              style={{
                width: '100%',
                height: '100%',
                background: `linear-gradient(135deg, ${lesson.color}, #2a0f63)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                textAlign: 'center',
                padding: 16,
                gap: 4,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, opacity: 0.9, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                {lesson.topicId === 'listening' ? 'Listening Lesson' : 'Speaking Lesson'} {lesson.num}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.85 }}>
                Illustration unavailable
              </div>
            </div>
          }
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(27,18,56,0.22) 0%, rgba(27,18,56,0.06) 55%, rgba(27,18,56,0.24) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            right: 10,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              padding: '4px 11px',
              borderRadius: 999,
              background: lesson.color,
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 800,
              boxShadow: '0 2px 8px rgba(0,0,0,0.22)',
            }}
          >
            Lesson {lesson.num}
          </span>
          <span className={`status-chip ${statusClass}`}>
            {status === 'completed' && <CheckCircle2 size={13} />}
            <span>{getStatusLabel(status)}</span>
          </span>
        </div>

        <span
          style={{
            position: 'absolute',
            bottom: 8,
            left: 10,
            padding: '2px 9px',
            borderRadius: 999,
            background: 'rgba(27,18,56,0.75)',
            color: '#fff',
            fontSize: 11.5,
            fontWeight: 800,
          }}
        >
          {lesson.topicId === 'listening' ? '🎧 Listening' : '🎤 Speaking'} · {lesson.difficulty}
        </span>
      </div>

      <div
        style={{
          padding: '15px 17px 17px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div>
          <h3 style={{ fontSize: 17.5, fontWeight: 800, color: 'var(--color-ink)', marginBottom: 5 }}>
            {lesson.title}
          </h3>
          <p style={{ fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.45 }}>
            {lesson.shortDescription}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5, fontWeight: 800, color: 'var(--color-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Star size={14} fill={solvedCount > 0 ? '#ffc83d' : 'none'} color={solvedCount > 0 ? '#d97706' : '#94a3b8'} />
              Practice: {solvedCount}/{totalTasks}
            </span>
            <span style={{ color: lesson.color }}>{progressPct}%</span>
          </div>

          <ProgressBar value={progressPct} color={lesson.color} label={`${lesson.title} progress`} />

          <button
            type="button"
            className="btn-main"
            onClick={() => onOpen(lesson.id)}
            style={{
              width: '100%',
              minHeight: 46,
              background: status === 'completed' ? '#0f766e' : lesson.color,
              boxShadow: 'none',
              fontSize: 15,
            }}
          >
            {status === 'completed' ? <RotateCcw size={15} /> : <Play size={15} fill="currentColor" />}
            <span>{ctaLabel}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
