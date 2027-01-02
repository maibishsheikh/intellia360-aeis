import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import { SUBTOPICS } from '../data/subtopics.js';
import { PRACTICE_QUESTIONS } from '../data/practiceBank.js';
import { checkOptionAnswer } from '../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../utils/audio.js';
import { shuffleItems } from '../utils/shuffle.js';
import ContextCard from '../components/ContextCard.jsx';
import FeedbackBanner from '../components/FeedbackBanner.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import ReadingMascot from '../components/ReadingMascot.jsx';

export default function StageF_Practice({
  practiceSolved = {},
  muted,
  onMarkSolved,
  onGoMockExam,
}) {
  const [selectedSubId, setSelectedSubId] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState('');
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const packQuestions = useMemo(
    () => (selectedSubId ? PRACTICE_QUESTIONS.filter((q) => q.subtopicId === selectedSubId) : []),
    [selectedSubId]
  );

  const currentQ = packQuestions[qIdx] || null;
  const activeTopic = SUBTOPICS.find((t) => t.id === selectedSubId) || null;

  const shuffledOpts = useMemo(
    () => (currentQ ? shuffleItems(currentQ.options) : []),
    [currentQ?.id]
  );

  useEffect(() => {
    stopAudio();
    setQIdx(0);
    setPickedOpt('');
    setStatus(null);
    setShowHint(false);
  }, [selectedSubId]);

  useEffect(() => {
    if (!selectedSubId || !activeTopic || !currentQ) {
      speakSequence(
        [
          {
            text: 'Exam Practise Challenge Passport! Pick any of the 10 skill packs below to practise 10 Singapore AEIS questions and earn stars.',
            style: 'instruction',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: 'practice-passport' }
      );
      return () => stopAudio();
    }

    const seq = [
      {
        text: `Pack ${activeTopic.num}, Question ${qIdx + 1} of ${packQuestions.length}.`,
        style: 'statement',
        pauseAfter: 400,
      },
      {
        text: currentQ.contextText,
        style: 'statement',
        pauseAfter: 500,
      },
      {
        text: currentQ.question,
        style: 'question',
        pauseAfter: 550,
      },
      ...shuffledOpts.map((opt, idx) => ({
        text: `Option ${String.fromCharCode(65 + idx)}: ${opt.text}`,
        style: 'statement',
        pauseAfter: idx === shuffledOpts.length - 1 ? 0 : 400,
      })),
    ];
    speakSequence(seq, { muted, dedupeKey: `prac-${currentQ.id}` });
    return () => stopAudio();
  }, [selectedSubId, currentQ?.id, muted]);

  const totalSolved = Object.keys(practiceSolved).length;
  const stampedCount = SUBTOPICS.filter((topic) => {
    const items = PRACTICE_QUESTIONS.filter((q) => q.subtopicId === topic.id);
    return items.length > 0 && items.every((q) => Boolean(practiceSolved[q.id]));
  }).length;

  const handleSelectOption = (optId) => {
    if (!currentQ || status === 'success') return;
    setPickedOpt(optId);
    const isOk = checkOptionAnswer(optId, currentQ.correctOptionId);
    if (isOk) {
      setStatus('success');
      onMarkSolved(currentQ.id);
      speakRightWrong(true, muted, currentQ.explanation);
    } else {
      setStatus('retry');
      speakRightWrong(false, muted, currentQ.hint);
    }
  };

  /* ---------------- VIEW 1: P2-STYLE CHALLENGE PASSPORT & 10-STAR BOARD ---------------- */
  if (!selectedSubId || !activeTopic || !currentQ) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {/* Glossy Passport Score Banner */}
        <div
          className="learn-card"
          style={{
            padding: '18px 22px',
            background: 'linear-gradient(135deg, #2a0f63 0%, #6a3cf0 60%, #0f766e 100%)',
            color: '#ffffff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ background: 'rgba(255,255,255,0.16)', borderRadius: 18, padding: 6 }}>
              <ReadingMascot mood="happy" size={62} />
            </div>
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: 12.5,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: '#fde68a',
                  letterSpacing: '0.06em',
                }}
              >
                <Sparkles size={14} /> Module F Challenge Passport
              </div>
              <h2 className="lesson-heading" style={{ color: '#ffffff', fontSize: 25, margin: '2px 0' }}>
                Pick a Challenge (10 Qs Each)
              </h2>
              <div style={{ fontSize: 14.5, fontWeight: 700, opacity: 0.92 }}>
                ⭐ {totalSolved} / {PRACTICE_QUESTIONS.length} Stars Earned · 🏅 {stampedCount} / {SUBTOPICS.length} Packs Stamped
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn-main"
            onClick={onGoMockExam}
            style={{ background: '#ffc83d', color: '#1b1238', boxShadow: '0 8px 20px -6px rgba(0,0,0,0.35)' }}
          >
            <span>Final Mock Exam</span>
            <ArrowRight size={17} />
          </button>
        </div>

        {/* 10 Glossy Illustrated Passport Tiles */}
        <div className="grid-3" style={{ gap: 16 }}>
          {SUBTOPICS.map((topic) => {
            const items = PRACTICE_QUESTIONS.filter((q) => q.subtopicId === topic.id);
            const solvedCount = items.filter((q) => Boolean(practiceSolved[q.id])).length;
            const isComplete = solvedCount >= items.length && items.length > 0;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedSubId(topic.id)}
                className="learn-card learn-card--interactive"
                style={{
                  textAlign: 'left',
                  padding: 3,
                  borderRadius: 22,
                  border: 'none',
                  background: isComplete
                    ? 'linear-gradient(135deg, #1b7f3b, #34d399)'
                    : `linear-gradient(135deg, ${topic.color}55, #ffc83d55)`,
                  cursor: 'pointer',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 19,
                    background: 'linear-gradient(160deg, #ffffff 0%, #faf8ff 100%)',
                    padding: '15px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 12,
                    boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.95)',
                  }}
                >
                  {/* Top Row: Glossy Circular Artwork + Pack Badge & Short Title */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 62,
                        height: 62,
                        borderRadius: '50%',
                        padding: 3,
                        background: `linear-gradient(145deg, ${topic.color}, #ffc83d)`,
                        flexShrink: 0,
                        boxShadow: `0 6px 14px -4px ${topic.color}55`,
                      }}
                    >
                      <img
                        src={topic.imagePath}
                        alt={topic.shortTitle}
                        loading="eager"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 3 }}>
                        <span
                          style={{
                            fontSize: 11.5,
                            fontWeight: 800,
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: `${topic.color}18`,
                            color: topic.color,
                          }}
                        >
                          Pack {topic.num}
                        </span>
                        {isComplete && (
                          <span style={{ fontSize: 12, fontWeight: 800, color: '#1b7f3b', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                            <CheckCircle2 size={13} /> Done
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontSize: 17.5, fontWeight: 800, color: '#1b1238', lineHeight: 1.25, margin: 0 }}>
                        {topic.icon} {topic.shortTitle}
                      </h3>
                    </div>
                  </div>

                  {/* 10-Dot Segmented Progress Meter */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {Array.from({ length: 10 }).map((_, dotIdx) => {
                      const filled = dotIdx < solvedCount;
                      return (
                        <span
                          key={dotIdx}
                          style={{
                            flex: 1,
                            height: 8,
                            borderRadius: 99,
                            background: filled ? topic.color : '#e6e0f8',
                            transition: 'background 200ms ease',
                          }}
                        />
                      );
                    })}
                  </div>

                  {/* Footer Star Counter & Play Action Pill */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--color-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Star size={14} fill={solvedCount > 0 ? '#ffc83d' : 'none'} color={solvedCount > 0 ? '#d97706' : '#94a3b8'} />
                      {solvedCount} / {items.length}
                    </span>
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: topic.color,
                        color: '#ffffff',
                        fontSize: 13.5,
                        fontWeight: 800,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <Play size={12} fill="currentColor" />
                      {isComplete ? 'Replay 10 Qs' : 'Play 10 Qs'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---------------- VIEW 2: INSIDE A 10-QUESTION SKILL PACK ---------------- */
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={() => setSelectedSubId(null)} style={{ minHeight: 38, padding: '5px 12px', fontSize: 14 }}>
            <ArrowLeft size={15} /> All Challenge Packs
          </button>
          <span style={{ fontWeight: 800, fontSize: 17.5, color: '#2a0f63' }}>
            {activeTopic.num}. {activeTopic.title}
          </span>
        </div>

        <span className="small-label" style={{ color: '#6a3cf0' }}>
          Question {qIdx + 1} of {packQuestions.length} · Level: {currentQ.level}
        </span>
      </div>

      <div className="reading-workspace">
        <ContextCard
          badge={`PACK ${activeTopic.num}`}
          title={currentQ.contextTitle}
          placeName={activeTopic.placeName}
          text={currentQ.contextText}
          muted={muted}
        />

        <div className="learn-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {packQuestions.map((q, i) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  stopAudio();
                  setQIdx(i);
                  setPickedOpt('');
                  setStatus(null);
                  setShowHint(false);
                }}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  border: i === qIdx ? '2px solid #6a3cf0' : '1px solid #d7cdf6',
                  background: practiceSolved[q.id] ? '#1b7f3b' : i === qIdx ? '#f4efff' : '#ffffff',
                  color: practiceSolved[q.id] ? '#ffffff' : '#2a0f63',
                  fontWeight: 800,
                  fontSize: 12.5,
                  cursor: 'pointer',
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
            <h2 className="lesson-heading" style={{ fontSize: 21, margin: 0 }}>{currentQ.question}</h2>
            <ReadAloudButton text={currentQ.question} muted={muted} label="Listen" style="question" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
            {shuffledOpts.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`btn-option ${pickedOpt === opt.id ? 'is-selected' : ''} ${status === 'success' && opt.id === currentQ.correctOptionId ? 'is-correct' : ''}`}
                onClick={() => handleSelectOption(opt.id)}
              >
                <span>{opt.text}</span>
                <span>{status === 'success' && opt.id === currentQ.correctOptionId ? '✓' : pickedOpt === opt.id ? '●' : '○'}</span>
              </button>
            ))}
          </div>

          {!status && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                const nextOpen = !showHint;
                setShowHint(nextOpen);
                if (nextOpen && currentQ.hint) {
                  speakHint(currentQ.hint, muted);
                }
              }}
              style={{ minHeight: 38, fontSize: 14 }}
            >
              <HelpCircle size={15} /> {showHint ? 'Hide Clue Hint' : 'Hint'}
            </button>
          )}

          {showHint && !status && (
            <FeedbackBanner status="retry" message="Pip's Clue Hint:" hint={currentQ.hint} />
          )}

          {status === 'retry' && (
            <FeedbackBanner status="retry" message="Almost! Check the grammar, word clue, or punctuation rule." hint={currentQ.hint} />
          )}

          {status === 'success' && (
            <FeedbackBanner status="success" message={`Brilliant! ${currentQ.explanation}`} />
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, borderTop: '1px solid var(--color-line)', paddingTop: 14 }}>
            <button
              type="button"
              className="btn-outline"
              disabled={qIdx === 0}
              onClick={() => {
                stopAudio();
                setQIdx((i) => Math.max(0, i - 1));
                setPickedOpt('');
                setStatus(null);
                setShowHint(false);
              }}
            >
              Previous
            </button>

            {qIdx < packQuestions.length - 1 ? (
              <button
                type="button"
                className="btn-main"
                onClick={() => {
                  stopAudio();
                  setQIdx((i) => i + 1);
                  setPickedOpt('');
                  setStatus(null);
                  setShowHint(false);
                }}
              >
                <span>Next Question ({qIdx + 2}/{packQuestions.length})</span>
                <ArrowRight size={17} />
              </button>
            ) : (
              <button type="button" className="btn-main" onClick={onGoMockExam}>
                <span>Ready for Final Mock Exam</span>
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
