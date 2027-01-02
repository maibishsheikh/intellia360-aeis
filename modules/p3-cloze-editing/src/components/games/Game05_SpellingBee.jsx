import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import ReadAloudButton from '../ReadAloudButton.jsx';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 5: Spelling Bee Challenge (6 Interactive Missing-Letter Tile Puzzles).
 */
export default function Game05_SpellingBee({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [slots, setSlots] = useState(['', '']);
  const [usedTileIndices, setUsedTileIndices] = useState([]);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];
  const expectedCount = cur?.expectedLetters?.length || 2;
  const filledCount = slots.filter(Boolean).length;

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Word ${roundIdx + 1} of ${rounds.length}. Listen carefully and tap the missing letter tiles to spell the word.`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: cur.spokenPrompt,
          style: 'question',
          pauseAfter: 480,
        },
        {
          text: `Available letters: ${cur.tileBank.join(', ')}.`,
          style: 'statement',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `g5-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleTilePick = (letter, tileIdx) => {
    if (!cur || solved || usedTileIndices.includes(tileIdx)) return;
    const emptyIdx = slots.findIndex((s) => !s);
    if (emptyIdx === -1) return;
    const nextSlots = [...slots];
    nextSlots[emptyIdx] = letter;
    setSlots(nextSlots);
    setUsedTileIndices((prev) => [...prev, tileIdx]);
    setFeedback(null);
  };

  const handleClearSlot = (slotIdx) => {
    if (solved || !slots[slotIdx]) return;
    const letter = slots[slotIdx];
    const nextSlots = [...slots];
    nextSlots[slotIdx] = '';
    setSlots(nextSlots);
    const removeIdx = usedTileIndices.findIndex((ti) => cur.tileBank[ti] === letter);
    if (removeIdx !== -1) {
      setUsedTileIndices((prev) => prev.filter((_, i) => i !== removeIdx));
    }
    setFeedback(null);
  };

  const handleCheckWord = () => {
    if (!cur) return;
    const isOk = cur.expectedLetters.every((ch, idx) => slots[idx] === ch);
    if (isOk) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Bzzz-brilliant! "${cur.targetWord}" — ${cur.explanation}` });
      speakRightWrong(true, muted, `The correct spelling is ${cur.targetWord}. ${cur.explanation}`);
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Check those letter tiles — tap a gold box to swap letters!', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const resetRoundState = () => {
    setSlots(['', '']);
    setUsedTileIndices([]);
    setSolved(false);
    setShowHint(false);
    setFeedback(null);
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      resetRoundState();
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setRoundIdx(0);
    resetRoundState();
  };

  // Track slot index while rendering wordMask
  let runningBlankCounter = -1;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#fff7e6', color: '#b45309' }}>
            🐝 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Word {roundIdx + 1} of {rounds.length}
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

      <ProgressBar value={((roundIdx + (solved ? 1 : 0)) / rounds.length) * 100} color={subtopic.color} />

      {cur && (
        <>
          {/* Sentence Prompt Card */}
          <div style={{ padding: 18, borderRadius: 18, background: '#fffdf4', border: '2px solid #f5d79b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
              <span className="small-label" style={{ color: '#b45309' }}>{cur.badge}</span>
              <ReadAloudButton text={cur.spokenPrompt} muted={muted} label="Hear Spelling Word" style="question" />
            </div>
            <p style={{ margin: 0, fontSize: 19, fontWeight: 700, color: '#1b1238', lineHeight: 1.55 }}>
              {cur.sentenceBefore} <strong style={{ color: '#b45309' }}>{solved ? cur.targetWord : '_____'}</strong> {cur.sentenceAfter}
            </p>
          </div>

          {/* Interactive Letter Tile Word Board */}
          <div style={{ padding: '18px 16px', borderRadius: 18, background: '#f8f5ff', border: '1.5px solid #dfd7f7', textAlign: 'center' }}>
            <div className="small-label" style={{ color: '#6a3cf0', marginBottom: 12 }}>
              Tap letter tiles below to snap into the glowing gaps (tap a placed letter to remove):
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
              {cur.wordMask.map((ch, idx) => {
                if (ch !== null) {
                  return (
                    <span
                      key={idx}
                      className="p3-letter-tile"
                      style={{
                        background: '#ffffff',
                        border: '2px solid #d5caf8',
                        color: '#2a0f63',
                      }}
                    >
                      {ch}
                    </span>
                  );
                }

                runningBlankCounter += 1;
                const sIdx = runningBlankCounter;
                const val = slots[sIdx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleClearSlot(sIdx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const raw = e.dataTransfer.getData('text/plain');
                      if (!raw) return;
                      const [letter, tIdxStr] = raw.split(':');
                      const tIdx = Number(tIdxStr);
                      if (!solved && !usedTileIndices.includes(tIdx)) {
                        const next = [...slots];
                        if (!next[sIdx]) {
                          next[sIdx] = letter;
                          setSlots(next);
                          setUsedTileIndices((prev) => [...prev, tIdx]);
                          setFeedback(null);
                        }
                      }
                    }}
                    className="p3-letter-tile"
                    style={{
                      border: solved ? '2.5px solid #1b7f3b' : '2.5px dashed #d97706',
                      background: solved ? '#d1fae5' : val ? '#fef08a' : '#ffffff',
                      color: solved ? '#14532d' : '#78350f',
                      cursor: val && !solved ? 'pointer' : 'default',
                    }}
                  >
                    {val || '_'}
                  </button>
                );
              })}
            </div>

            {/* Letter Bank */}
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
              {cur.tileBank.map((letter, tIdx) => {
                const used = usedTileIndices.includes(tIdx);
                return (
                  <button
                    key={`${letter}-${tIdx}`}
                    type="button"
                    draggable={!solved && !used}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', `${letter}:${tIdx}`)}
                    disabled={used || solved}
                    onClick={() => handleTilePick(letter, tIdx)}
                    className={`p3-tile-chip ${used ? 'is-used' : ''}`}
                    style={{
                      minWidth: 50,
                      height: 48,
                      justifyContent: 'center',
                      fontSize: 20,
                      fontWeight: 800,
                      borderColor: '#f59e0b',
                      background: '#fffbeb',
                      color: '#78350f',
                    }}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </div>

          {!solved && (
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-main"
                disabled={filledCount < expectedCount}
                onClick={handleCheckWord}
              >
                Check Spelling 🐝
              </button>
              {filledCount > 0 && (
                <button type="button" className="btn-outline" onClick={resetRoundState}>
                  Clear Letters
                </button>
              )}
            </div>
          )}
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Spelling Bee Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Bee Word (${roundIdx + 2}/${rounds.length})` : 'Claim Spelling Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
