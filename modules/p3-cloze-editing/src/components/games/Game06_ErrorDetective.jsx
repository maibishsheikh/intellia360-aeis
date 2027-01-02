import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 6: Error Detective Mission (6 Sentosa Word-Spotter + Correction Rounds).
 */
export default function Game06_ErrorDetective({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [spottedIdx, setSpottedIdx] = useState(null);
  const [pickedFix, setPickedFix] = useState('');
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Suspect ${roundIdx + 1} of ${rounds.length}. Tap the one word breaking the grammar rule in this sentence.`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: cur.tokens.join(' '),
          style: 'question',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `g6-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleTapWord = (idx) => {
    if (!cur || solved) return;
    if (idx === cur.errorIdx) {
      setSpottedIdx(idx);
      setFeedback({ status: 'success', message: `Good eye! "${cur.tokens[idx]}" has an error. Pick the right patch below!` });
      speakSequence(
        [
          {
            text: `Good eye! ${cur.tokens[idx]} has an error. Pick the exact repair word below.`,
            style: 'instruction',
            pauseAfter: 420,
          },
          ...cur.fixes.map((fix, fIdx) => ({
            text: `Option ${String.fromCharCode(65 + fIdx)}: ${fix.text}`,
            style: 'statement',
            pauseAfter: fIdx === cur.fixes.length - 1 ? 0 : 360,
          })),
        ],
        { muted, dedupeKey: `g6-step2-${cur.id}` }
      );
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: `"${cur.tokens[idx]}" is already fine! Tap the one broken word.`, hint: cur.hint });
      speakRightWrong(false, muted, `${cur.tokens[idx]} is already fine. Tap the one broken word.`);
    }
  };

  const handlePickFix = (fixId) => {
    if (!cur || solved || spottedIdx !== cur.errorIdx) return;
    setPickedFix(fixId);
    if (checkOptionAnswer(fixId, cur.correctFixId)) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Case repaired! ${cur.explanation}` });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Not quite that patch yet — check the clue and try another fix.', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const resetRound = () => {
    setSpottedIdx(null);
    setPickedFix('');
    setSolved(false);
    setShowHint(false);
    setFeedback(null);
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      resetRound();
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setRoundIdx(0);
    resetRound();
  };

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#e0f2fe', color: '#0369a1' }}>
            ✏️ {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Suspect {roundIdx + 1} of {rounds.length}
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
          <div style={{ padding: 20, borderRadius: 20, background: '#fdf9ef', border: '2px solid #eedcb8' }}>
            <div className="small-label" style={{ color: '#0369a1', marginBottom: 10 }}>
              Step 1: Tap the ONE word breaking the grammar rule
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
              {cur.tokens.map((tok, i) => {
                const isTarget = spottedIdx === i && i === cur.errorIdx;
                return (
                  <button
                    key={`${tok}-${i}`}
                    type="button"
                    className={`p3-token-word ${isTarget ? (solved ? 'is-fixed' : 'is-picked') : ''}`}
                    onClick={() => handleTapWord(i)}
                  >
                    {solved && isTarget
                      ? cur.fixes.find((f) => f.id === cur.correctFixId)?.text
                      : tok}
                  </button>
                );
              })}
            </div>
          </div>

          {spottedIdx === cur.errorIdx && (
            <div>
              <div className="small-label" style={{ color: '#0f766e', marginBottom: 8 }}>
                Step 2: Pick the exact repair word for &ldquo;{cur.tokens[cur.errorIdx]}&rdquo;:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', gap: 10 }}>
                {cur.fixes.map((fix) => (
                  <button
                    key={fix.id}
                    type="button"
                    className={`btn-option ${pickedFix === fix.id ? 'is-selected' : ''} ${solved && fix.id === cur.correctFixId ? 'is-correct' : ''}`}
                    onClick={() => handlePickFix(fix.id)}
                  >
                    <span>{fix.text}</span>
                    <span>{solved && fix.id === cur.correctFixId ? '✓' : '○'}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Detective Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Case (${roundIdx + 2}/${rounds.length})` : 'Claim Detective Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
