import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Award, Layers, Printer, RotateCcw, Star } from 'lucide-react';
import OwlMascot, { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { FINAL_BADGE, LESSON_BADGES, MILESTONE_BADGES } from '../../data/badges.js';
import { LESSONS } from '../../data/lessons.js';
import { getLessonProgress } from '../../utils/storage.js';

export default function Results({ progress, muted = false, onOpenLesson, onBackToLessons, onResetProgress }) {
  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;
  const finaleDone = Boolean(progress.finale?.completed);
  const allCompleted = completedCount === LESSONS.length && finaleDone;

  const totalStars = LESSONS.reduce(
    (sum, l) => sum + Object.keys(getLessonProgress(progress, l.id).practiceSolved || {}).length,
    0
  );
  const maxStars = LESSONS.reduce((sum, l) => sum + (l.practice?.length || 6), 0);
  const earnedStickers = Array.from(
    new Set(LESSONS.flatMap((l) => getLessonProgress(progress, l.id).stickers || []))
  );

  useEffect(() => {
    if (!allCompleted) return;
    try { confetti({ particleCount: 90, spread: 72, origin: { y: 0.65 } }); } catch { /* ignore */ }
  }, [allCompleted]);

  const isMilestoneEarned = (m) => {
    if (m.type === 'finale') return finaleDone;
    if (m.type === 'topic') {
      return LESSONS.filter((l) => l.topicId === m.topicId).every(
        (l) => getLessonProgress(progress, l.id).status === 'completed'
      );
    }
    if (m.type === 'lessons') {
      return m.lessonIds.every((id) => getLessonProgress(progress, id).status === 'completed');
    }
    return false;
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="learn-card" style={{ padding: 26, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            borderRadius: 999,
            background: '#fef3c7',
            border: '2px solid #ffc83d',
            color: '#78350f',
            fontWeight: 800,
            fontSize: 14.5,
          }}
        >
          <Award size={16} /> {allCompleted ? FINAL_BADGE.title : 'Primary 3 Badges & Progress'}
        </div>

        <OwlMascot mood={allCompleted ? 'celebrating' : completedCount > 0 ? 'excited' : 'happy'} size={102} floating={true} />

        <h1 className="screen-title">
          {allCompleted ? 'Congratulations, Communication Master!' : 'Your Learning Progress & Rewards'}
        </h1>

        <p style={{ fontSize: 17, color: 'var(--color-muted)', maxWidth: 560, margin: 0 }}>
          You completed <strong>{completedCount} / {LESSONS.length}</strong> lessons and earned{' '}
          <strong>{totalStars} / {maxStars}</strong> practice stars!
        </p>

        <div style={{ width: '100%', maxWidth: 620, padding: 16, borderRadius: 18, background: 'var(--color-cream)', border: '1.5px solid var(--color-warm-border)', textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 14, marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
            <span>Module Progress: {completedCount}/12 Lessons</span>
            <span style={{ color: '#b45309' }}>
              <Star size={14} fill="#ffc83d" color="#d97706" style={{ verticalAlign: 'text-bottom' }} /> {totalStars}/{maxStars} Stars
            </span>
          </div>
          <ProgressBar value={Math.round((completedCount / LESSONS.length) * 100)} color="#6a3cf0" />
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn-main" onClick={onBackToLessons}>
            <Layers size={16} /> Back to All Lessons
          </button>
          <button type="button" className="btn-outline" onClick={() => window.print()}>
            <Printer size={16} /> Print Progress
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              if (window.confirm('Reset all saved progress and badges?')) onResetProgress();
            }}
          >
            <RotateCcw size={16} /> Reset Progress
          </button>
        </div>
      </div>

      <OwlCompanionBar
        mood={allCompleted ? 'celebrating' : completedCount > 0 ? 'excited' : 'happy'}
        message={
          allCompleted
            ? 'Hooray! You completed all twelve Primary 3 lessons and the Final Challenge! You are a Communication Master!'
            : `Great listening and speaking work! You completed ${completedCount} out of ${LESSONS.length} lessons and earned ${totalStars} out of ${maxStars} stars!`
        }
        autoPlay={allCompleted}
        muted={muted}
        resetKey={`results-${completedCount}-${finaleDone}`}
        accentColor="#6a3cf0"
      />

      {/* Special Milestone Badges */}
      <section className="learn-card" style={{ padding: 22 }}>
        <h2 className="lesson-heading" style={{ marginBottom: 14 }}>Special Adventure Badges</h2>
        <div className="grid-3" style={{ gap: 12 }}>
          {MILESTONE_BADGES.map((b) => {
            const earned = isMilestoneEarned(b);
            return (
              <div
                key={b.id}
                style={{
                  padding: 15,
                  borderRadius: 18,
                  border: `2px solid ${earned ? b.color : '#e2e8f0'}`,
                  background: earned ? '#fffdf5' : '#f8fafc',
                  textAlign: 'center',
                  opacity: earned ? 1 : 0.72,
                }}
              >
                <div style={{ fontSize: 34, marginBottom: 4 }}>{earned ? b.emoji : '🔒'}</div>
                <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--color-ink)' }}>{b.title}</div>
                <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 4 }}>{b.description}</div>
                {earned && <div style={{ fontSize: 12.5, fontWeight: 800, color: '#1b7f3b', marginTop: 6 }}>✓ Unlocked!</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 12 Lesson Badges */}
      <section className="learn-card" style={{ padding: 22 }}>
        <h2 className="lesson-heading" style={{ marginBottom: 14 }}>Twelve Lesson Badges</h2>
        <div className="grid-4" style={{ gap: 10 }}>
          {LESSONS.map((lesson) => {
            const lp = getLessonProgress(progress, lesson.id);
            const badge = LESSON_BADGES[lesson.id];
            const earned = lp.status === 'completed';
            const solved = Object.keys(lp.practiceSolved || {}).length;
            return (
              <button
                key={badge.id}
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="visual-choice-card"
                style={{ borderColor: earned ? badge.color : '#e2e8f0', background: earned ? '#fffdf5' : '#f8fafc', textAlign: 'center' }}
              >
                <span style={{ fontSize: 28 }}>{earned ? badge.emoji : '🎯'}</span>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{badge.title}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: earned ? '#1b7f3b' : 'var(--color-muted)' }}>
                  L{lesson.num} · {solved}/{lesson.practice.length} Stars
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, color: lesson.color, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  Open <ArrowRight size={11} />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Stickers */}
      <section className="learn-card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <h2 className="lesson-heading" style={{ margin: 0 }}>Collected Activity Stickers</h2>
          <span className="status-chip is-completed">🏅 {earnedStickers.length} Stickers</span>
        </div>
        {earnedStickers.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {earnedStickers.map((st) => (
              <span key={st} className="sticker-chip">🏅 {st}</span>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: 14.5, color: 'var(--color-muted)', margin: 0 }}>
            Complete practice challenges inside any lesson to collect shiny stickers!
          </p>
        )}
      </section>
    </div>
  );
}
