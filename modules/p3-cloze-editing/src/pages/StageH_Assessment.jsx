import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Clock, Flag } from 'lucide-react';
import { ASSESSMENT_ITEMS } from '../data/assessment.js';
import { SUBTOPICS } from '../data/subtopics.js';
import ProgressBar from '../components/ProgressBar.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { shuffleItems } from '../utils/shuffle.js';
import { scoreAssessment } from '../utils/scoring.js';
import { playOnTap, speakSequence, stopAudio } from '../utils/audio.js';

function formatElapsed(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function StageH_Assessment({ muted, onFinishAssessment }) {
  const [examStarted, setExamStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answersById, setAnswersById] = useState({});
  const [flaggedIds, setFlaggedIds] = useState({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Elapsed timer runs once student enters the active exam
  useEffect(() => {
    if (!examStarted) return undefined;
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [examStarted]);

  const item = ASSESSMENT_ITEMS[idx];
  const topic = SUBTOPICS.find((t) => t.id === item.subtopicId);
  const shuffledOpts = useMemo(() => shuffleItems(item.options), [item.id]);

  const currentPick = answersById[item.id] || '';
  const answeredCount = ASSESSMENT_ITEMS.filter((q) => Boolean(answersById[q.id])).length;
  const remainingCount = ASSESSMENT_ITEMS.length - answeredCount;
  const flaggedCount = Object.values(flaggedIds).filter(Boolean).length;
  const allAnswered = answeredCount === ASSESSMENT_ITEMS.length;

  useEffect(() => {
    if (!examStarted) {
      speakSequence(
        [
          {
            text: 'AEIS Primary 3 English Exam. Ready to show what you have learned?',
            style: 'statement',
            pauseAfter: 400,
          },
          {
            text: 'Answer all 10 scored Cloze, Editing, and Language Application questions at your own pace. Press Start Your Exam when you are ready!',
            style: 'instruction',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: 'exam-gate' }
      );
      return () => stopAudio();
    }

    speakSequence(
      [
        {
          text: `Question ${idx + 1} of ${ASSESSMENT_ITEMS.length}.`,
          style: 'statement',
          pauseAfter: 380,
        },
        {
          text: `${item.contextTitle}: ${item.contextText}`,
          style: 'statement',
          pauseAfter: 480,
        },
        {
          text: item.question,
          style: 'question',
          pauseAfter: 550,
        },
        ...shuffledOpts.map((opt, optIdx) => ({
          text: `Option ${String.fromCharCode(65 + optIdx)}: ${opt.text}`,
          style: 'statement',
          pauseAfter: optIdx === shuffledOpts.length - 1 ? 0 : 380,
        })),
      ],
      { muted, dedupeKey: `exam-${item.id}` }
    );
    return () => stopAudio();
  }, [examStarted, item?.id, muted]);

  const selectOption = (optId) => {
    stopAudio();
    setAnswersById((prev) => ({ ...prev, [item.id]: optId }));
  };

  const toggleFlag = () => {
    const nextFlagged = !flaggedIds[item.id];
    setFlaggedIds((prev) => ({ ...prev, [item.id]: nextFlagged }));
    playOnTap(
      nextFlagged ? `Question ${idx + 1} marked for review.` : `Question ${idx + 1} review flag removed.`,
      { muted, style: 'statement' }
    );
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    stopAudio();
    const scored = scoreAssessment(ASSESSMENT_ITEMS, answersById);
    playOnTap(`Well done! You scored ${scored.correct} out of ${scored.total}!`, { muted, style: 'celebration' });
    onFinishAssessment(scored);
  };

  // Keyboard shortcuts: A/B/C/D to pick option, Left/Right arrows to move between questions
  useEffect(() => {
    if (!examStarted) return undefined;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const key = e.key.toUpperCase();
      const letters = ['A', 'B', 'C', 'D'];
      const letterIdx = letters.indexOf(key);
      if (letterIdx !== -1 && shuffledOpts[letterIdx]) {
        selectOption(shuffledOpts[letterIdx].id);
        return;
      }
      if (e.key === 'ArrowLeft' && idx > 0) {
        stopAudio();
        setIdx((i) => i - 1);
      } else if (e.key === 'ArrowRight' && idx < ASSESSMENT_ITEMS.length - 1) {
        stopAudio();
        setIdx((i) => i + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [examStarted, idx, shuffledOpts]);

  /* =========================================================
     VIEW 1: START YOUR EXAM GATE (Wide Glossy 3D Exam Banner)
     ========================================================= */
  if (!examStarted) {
    return (
      <div style={{ maxWidth: 920, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <h1 className="lesson-heading" style={{ margin: 0, fontSize: 25 }}>
            AEIS Module F Exam
          </h1>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 999,
              background: '#f4efff',
              color: '#6a3cf0',
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            {ASSESSMENT_ITEMS.length} Questions · {SUBTOPICS.length} Lessons
          </span>
        </div>

        <div className="learn-card" style={{ padding: '28px 24px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          {/* Wide Horizontal Glossy 3D EXAM Banner */}
          <div
            style={{
              width: '100%',
              maxWidth: 660,
              borderRadius: 24,
              padding: 4,
              background: 'linear-gradient(135deg, #f472b6 0%, #6a3cf0 36%, #ffc83d 68%, #0f766e 100%)',
              boxShadow: '0 22px 44px -16px rgba(42, 15, 99, 0.36)',
            }}
          >
            <div
              style={{
                position: 'relative',
                height: 295,
                borderRadius: 20,
                background: 'linear-gradient(135deg, #fce7f3 0%, #e9d5ff 35%, #dbeafe 70%, #fef3c7 100%)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Decorative Wide 3D Clouds & Floating Accents */}
              <svg viewBox="0 0 660 238" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <circle cx="95" cy="70" r="76" fill="#ffffff" opacity="0.38" />
                <circle cx="565" cy="80" r="82" fill="#ffffff" opacity="0.38" />
                <circle cx="330" cy="124" r="108" fill="#ffffff" opacity="0.62" />
                <path d="M0 194 Q170 156 330 186 T660 176 L660 238 L0 238 Z" fill="#c084fc" opacity="0.24" />

                {/* Left Floating 3D Badge */}
                <g transform="translate(52, 68) rotate(-8)" style={{ filter: 'drop-shadow(0 8px 12px rgba(42,15,99,0.2))' }}>
                  <rect width="106" height="58" rx="16" fill="#ffffff" stroke="#a855f7" strokeWidth="3.5" />
                  <text x="53" y="37" textAnchor="middle" fontWeight="900" fontSize="22" fill="#6a3cf0">A+ 100%</text>
                </g>

                {/* Right Floating 3D Badge */}
                <g transform="translate(496, 82) rotate(7)" style={{ filter: 'drop-shadow(0 8px 12px rgba(15,118,110,0.2))' }}>
                  <rect width="112" height="58" rx="16" fill="#ffffff" stroke="#10b981" strokeWidth="3.5" />
                  <text x="56" y="37" textAnchor="middle" fontWeight="900" fontSize="19" fill="#0f766e">10 Skills ✓</text>
                </g>

                {/* Sparkle Stars */}
                <g fill="#fbbf24">
                  <path d="M180 42 L184 52 L194 56 L184 60 L180 70 L176 60 L166 56 L176 52 Z" />
                  <path d="M482 40 L486 49 L495 53 L486 57 L482 66 L478 57 L469 53 L478 49 Z" />
                </g>
              </svg>

              {/* Glossy User EXAM Paper + Violet Pencil + Gold Star Illustration */}
              <img
                src="./assets/images/p3-exam-hero.png"
                alt="AEIS Module F Exam paper and violet pencil"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="p3-exam-hero-img"
                style={{
                  filter: 'drop-shadow(0 12px 18px rgba(42, 15, 99, 0.25))',
                }}
              />

              {/* Top Specular Glossy Glass Dome Highlight */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -48,
                  left: '-8%',
                  width: '116%',
                  height: 112,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.14) 65%, rgba(255,255,255,0) 100%)',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                  zIndex: 2,
                }}
              />
            </div>
          </div>

          <h2 className="screen-title" style={{ margin: 0, fontSize: 27 }}>
            Start Your Exam
          </h2>

          {/* Info Summary Pills */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span style={{ padding: '5px 13px', borderRadius: 999, background: '#f1f5f9', color: '#1e293b', fontSize: 13.5, fontWeight: 800 }}>
              10 Scored Questions
            </span>
            <span style={{ padding: '5px 13px', borderRadius: 999, background: '#f4efff', color: '#6a3cf0', fontSize: 13.5, fontWeight: 800 }}>
              10 Lessons
            </span>
            <span style={{ padding: '5px 13px', borderRadius: 999, background: '#e6faf5', color: '#0f766e', fontSize: 13.5, fontWeight: 800 }}>
              All Module F Skills
            </span>
            <span style={{ padding: '5px 13px', borderRadius: 999, background: '#fff7d6', color: '#92400e', fontSize: 13.5, fontWeight: 800 }}>
              No Hints
            </span>
          </div>

          <p style={{ margin: 0, maxWidth: 540, fontSize: 16, lineHeight: 1.55, color: 'var(--color-muted)', fontWeight: 600 }}>
            Answer all 10 scored Cloze, Editing, and Language Application questions at your own pace. You can flag tricky questions and jump between any numbers before submitting!
          </p>

          <button
            type="button"
            className="btn-main p3-start-btn"
            onClick={() => {
              stopAudio();
              setExamStarted(true);
            }}
            style={{
              minHeight: 50,
              fontSize: 17,
              boxShadow: '0 12px 26px -10px rgba(106, 60, 240, 0.55)',
            }}
          >
            <span>Start Your Exam</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     VIEW 2: ACTIVE EXAM WORKSPACE WITH QUESTION PALETTE
     ========================================================= */
  const letters = ['A', 'B', 'C', 'D'];
  const isFlagged = Boolean(flaggedIds[item.id]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Exam Status Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <h1 className="lesson-heading" style={{ margin: 0, fontSize: 24 }}>
            AEIS Module F Exam
          </h1>
          <span style={{ padding: '4px 12px', borderRadius: 999, background: '#f4efff', color: '#6a3cf0', fontSize: 13, fontWeight: 800 }}>
            No Hints · Scored / {ASSESSMENT_ITEMS.length}
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 14px',
            borderRadius: 999,
            background: '#ffffff',
            border: '1.5px solid #dfd7f7',
            color: '#1b1238',
            fontSize: 14,
            fontWeight: 800,
          }}
        >
          <Clock size={15} color="#6a3cf0" />
          <span>Elapsed {formatElapsed(elapsedSeconds)}</span>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="exam-workspace-grid">
        {/* Left: Question Card */}
        <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ padding: '4px 11px', borderRadius: 999, background: '#f1f5f9', color: '#1b1238', fontSize: 13, fontWeight: 800 }}>
                Question {idx + 1} of {ASSESSMENT_ITEMS.length}
              </span>
              {topic && (
                <span style={{ padding: '4px 11px', borderRadius: 999, background: '#f4efff', color: '#6a3cf0', fontSize: 13, fontWeight: 800 }}>
                  {topic.code} · {topic.shortTitle}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ReadAloudButton
                text={`${item.contextText} ${item.question}`}
                muted={muted}
                label="Listen"
                style="question"
              />
              <button
                type="button"
                className="btn-outline"
                onClick={toggleFlag}
                style={{
                  minHeight: 38,
                  padding: '5px 12px',
                  fontSize: 13.5,
                  borderColor: isFlagged ? '#d97706' : undefined,
                  background: isFlagged ? '#fff7d6' : undefined,
                  color: isFlagged ? '#92400e' : undefined,
                }}
              >
                <Flag size={14} fill={isFlagged ? '#d97706' : 'none'} />
                <span>{isFlagged ? 'Flagged' : 'Mark for Review'}</span>
              </button>
            </div>
          </div>

          <ProgressBar value={((idx + 1) / ASSESSMENT_ITEMS.length) * 100} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span className="small-label" style={{ color: 'var(--color-muted)' }}>
              SELECT ONE ANSWER
            </span>
            <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--color-muted)' }}>
              KEYS A B C D · ← →
            </span>
          </div>

          {/* Stimulus Context Box */}
          <div style={{ padding: '12px 15px', borderRadius: 12, background: '#fdf9ef', border: '1px solid #eedcb8', fontSize: 15.5, color: '#1b1238', lineHeight: 1.5 }}>
            <strong style={{ color: '#92400e' }}>{item.contextTitle}:</strong> {item.contextText}
          </div>

          {/* Highlighted Question Prompt */}
          <div
            style={{
              padding: '16px 18px',
              borderRadius: 14,
              background: '#f7f4ff',
              borderLeft: '4px solid #6a3cf0',
            }}
          >
            <h2 className="lesson-heading" style={{ fontSize: 21, margin: 0, color: '#1b1238', lineHeight: 1.45 }}>
              {item.question}
            </h2>
          </div>

          {/* Options with A/B/C/D Letter Squares */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {shuffledOpts.map((opt, optIdx) => {
              const selected = currentPick === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => selectOption(opt.id)}
                  className={`btn-option ${selected ? 'is-selected' : ''}`}
                  style={{ justifyContent: 'flex-start', gap: 12 }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      background: selected ? '#6a3cf0' : '#f1eef9',
                      color: selected ? '#ffffff' : '#2a0f63',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13.5,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {letters[optIdx] || optIdx + 1}
                  </span>
                  <span style={{ flex: 1, textAlign: 'left' }}>{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--color-line)' }}>
            <button
              type="button"
              className="btn-outline"
              disabled={idx === 0}
              onClick={() => {
                stopAudio();
                setIdx((i) => Math.max(0, i - 1));
              }}
            >
              <ArrowLeft size={16} /> Previous
            </button>

            <button
              type="button"
              className="btn-main"
              disabled={idx === ASSESSMENT_ITEMS.length - 1}
              onClick={() => {
                stopAudio();
                setIdx((i) => Math.min(ASSESSMENT_ITEMS.length - 1, i + 1));
              }}
            >
              <span>Next Question</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right: Question Palette Card */}
        <aside className="learn-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 16, color: '#1b1238' }}>Question Palette</strong>
            <span style={{ padding: '2px 9px', borderRadius: 999, background: '#ecfdf5', color: '#0f766e', fontSize: 12.5, fontWeight: 800 }}>
              {answeredCount}/{ASSESSMENT_ITEMS.length}
            </span>
          </div>

          {/* 5x2 Numbered Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {ASSESSMENT_ITEMS.map((q, qIndex) => {
              const isCurrent = qIndex === idx;
              const isAnswered = Boolean(answersById[q.id]);
              const isQFlagged = Boolean(flaggedIds[q.id]);

              let bg = '#ffffff';
              let color = '#1b1238';
              let border = '1.5px solid #dfd7f7';

              if (isCurrent) {
                bg = '#6a3cf0';
                color = '#ffffff';
                border = '2px solid #6a3cf0';
              } else if (isQFlagged) {
                bg = '#f59e0b';
                color = '#ffffff';
                border = '1.5px solid #d97706';
              } else if (isAnswered) {
                bg = '#0f766e';
                color = '#ffffff';
                border = '1.5px solid #0f766e';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    stopAudio();
                    setIdx(qIndex);
                  }}
                  style={{
                    height: 38,
                    borderRadius: 10,
                    background: bg,
                    color,
                    border,
                    fontWeight: 800,
                    fontSize: 14.5,
                    cursor: 'pointer',
                  }}
                >
                  {qIndex + 1}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 12.5, fontWeight: 700, color: 'var(--color-muted)', paddingTop: 6, borderTop: '1px solid var(--color-line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#6a3cf0' }} /> Current
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#0f766e' }} /> Answered
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#f59e0b' }} /> Flagged
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#ffffff', border: '1.5px solid #cbd5e1' }} /> Blank
            </div>
          </div>

          {/* Counters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13.5, fontWeight: 700, color: 'var(--color-muted)', paddingTop: 6, borderTop: '1px solid var(--color-line)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Answered</span>
              <strong style={{ color: '#1b1238' }}>{answeredCount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Remaining</span>
              <strong style={{ color: '#1b1238' }}>{remainingCount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Flagged</span>
              <strong style={{ color: '#1b1238' }}>{flaggedCount}</strong>
            </div>
          </div>

          <button
            type="button"
            className="btn-main"
            disabled={!allAnswered}
            onClick={handleSubmit}
            style={{ width: '100%', justifyContent: 'center', opacity: allAnswered ? 1 : 0.6 }}
          >
            <Check size={17} />
            <span>Submit Exam</span>
          </button>

          {!allAnswered && (
            <div style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--color-muted)', fontWeight: 600 }}>
              Answer all {ASSESSMENT_ITEMS.length} questions to submit.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
