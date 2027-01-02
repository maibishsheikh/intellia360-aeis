import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw, Search } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import ReadAloudButton from '../ReadAloudButton.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 1: Grammar Detective (Singapore MRT Casebook with Drag-and-Drop / Tap Lens Socket).
 */
export default function Game01_GrammarDetective({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState('');
  const [solved, setSolved] = useState(false);
  const [showClue, setShowClue] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Case ${roundIdx + 1} of ${rounds.length}. Drag or tap a Detective Lens Word to complete the sentence.`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: `${cur.sentenceBefore} blank ${cur.sentenceAfter}`,
          style: 'question',
          pauseAfter: 550,
        },
        ...cur.options.map((opt, idx) => ({
          text: `Option ${String.fromCharCode(65 + idx)}: ${opt.text}`,
          style: 'statement',
          pauseAfter: idx === cur.options.length - 1 ? 0 : 380,
        })),
      ],
      { muted, dedupeKey: `g1-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleDropOrPick = (optId) => {
    if (!cur || solved) return;
    setSelectedOpt(optId);
    if (checkOptionAnswer(optId, cur.correctOptionId)) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Case cracked! ${cur.explanation}` });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      setShowClue(true);
      setFeedback({ status: 'retry', message: 'Check the highlighted detective clue and try another Lens Card!', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      setSelectedOpt('');
      setSolved(false);
      setShowClue(false);
      setShowHint(false);
      setFeedback(null);
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setRoundIdx(0);
    setSelectedOpt('');
    setSolved(false);
    setShowClue(false);
    setShowHint(false);
    setFeedback(null);
  };

  const pickedWord = cur?.options.find((o) => o.id === selectedOpt)?.text;
  const correctWord = cur?.options.find((o) => o.id === cur.correctOptionId)?.text;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Top Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#f4efff', color: '#6a3cf0' }}>
            🔍 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Case {roundIdx + 1} of {rounds.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {!solved && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                const next = !showHint;
                setShowHint(next);
                if (next && cur?.hint) speakHint(cur.hint, muted);
              }}
              style={{ minHeight: 36, padding: '4px 12px', fontSize: 13.5 }}
            >
              <HelpCircle size={15} /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}
          <button type="button" className="btn-outline" onClick={handleReset} style={{ minHeight: 36, padding: '4px 12px', fontSize: 13.5 }}>
            <RotateCcw size={15} /> Reset
          </button>
        </div>
      </div>

      {/* MRT Case Line Progress */}
      <div className="p3-steps-6">
        {rounds.map((r, i) => {
          const done = i < roundIdx || (i === roundIdx && solved);
          const active = i === roundIdx;
          return (
            <div
              key={r.id}
              style={{
                padding: '6px 4px',
                borderRadius: 10,
                textAlign: 'center',
                fontSize: 12.5,
                fontWeight: 800,
                background: done ? '#e8f9ee' : active ? '#ede7ff' : '#f4f2fa',
                border: `1.5px solid ${done ? '#1b7f3b' : active ? '#6a3cf0' : '#dfd7f7'}`,
                color: done ? '#14532d' : active ? '#6a3cf0' : '#64748b',
              }}
            >
              {done ? `✓ Case ${i + 1}` : `Case ${i + 1}`}
            </div>
          );
        })}
      </div>

      <ProgressBar value={((roundIdx + (solved ? 1 : 0)) / rounds.length) * 100} color={subtopic.color} />

      {/* Detective Caseboard */}
      {cur && (
        <>
          <div style={{ padding: 20, borderRadius: 20, background: '#fdf9ef', border: '2px solid #eedcb8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="small-label" style={{ color: '#6a3cf0' }}>{cur.badge}</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    const next = !showClue;
                    setShowClue(next);
                    if (next && cur?.clueWords) {
                      speakHint(`Look closely at the words: ${cur.clueWords}.`, muted);
                    }
                  }}
                  style={{ minHeight: 34, padding: '4px 10px', fontSize: 13 }}
                >
                  <Search size={14} /> {showClue ? `Clue: ${cur.clueWords}` : 'Scan Clue'}
                </button>
                <ReadAloudButton text={`${cur.sentenceBefore} blank ${cur.sentenceAfter}`} muted={muted} label="Listen" style="question" />
              </div>
            </div>

            {showClue && (
              <div style={{ marginBottom: 10, padding: '6px 12px', borderRadius: 10, background: '#fef08a', color: '#78350f', fontWeight: 800, fontSize: 14 }}>
                🔎 Clue Spotlight: Look closely at &ldquo;{cur.clueWords}&rdquo;
              </div>
            )}

            <p style={{ fontSize: 21, lineHeight: 1.7, margin: 0, fontWeight: 700, color: '#1b1238' }}>
              {cur.sentenceBefore}{' '}
              <span
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const optId = e.dataTransfer.getData('text/plain');
                  if (optId) handleDropOrPick(optId);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minWidth: 108,
                  padding: '3px 14px',
                  margin: '0 4px',
                  borderRadius: 14,
                  border: solved ? '2.5px solid #1b7f3b' : '2.5px dashed #6a3cf0',
                  background: solved ? '#d1fae5' : '#ffffff',
                  color: solved ? '#14532d' : '#6a3cf0',
                  fontWeight: 800,
                }}
              >
                🔍 {solved ? correctWord : pickedWord || 'Drop Lens'}
              </span>{' '}
              {cur.sentenceAfter}
            </p>
          </div>

          {/* Draggable / Tappable Lens Cards */}
          <div>
            <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
              Drag or tap a Detective Lens Word into the slot above:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {cur.options.map((opt) => {
                const isCorrect = solved && opt.id === cur.correctOptionId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    draggable={!solved}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.id)}
                    onClick={() => handleDropOrPick(opt.id)}
                    className="p3-tile-chip"
                    style={{
                      padding: '11px 20px',
                      fontSize: 17,
                      borderColor: isCorrect ? '#1b7f3b' : selectedOpt === opt.id ? '#6a3cf0' : '#d5caf8',
                      background: isCorrect ? '#d1fae5' : '#ffffff',
                      color: isCorrect ? '#14532d' : '#1b1238',
                    }}
                  >
                    🔍 {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Detective Clue Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Case (${roundIdx + 2}/${rounds.length})` : 'Claim Game Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
