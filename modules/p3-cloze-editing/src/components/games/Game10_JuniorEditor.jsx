import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { RIGHT_VOICE_PHRASE, speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 10: Junior Editor – Final Proofreading Mission (2 Newspaper Editions x 3 Editable Lines = 6 Repairs).
 */
export default function Game10_JuniorEditor({ game, subtopic, muted, onFinish, onMistake }) {
  const editions = game.editions || [];
  const [edIdx, setEdIdx] = useState(0);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [repairedLines, setRepairedLines] = useState({});
  const [pickedOpt, setPickedOpt] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const curEd = editions[edIdx];
  const lines = curEd?.lines || [];
  const activeLine = lines[activeLineIdx];
  const edRepairedCount = lines.filter((l) => Boolean(repairedLines[l.id])).length;
  const edComplete = lines.length > 0 && edRepairedCount === lines.length;
  const skipAutoLineRef = useRef(false);

  useEffect(() => {
    if (!curEd || !activeLine) return undefined;
    if (skipAutoLineRef.current) {
      skipAutoLineRef.current = false;
      return undefined;
    }
    const isFreshEdition = activeLineIdx === 0 && edRepairedCount === 0;
    const seq = [
      ...(isFreshEdition
        ? [
            {
              text: `Edition ${edIdx + 1} of ${editions.length}: ${curEd.storyTitle}. Let's proofread each line!`,
              style: 'statement',
              pauseAfter: 420,
            },
          ]
        : []),
      {
        text: `Line ${activeLineIdx + 1}, ${activeLine.skillType}: ${activeLine.wrongLine}. Pick the fix for ${activeLine.errorWord}.`,
        style: 'question',
        pauseAfter: 500,
      },
      ...activeLine.options.map((opt, idx) => ({
        text: `Option ${String.fromCharCode(65 + idx)}: ${opt.text}`,
        style: 'statement',
        pauseAfter: idx === activeLine.options.length - 1 ? 0 : 360,
      })),
    ];
    speakSequence(seq, { muted, dedupeKey: `g10-${curEd.id}-${activeLine.id}` });
    return undefined;
  }, [curEd?.id, activeLine?.id, muted]);

  useEffect(() => () => stopAudio(), []);

  const handlePickFix = (optId) => {
    if (!activeLine || repairedLines[activeLine.id]) return;
    setPickedOpt(optId);
    if (checkOptionAnswer(optId, activeLine.correctOptionId)) {
      const updated = { ...repairedLines, [activeLine.id]: activeLine.correctedLine };
      setRepairedLines(updated);
      setFeedback({ status: 'success', message: `Line cleared for print! ${activeLine.explanation}` });

      const nextOpen = lines.findIndex((l) => !updated[l.id]);
      if (nextOpen !== -1) {
        const nextLn = lines[nextOpen];
        skipAutoLineRef.current = true;
        speakSequence(
          [
            { text: RIGHT_VOICE_PHRASE, style: 'celebration', pauseAfter: 350 },
            { text: activeLine.explanation, style: 'instruction', pauseAfter: 520 },
            {
              text: `Now look at Line ${nextOpen + 1}, ${nextLn.skillType}: ${nextLn.wrongLine}. Pick the fix for ${nextLn.errorWord}.`,
              style: 'question',
              pauseAfter: 480,
            },
            ...nextLn.options.map((opt, idx) => ({
              text: `Option ${String.fromCharCode(65 + idx)}: ${opt.text}`,
              style: 'statement',
              pauseAfter: idx === nextLn.options.length - 1 ? 0 : 360,
            })),
          ],
          { muted, dedupeKey: `g10-adv-${nextLn.id}` }
        );
        setTimeout(() => {
          setActiveLineIdx(nextOpen);
          setPickedOpt('');
        }, 380);
      } else {
        speakRightWrong(true, muted, activeLine.explanation);
      }
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Check the highlighted error word carefully and pick another fix.', hint: activeLine.hint });
      speakRightWrong(false, muted, activeLine.hint);
    }
  };

  const handleNextEdition = () => {
    stopAudio();
    if (edIdx < editions.length - 1) {
      setEdIdx((i) => i + 1);
      setActiveLineIdx(0);
      setPickedOpt('');
      setShowHint(false);
      setFeedback(null);
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setEdIdx(0);
    setActiveLineIdx(0);
    setRepairedLines({});
    setPickedOpt('');
    setShowHint(false);
    setFeedback(null);
  };

  const totalCleared = Object.keys(repairedLines).length;
  const totalGoal = editions.reduce((acc, ed) => acc + (ed.lines?.length || 0), 0);

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#f4efff', color: '#6a3cf0' }}>
            📰 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Edition {edIdx + 1} of {editions.length} ({totalCleared}/{totalGoal} Lines Cleared)
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {!edComplete && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                const next = !showHint;
                setShowHint(next);
                if (next && activeLine?.hint) speakHint(activeLine.hint, muted);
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

      <ProgressBar value={(totalCleared / Math.max(1, totalGoal)) * 100} color={subtopic.color} />

      {curEd && (
        <>
          {/* Newspaper Proofing Column */}
          <div style={{ padding: 18, borderRadius: 18, background: '#fdf9ef', border: '2px solid #eedcb8' }}>
            <div className="small-label" style={{ color: '#6a3cf0', marginBottom: 10 }}>
              🗞️ Singapore River Junior Gazette — {curEd.storyTitle}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lines.map((ln, idx) => {
                const fixed = Boolean(repairedLines[ln.id]);
                const active = idx === activeLineIdx;
                return (
                  <button
                    key={ln.id}
                    type="button"
                    onClick={() => {
                      setActiveLineIdx(idx);
                      setPickedOpt('');
                      setShowHint(false);
                      setFeedback(null);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '11px 14px',
                      borderRadius: 12,
                      border: fixed ? '2px solid #1b7f3b' : active ? '2px solid #6a3cf0' : '1.5px solid #e2dbf5',
                      background: fixed ? '#e8f9ee' : active ? '#f5f1ff' : '#ffffff',
                      cursor: 'pointer',
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#1b1238',
                    }}
                  >
                    <span className="small-label" style={{ color: fixed ? '#1b7f3b' : '#6a3cf0', marginRight: 8 }}>
                      Line {idx + 1} ({ln.skillType}):
                    </span>
                    {repairedLines[ln.id] || ln.wrongLine}
                  </button>
                );
              })}
            </div>
          </div>

          {activeLine && !repairedLines[activeLine.id] && (
            <div>
              <div className="small-label" style={{ color: '#b45309', marginBottom: 8 }}>
                Chief Editor Fix — repair &ldquo;{activeLine.errorWord}&rdquo; in Line {activeLineIdx + 1}:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', gap: 10 }}>
                {activeLine.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`btn-option ${pickedOpt === opt.id ? 'is-selected' : ''}`}
                    onClick={() => handlePickFix(opt.id)}
                  >
                    <span>{opt.text}</span>
                    <span>○</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {showHint && activeLine && !edComplete && <FeedbackBanner status="retry" message="Editor Hint:" hint={activeLine.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {edComplete && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNextEdition}>
            <span>{edIdx < editions.length - 1 ? 'Publish Edition 1 & Edit Edition 2 →' : 'Publish Final Gazette & Claim Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
