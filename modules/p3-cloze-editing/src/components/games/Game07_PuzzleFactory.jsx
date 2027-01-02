import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, HelpCircle, RotateCcw } from 'lucide-react';
import FeedbackBanner from '../FeedbackBanner.jsx';
import ProgressBar from '../ProgressBar.jsx';
import { checkOrderSequence } from '../../utils/answerCheck.js';
import { speakHint, speakRightWrong, speakSequence, stopAudio } from '../../utils/audio.js';

/**
 * Simulation 7: Sentence Puzzle Factory (Drag-and-Drop + Tap Assembly Belt across 6 Builds).
 */
export default function Game07_PuzzleFactory({ game, subtopic, muted, onFinish, onMistake }) {
  const rounds = game.rounds || [];
  const [roundIdx, setRoundIdx] = useState(0);
  const [builtTiles, setBuiltTiles] = useState([]);
  const [solved, setSolved] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const cur = rounds[roundIdx];

  useEffect(() => {
    if (!cur) return undefined;
    speakSequence(
      [
        {
          text: `Build ${roundIdx + 1} of ${rounds.length}. ${cur.prompt}`,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: `Drag or tap these phrase bricks onto the factory belt in order: ${cur.scrambledTiles.join(', ')}.`,
          style: 'statement',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `g7-${cur.id}` }
    );
    return () => stopAudio();
  }, [cur?.id, muted]);

  const remainingTiles = useMemo(() => {
    if (!cur) return [];
    return cur.scrambledTiles.filter((t) => !builtTiles.includes(t));
  }, [cur, builtTiles]);

  const addTile = (tile) => {
    if (solved || builtTiles.includes(tile)) return;
    setBuiltTiles((prev) => [...prev, tile]);
    setFeedback(null);
  };

  const removeTile = (tile) => {
    if (solved) return;
    setBuiltTiles((prev) => prev.filter((t) => t !== tile));
    setFeedback(null);
  };

  const handleCheck = () => {
    if (!cur) return;
    if (checkOrderSequence(builtTiles, cur.correctOrder)) {
      setSolved(true);
      setFeedback({ status: 'success', message: cur.explanation });
      speakRightWrong(true, muted, cur.explanation);
    } else {
      onMistake();
      setFeedback({ status: 'retry', message: 'Check the Who → Action → Where/When conveyor order!', hint: cur.hint });
      speakRightWrong(false, muted, cur.hint);
    }
  };

  const resetRound = () => {
    setBuiltTiles([]);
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
          <span className="pill-badge" style={{ background: '#e6faf5', color: '#0d9488' }}>
            🧩 {game.title}
          </span>
          <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-muted)' }}>
            Build {roundIdx + 1} of {rounds.length}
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
          <div style={{ fontSize: 17, fontWeight: 800, color: '#2a0f63' }}>
            {cur.prompt}
          </div>

          {/* Assembly Conveyor Tray */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const tile = e.dataTransfer.getData('text/plain');
              if (tile) addTile(tile);
            }}
            style={{
              minHeight: 82,
              padding: 16,
              borderRadius: 18,
              border: solved ? '2.5px solid #1b7f3b' : '2.5px dashed #0d9488',
              background: solved ? '#ecfdf5' : '#f4fdfb',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {builtTiles.length === 0 ? (
              <span style={{ color: 'var(--color-muted)', fontWeight: 700, fontSize: 15.5 }}>
                Drag or tap phrase bricks below onto this factory belt...
              </span>
            ) : (
              builtTiles.map((tile) => (
                <button
                  key={tile}
                  type="button"
                  className="p3-tile-chip"
                  style={{ borderColor: solved ? '#1b7f3b' : '#0d9488', background: '#ffffff' }}
                  onClick={() => removeTile(tile)}
                  title="Tap to remove"
                >
                  {tile} {!solved && '×'}
                </button>
              ))
            )}
          </div>

          {/* Scrambled Conveyor Bricks */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {remainingTiles.map((tile) => (
              <button
                key={tile}
                type="button"
                draggable={!solved}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', tile)}
                className="p3-tile-chip"
                onClick={() => addTile(tile)}
              >
                🧱 {tile}
              </button>
            ))}
          </div>

          {!solved && (
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-main"
                disabled={builtTiles.length !== cur.correctOrder.length}
                onClick={handleCheck}
              >
                Assemble Sentence
              </button>
              {builtTiles.length > 0 && (
                <button type="button" className="btn-outline" onClick={() => setBuiltTiles([])}>
                  Clear Belt
                </button>
              )}
            </div>
          )}
        </>
      )}

      {showHint && cur && !solved && <FeedbackBanner status="retry" message="Factory Hint:" hint={cur.hint} />}
      {feedback && <FeedbackBanner status={feedback.status} message={feedback.message} hint={feedback.hint} />}

      {solved && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-main" onClick={handleNext}>
            <span>{roundIdx < rounds.length - 1 ? `Next Build (${roundIdx + 2}/${rounds.length})` : 'Claim Factory Stars!'}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
