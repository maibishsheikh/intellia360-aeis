import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ReadAloudButton from '../ReadAloudButton.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 4: Grammar Bridge Builder (Animated SVG Marina Bay Bridge + Aiden Crossing 6 Planks).
 */
export default function Game04_BridgeBuilder({ game, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState('');
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];
  const lockedCount = roundIdx + (solved ? 1 : 0);

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Plank ${roundIdx + 1} of ${rounds.length}, ${cur.plankLabel}. Choose the right Wooden Grammar Plank so Aiden can cross Marina Bay!`,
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
      { muted, dedupeKey: `g4-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handlePlacePlank = (optId) => {
    if (!cur || solved) return;
    setSelectedOpt(optId);
    if (checkOptionAnswer(optId, cur.correctOptionId)) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Plank locked! Aiden steps forward! ${cur.explanation}` });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Splash! Check the grammar rule so the plank holds firm.', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const handleNext = () => {
    stopAudio();
    if (roundIdx < rounds.length - 1) {
      setRoundIdx((i) => i + 1);
      setSelectedOpt('');
      setSolved(false);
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
    setShowHint(false);
    setFeedback(null);
  };

  const aidenX = 32 + (lockedCount / Math.max(1, rounds.length)) * 418;
  const correctWord = cur?.options.find((o) => o.id === cur.correctOptionId)?.text;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#ecfaff', color: '#0369a1' }}>
            🌉 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Plank {roundIdx + 1} of {rounds.length}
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

      {/* Live Animated SVG Marina Bay Bridge */}
      <div style={{ borderRadius: 18, overflow: 'hidden', border: '2px solid #bae6fd', background: 'linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%)' }}>
        <svg viewBox="0 0 520 112" style={{ display: 'block', width: '100%', height: 'auto' }} aria-label="Marina Bay grammar bridge progress">
          {/* Water */}
          <rect x="0" y="78" width="520" height="34" fill="#38bdf8" />
          <path d="M0 84 Q26 78 52 84 T104 84 T156 84 T208 84 T260 84 T312 84 T364 84 T416 84 T468 84 T520 84" stroke="#ffffff" strokeWidth="2.5" fill="none" opacity="0.7" />
          {/* Left Shore & Finish Pavilion */}
          <rect x="0" y="62" width="60" height="50" fill="#16a34a" />
          <rect x="460" y="54" width="60" height="58" fill="#16a34a" />
          <text x="490" y="46" textAnchor="middle" fontSize="24">🦁</text>

          {/* 6 Wooden Planks */}
          {rounds.map((r, i) => {
            const built = i < lockedCount;
            const current = i === roundIdx && !solved;
            const px = 64 + i * 66;
            return (
              <rect
                key={r.id}
                x={px}
                y="62"
                width="60"
                height="12"
                rx="4"
                fill={built ? '#d97706' : current ? '#fde047' : '#e2e8f0'}
                stroke={built ? '#78350f' : current ? '#b45309' : '#94a3b8'}
                strokeWidth="2"
                strokeDasharray={built ? 'none' : '4 3'}
              />
            );
          })}

          {/* Aiden walking smoothly across */}
          <g style={{ transition: 'transform 380ms ease', transform: `translateX(${aidenX - 32}px)` }}>
            <circle cx="32" cy="40" r="10" fill="#fcd5b5" stroke="#1e293b" strokeWidth="2" />
            <rect x="25" y="50" width="14" height="14" rx="4" fill="#6a3cf0" />
          </g>
        </svg>
      </div>

      {cur && (
        <>
          <div style={{ padding: 20, borderRadius: 20, background: '#fdf9ef', border: '2px solid #eedcb8' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="small-label" style={{ color: '#0369a1' }}>{cur.plankLabel}</span>
              <ReadAloudButton text={`${cur.sentenceBefore} blank ${cur.sentenceAfter}`} muted={muted} label="Listen" style="question" />
            </div>

            <p style={{ fontSize: 20, lineHeight: 1.65, margin: 0, fontWeight: 700, color: '#1b1238' }}>
              {cur.sentenceBefore}{' '}
              <span
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData('text/plain');
                  if (id) handlePlacePlank(id);
                }}
                style={{
                  display: 'inline-block',
                  minWidth: 108,
                  padding: '2px 12px',
                  borderRadius: 10,
                  textAlign: 'center',
                  border: solved ? '2px solid #1b7f3b' : '2px dashed #0284c7',
                  background: solved ? '#d1fae5' : '#e0f2fe',
                  color: solved ? '#14532d' : '#0369a1',
                  fontWeight: 800,
                }}
              >
                {solved ? correctWord : '🪵 Drop Plank'}
              </span>{' '}
              {cur.sentenceAfter}
            </p>
          </div>

          <div>
            <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
              Drag or click the sturdy Wooden Grammar Plank:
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
                    onClick={() => handlePlacePlank(opt.id)}
                    className="p3-tile-chip"
                    style={{
                      padding: '11px 18px',
                      fontSize: 16.5,
                      borderColor: ok ? '#1b7f3b' : selectedOpt === opt.id ? '#0284c7' : '#d97706',
                      background: ok ? '#d1fae5' : '#fff7ed',
                      color: ok ? '#14532d' : '#78350f',
                    }}
                  >
                    🪵 {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Bridge Builder Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Plank (${roundIdx + 2}/${rounds.length})` : 'Cross Finish & Claim Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
