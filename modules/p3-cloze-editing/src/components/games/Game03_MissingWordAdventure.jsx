import React, { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import ReadAloudButton from '../ReadAloudButton.jsx';
import { speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 3: Missing Word Adventure (2 Chapters x 3 Interactive Story Blanks = 6 Blanks).
 */
export default function Game03_MissingWordAdventure({ game, subtopic, muted, onFinish, onMistake }) {
  const chapters = game.chapters || [];
  const [chIdx, setChIdx] = useState(0);
  const [activeBlankIdx, setActiveBlankIdx] = useState(0);
  const [picks, setPicks] = useState(['', '', '']);
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = chapters[chIdx];
  const filledCount = picks.filter(Boolean).length;

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Chapter ${chIdx + 1} of ${chapters.length}: ${cur.chapterTitle}. Read the story and drag or tap Word Stones into the 3 glowing blanks.`,
          style: 'instruction',
          pauseAfter: 450,
        },
        {
          text: cur.segments.join(' blank '),
          style: 'statement',
          pauseAfter: 500,
        },
        {
          text: `Your Word Stones are: ${cur.wordBank.join(', ')}.`,
          style: 'instruction',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `g3-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleSelectOrDropWord = (word, targetIdx = activeBlankIdx) => {
    if (!cur || solved) return;
    const next = [...picks];
    // Prevent duplicate word placement in another slot
    const existingAt = next.indexOf(word);
    if (existingAt !== -1) next[existingAt] = '';
    next[targetIdx] = word;
    setPicks(next);
    setFeedback(null);
    const nextEmpty = next.findIndex((v) => !v);
    if (nextEmpty !== -1) setActiveBlankIdx(nextEmpty);
  };

  const handleCheckChapter = () => {
    if (!cur) return;
    const allOk = cur.blanks.every((b, idx) => picks[idx] === b.correctWord);
    if (allOk) {
      setSolved(true);
      setFeedback({ status: 'success', message: cur.explanation });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      const firstWrong = cur.blanks.findIndex((b, idx) => picks[idx] !== b.correctWord);
      if (firstWrong !== -1) setActiveBlankIdx(firstWrong);
      const hintMsg = cur.blanks[Math.max(0, firstWrong)]?.hint;
      setFeedback({
        status: 'retry',
        message: `Blank ${firstWrong + 1} needs a better story fit — try another Word Stone!`,
        hint: hintMsg,
      });
      speakRightWrong(false, muted, hintMsg || '');
    }
  };

  const handleNextChapter = () => {
    stopAudio();
    if (chIdx < chapters.length - 1) {
      setChIdx((i) => i + 1);
      setActiveBlankIdx(0);
      setPicks(['', '', '']);
      setSolved(false);
      setFeedback(null);
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setChIdx(0);
    setActiveBlankIdx(0);
    setPicks(['', '', '']);
    setSolved(false);
    setFeedback(null);
  };

  const overallPct = ((chIdx * 3 + (solved ? 3 : filledCount)) / (chapters.length * 3)) * 100;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#edf4ff', color: '#1f5fbf' }}>
            📖 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Chapter {chIdx + 1} of {chapters.length} ({filledCount}/3 Blanks)
          </span>
        </div>

        <button type="button" className="btn-outline" onClick={handleReset} style={{ minHeight: 36, padding: '4px 12px', fontSize: 13.5 }}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>

      {/* Lantern Glow Bar */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map((b) => (
          <div
            key={b}
            style={{
              flex: 1,
              padding: '6px 10px',
              borderRadius: 10,
              textAlign: 'center',
              fontSize: 12.5,
              fontWeight: 800,
              background: solved ? '#d1fae5' : picks[b] ? '#ede7ff' : '#f4f2fa',
              border: `1.5px solid ${solved ? '#1b7f3b' : picks[b] ? '#6a3cf0' : '#dfd7f7'}`,
              color: solved ? '#14532d' : '#1b1238',
            }}
          >
            🏮 Blank {b + 1} {picks[b] ? `· ${picks[b]}` : ''}
          </div>
        ))}
      </div>

      <ProgressBar value={overallPct} color={subtopic.color} />

      {cur && (
        <>
          <div style={{ padding: 20, borderRadius: 20, background: '#fdf9ef', border: '2px solid #eedcb8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
              <span className="small-label" style={{ color: '#1f5fbf' }}>{cur.chapterTitle}</span>
              <ReadAloudButton text={cur.segments.join(' blank ')} muted={muted} label="Listen" style="passage" />
            </div>

            <p style={{ fontSize: 19, lineHeight: 1.9, margin: 0, color: '#1b1238' }}>
              {cur.segments.map((seg, idx) => (
                <React.Fragment key={idx}>
                  <span>{seg}</span>
                  {idx < cur.blanks.length && (
                    <button
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const word = e.dataTransfer.getData('text/plain');
                        if (word) handleSelectOrDropWord(word, idx);
                      }}
                      onClick={() => !solved && setActiveBlankIdx(idx)}
                      style={{
                        padding: '2px 13px',
                        margin: '0 4px',
                        borderRadius: 10,
                        border: activeBlankIdx === idx ? '2.5px solid #1f5fbf' : '2px dashed #93c5fd',
                        background: picks[idx] ? (solved ? '#d1fae5' : '#e0f2fe') : '#ffffff',
                        fontWeight: 800,
                        fontSize: 17,
                        color: solved ? '#14532d' : '#1e3a8a',
                        cursor: 'pointer',
                      }}
                    >
                      {picks[idx] || `[Blank ${idx + 1}]`}
                    </button>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div>
            <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
              Drag or tap a Word Stone to fill Blank {activeBlankIdx + 1}:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {cur.wordBank.map((word) => {
                const used = picks.includes(word);
                return (
                  <button
                    key={word}
                    type="button"
                    draggable={!solved && !used}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', word)}
                    className={`p3-tile-chip ${used ? 'is-used' : ''}`}
                    onClick={() => handleSelectOrDropWord(word, activeBlankIdx)}
                  >
                    ✨ {word}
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
                disabled={filledCount < cur.blanks.length}
                onClick={handleCheckChapter}
              >
                Light Up Chapter {chIdx + 1}
              </button>
            </div>
          )}
        </>
      )}

      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNextChapter}>
            <span>{chIdx < chapters.length - 1 ? 'Next Adventure Chapter →' : 'Claim Adventure Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
