import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

const STAMP_TOOLS = [
  { id: 'Capital', label: 'Aa Capital' },
  { id: '.', label: '. Full Stop' },
  { id: ',', label: ', Comma' },
  { id: '?', label: '? Question' },
  { id: '!', label: '! Exclaim' },
  { id: '"', label: '" Speech' },
];

/**
 * Simulation 9: Punctuation Rescue Mission (Interactive Park Sign Repair Toolbox across 6 Signs).
 */
export default function Game09_PunctuationRescue({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [fixedMap, setFixedMap] = useState({});
  const [activeSlotIdx, setActiveSlotIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];
  const slots = cur?.slots || [];
  const allFixed = slots.length > 0 && slots.every((s) => Boolean(fixedMap[s.id]));
  const activeSlot = slots[activeSlotIdx] || slots[0];

  useEffect(() => {
    if (!cur) return undefined;
    const signWords = slots.map((s) => `${s.before} ${s.wrong}`).join(' ');
    speakSequence(
      [
        {
          text: `Sign ${roundIdx + 1} of ${rounds.length}: ${cur.signTitle}. Tap a glowing spot, then pick the right punctuation stamp tool below!`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: signWords,
          style: 'question',
          pauseAfter: 450,
        },
        {
          text: 'Your Stamp Tools are: Capital Letter, Full Stop, Comma, Question Mark, Exclamation Mark, and Speech Marks.',
          style: 'instruction',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `g9-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleApplyStamp = (stampId) => {
    if (!cur || !activeSlot || allFixed) return;
    if (stampId === activeSlot.stampType) {
      const updated = { ...fixedMap, [activeSlot.id]: true };
      setFixedMap(updated);
      const nextUnfixed = slots.findIndex((s) => !updated[s.id]);
      if (nextUnfixed !== -1) {
        setActiveSlotIdx(nextUnfixed);
        setFeedback({ status: 'success', message: `Fixed "${activeSlot.fixed}"! Now stamp Slot ${nextUnfixed + 1}.` });
        speakRightWrong(true, muted, `Spot fixed! Now pick the stamp for spot ${nextUnfixed + 1}.`);
      } else {
        setFeedback({ status: 'success', message: `Sign rescued! ${cur.explanation}` });
        speakRightWrong(true, muted, cur.explanation);
      }
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: `Not "${stampId}" here — check the rule for this glowing spot!`, hint: activeSlot.hint });
      speakRightWrong(false, muted, activeSlot.hint);
    }
  };

  const resetSign = () => {
    setFixedMap({});
    setActiveSlotIdx(0);
    setShowHint(false);
    setFeedback(null);
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      resetSign();
    } else {
      onFinish();
    }
  };

  const handleReset = () => {
    stopAudio();
    setRoundIdx(0);
    resetSign();
  };

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#eef1ff', color: '#4338ca' }}>
            ❗ {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Sign {roundIdx + 1} of {rounds.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {!allFixed && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                const next = !showHint;
                setShowHint(next);
                if (next && activeSlot?.hint) speakHint(activeSlot.hint, muted);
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

      <ProgressBar value={((roundIdx + (allFixed ? 1 : 0)) / rounds.length) * 100} color={subtopic.color} />

      {cur && (
        <>
          {/* Park Signboard Preview with Interactive Repair Spots */}
          <div
            style={{
              padding: '20px 22px',
              borderRadius: 20,
              background: allFixed ? 'linear-gradient(155deg, #ecfdf5 0%, #d1fae5 100%)' : 'linear-gradient(155deg, #fffbeb 0%, #fde68a 100%)',
              border: allFixed ? '2.5px solid #1b7f3b' : '2.5px dashed #d97706',
            }}
          >
            <div className="small-label" style={{ color: allFixed ? '#14532d' : '#92400e', marginBottom: 10 }}>
              {cur.signTitle} · Tap a glowing spot, then pick a Stamp Tool below
            </div>

            <div style={{ fontSize: 20, lineHeight: 1.85, fontWeight: 800, color: '#1b1238' }}>
              {slots.map((slot, idx) => {
                const isFixed = Boolean(fixedMap[slot.id]);
                const isActive = idx === activeSlotIdx && !allFixed;
                return (
                  <React.Fragment key={slot.id}>
                    <span>{slot.before}</span>
                    <button
                      type="button"
                      onClick={() => !isFixed && setActiveSlotIdx(idx)}
                      style={{
                        padding: '2px 11px',
                        margin: '0 3px',
                        borderRadius: 9,
                        border: isFixed ? '2px solid #1b7f3b' : isActive ? '2.5px solid #4338ca' : '2px dashed #b45309',
                        background: isFixed ? '#ffffff' : isActive ? '#e0e7ff' : '#fff7ed',
                        color: isFixed ? '#14532d' : isActive ? '#312e81' : '#92400e',
                        fontWeight: 900,
                        fontSize: 18,
                        cursor: isFixed ? 'default' : 'pointer',
                      }}
                    >
                      {isFixed ? slot.fixed : slot.wrong}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {!allFixed && (
            <div>
              <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
                Choose the right Repair Stamp for glowing spot &ldquo;{activeSlot?.wrong}&rdquo;:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {STAMP_TOOLS.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleApplyStamp(tool.id)}
                    className="p3-tile-chip"
                    style={{
                      padding: '10px 16px',
                      fontSize: 15.5,
                      borderColor: '#4338ca',
                      background: '#eef1ff',
                      color: '#312e81',
                    }}
                  >
                    🛠️ {tool.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {showHint && activeSlot && !allFixed && <FeedbackBanner status="retry" message="Rescue Hint:" hint={activeSlot.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {allFixed && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Broken Sign (${roundIdx + 2}/${rounds.length})` : 'Claim Rescue Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
