import React, { useEffect, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { checkOptionAnswer } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 8: Sentence Connector Machine (Drag/Tap Connector Gears to Fuse Ideas across 6 Rounds).
 */
export default function Game08_ConnectorMachine({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [loadedGearId, setLoadedGearId] = useState('');
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Fusion ${roundIdx + 1} of ${rounds.length}. Drag or click the right Connector Gear to join Capsule A and Capsule B.`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: `Capsule A: ${cur.sentenceA}`,
          style: 'statement',
          pauseAfter: 420,
        },
        {
          text: `Capsule B: ${cur.sentenceB}`,
          style: 'statement',
          pauseAfter: 500,
        },
        ...cur.gears.map((g, idx) => ({
          text: `Option ${String.fromCharCode(65 + idx)}: ${g.text}`,
          style: 'statement',
          pauseAfter: idx === cur.gears.length - 1 ? 0 : 380,
        })),
      ],
      { muted, dedupeKey: `g8-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const handleLoadGear = (gearId) => {
    if (!cur || solved) return;
    setLoadedGearId(gearId);
    if (checkOptionAnswer(gearId, cur.correctGearId)) {
      setSolved(true);
      setFeedback({ status: 'success', message: `Machine fused cleanly! ${cur.explanation}` });
      speakRightWrong(true, muted, `${cur.joinedPreview} ${cur.explanation}`);
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Gear mismatch — check how Idea A relates to Idea B!', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const resetRound = () => {
    setLoadedGearId('');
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

  const correctGearText = cur?.gears.find((g) => g.id === cur.correctGearId)?.text;

  return (
    <div className="learn-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pill-badge" style={{ background: '#fdf0f7', color: '#be185d' }}>
            ⚙️ {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Fusion {roundIdx + 1} of {rounds.length}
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
          {/* Connector Machine Core Visual */}
          <div
            style={{
              padding: 18,
              borderRadius: 20,
              background: 'linear-gradient(145deg, #faf7ff 0%, #f0f9ff 100%)',
              border: '2px solid #dfd7f7',
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              gap: 12,
              alignItems: 'center',
            }}
            className="intro-character-layout"
          >
            <div style={{ padding: 14, borderRadius: 14, background: '#edf4ff', border: '1.5px solid #bfdbfe' }}>
              <div className="small-label" style={{ color: '#1f5fbf', marginBottom: 4 }}>Capsule A</div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: '#1b1238' }}>{cur.sentenceA}</div>
            </div>

            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData('text/plain');
                if (id) handleLoadGear(id);
              }}
              style={{
                minWidth: 112,
                padding: '12px 14px',
                borderRadius: 16,
                textAlign: 'center',
                border: solved ? '2.5px solid #1b7f3b' : '2.5px dashed #be185d',
                background: solved ? '#d1fae5' : '#ffffff',
                color: solved ? '#14532d' : '#be185d',
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              ⚙️ {solved ? correctGearText : 'Drop Gear'}
            </div>

            <div style={{ padding: 14, borderRadius: 14, background: '#f6f0ff', border: '1.5px solid #ddd6fe' }}>
              <div className="small-label" style={{ color: '#6a3cf0', marginBottom: 4 }}>Capsule B</div>
              <div style={{ fontSize: 16.5, fontWeight: 700, color: '#1b1238' }}>{cur.sentenceB}</div>
            </div>
          </div>

          {solved && (
            <div style={{ padding: 14, borderRadius: 14, background: '#e8f9ee', border: '2px solid #1b7f3b', fontWeight: 800, fontSize: 17, color: '#14532d' }}>
              ⚡ Fused Output: {cur.joinedPreview}
            </div>
          )}

          <div>
            <div className="small-label" style={{ color: 'var(--color-muted)', marginBottom: 8 }}>
              Drag or click the matching Connector Gear into the machine:
            </div>
            <div className="grid-2" style={{ gap: 10 }}>
              {cur.gears.map((g) => {
                const ok = solved && g.id === cur.correctGearId;
                return (
                  <button
                    key={g.id}
                    type="button"
                    draggable={!solved}
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', g.id)}
                    onClick={() => handleLoadGear(g.id)}
                    className={`btn-option ${loadedGearId === g.id ? 'is-selected' : ''} ${ok ? 'is-correct' : ''}`}
                    style={{ padding: '10px 14px' }}
                  >
                    <span>⚙️ <strong>{g.text}</strong></span>
                    <span style={{ fontSize: 12.5, opacity: 0.78 }}>{g.meaning}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Machine Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Fusion (${roundIdx + 2}/${rounds.length})` : 'Claim Machine Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
