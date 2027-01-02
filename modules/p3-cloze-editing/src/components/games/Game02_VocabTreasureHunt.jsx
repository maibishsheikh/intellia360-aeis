import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import ReadAloudButton from '../ReadAloudButton.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 2: Vocabulary Treasure Hunt (6 Zoo Treasure Chests unlocked by dragging/clicking Golden Word Keys).
 */
export default function Game02_VocabTreasureHunt({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState('');
  const [solved, setSolved] = useState(false);
  const [showScrollClue, setShowScrollClue] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Chest ${roundIdx + 1} of ${rounds.length}, ${cur.chestName}. Drag or click the matching Golden Word Key to open the chest.`,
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
      { muted, dedupeKey: `g2-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleTryKey = (optId) => {
    if (!cur || solved) return;
    setSelectedOpt(optId);
    if (checkOptionAnswer(optId, cur.correctOptionId)) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Chest unlocked! You collected ${cur.stickerEmoji}! ${cur.explanation}` });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      setShowScrollClue(true);
      setFeedback({ status: 'retry', message: 'That key did not turn the lock — check the Clue Scroll!', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      setSelectedOpt('');
      setSolved(false);
      setShowScrollClue(false);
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
    setShowScrollClue(false);
    setShowHint(false);
    setFeedback(null);
  };

  const correctWord = cur?.options.find((o) => o.id === cur.correctOptionId)?.text;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#e6faf5', color: '#0f766e' }}>
            💎 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Chest {roundIdx + 1} of {rounds.length}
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

      {/* 6 Zoo Chests Treasure Shelf */}
      <div className="p3-steps-6" style={{ gap: 8 }}>
        {rounds.map((r, i) => {
          const opened = i < roundIdx || (i === roundIdx && solved);
          const active = i === roundIdx;
          return (
            <div
              key={r.id}
              style={{
                padding: '8px 4px',
                borderRadius: 12,
                textAlign: 'center',
                fontSize: 13,
                fontWeight: 800,
                background: opened ? '#fff7d6' : active ? '#ecfdf5' : '#f5f4f8',
                border: `2px solid ${opened ? '#d97706' : active ? '#0f766e' : '#ddd6f3'}`,
                color: opened ? '#78350f' : '#1b1238',
              }}
            >
              {opened ? `${r.stickerEmoji} Open!` : `🔒 Chest ${i + 1}`}
            </div>
          );
        })}
      </div>

      <ProgressBar value={((roundIdx + (solved ? 1 : 0)) / rounds.length) * 100} color={subtopic.color} />

      {cur && (
        <>
          <div style={{ padding: 20, borderRadius: 20, background: 'linear-gradient(155deg, #fffdf5 0%, #fff4d6 100%)', border: '2px solid #f5d79b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
              <span className="small-label" style={{ color: '#b45309' }}>
                {cur.chestName}
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => {
                    const next = !showScrollClue;
                    setShowScrollClue(next);
                    if (next && cur?.clueHighlight) speakHint(cur.clueHighlight, muted);
                  }}
                  style={{ minHeight: 34, padding: '4px 10px', fontSize: 13 }}
                >
                  📜 {showScrollClue ? `Clue: ${cur.clueHighlight}` : 'Inspect Clue Scroll'}
                </button>
                <ReadAloudButton text={`${cur.sentenceBefore} blank ${cur.sentenceAfter}`} muted={muted} label="Listen" style="question" />
              </div>
            </div>

            <p style={{ fontSize: 20, lineHeight: 1.65, margin: '0 0 14px', fontWeight: 700, color: '#1b1238' }}>
              {cur.sentenceBefore}{' '}
              <span
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData('text/plain');
                  if (id) handleTryKey(id);
                }}
                style={{
                  display: 'inline-block',
                  minWidth: 110,
                  padding: '2px 14px',
                  borderRadius: 12,
                  textAlign: 'center',
                  border: solved ? '2px solid #1b7f3b' : '2px dashed #d97706',
                  background: solved ? '#d1fae5' : '#ffffff',
                  color: solved ? '#14532d' : '#b45309',
                  fontWeight: 800,
                }}
              >
                {solved ? `${cur.stickerEmoji} ${correctWord}` : '🗝️ Drop Key'}
              </span>{' '}
              {cur.sentenceAfter}
            </p>
          </div>

          <div>
            <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
              Drag or click the matching Golden Word Key to open the chest:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {cur.options.map((opt) => {
                const ok = solved && opt.id === cur.correctOptionId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    draggable={!solved}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.id)}
                    onClick={() => handleTryKey(opt.id)}
                    className="p3-tile-chip"
                    style={{
                      padding: '11px 18px',
                      fontSize: 16.5,
                      borderColor: ok ? '#1b7f3b' : '#f59e0b',
                      background: ok ? '#d1fae5' : '#fffbeb',
                      color: ok ? '#14532d' : '#78350f',
                    }}
                  >
                    🔑 {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Zoo Trail Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Chest (${roundIdx + 2}/${rounds.length})` : 'Claim Treasure Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
