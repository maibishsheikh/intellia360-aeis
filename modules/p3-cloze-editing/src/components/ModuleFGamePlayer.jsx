import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, RotateCcw, Star } from 'lucide-react';
import ReadingMascot from './ReadingMascot.jsx';
import ReadAloudButton from './ReadAloudButton.jsx';
import { MODULE_F_GAMES } from '../data/gamesData.js';
import { speakSequence, stopAudio } from '../utils/audio.js';
import Game01_GrammarDetective from './games/Game01_GrammarDetective.jsx';
import Game02_VocabTreasureHunt from './games/Game02_VocabTreasureHunt.jsx';
import Game03_MissingWordAdventure from './games/Game03_MissingWordAdventure.jsx';
import Game04_BridgeBuilder from './games/Game04_BridgeBuilder.jsx';
import Game05_SpellingBee from './games/Game05_SpellingBee.jsx';
import Game06_ErrorDetective from './games/Game06_ErrorDetective.jsx';
import Game07_PuzzleFactory from './games/Game07_PuzzleFactory.jsx';
import Game08_ConnectorMachine from './games/Game08_ConnectorMachine.jsx';
import Game09_PunctuationRescue from './games/Game09_PunctuationRescue.jsx';
import Game10_JuniorEditor from './games/Game10_JuniorEditor.jsx';

const GAME_COMPONENTS = {
  'grammar-mcq': Game01_GrammarDetective,
  'vocabulary-mcq': Game02_VocabTreasureHunt,
  'contextual-cloze': Game03_MissingWordAdventure,
  'grammar-cloze': Game04_BridgeBuilder,
  'spelling-word-choice': Game05_SpellingBee,
  'error-correction': Game06_ErrorDetective,
  'sentence-completion': Game07_PuzzleFactory,
  'sentence-combining': Game08_ConnectorMachine,
  'punctuation-correction': Game09_PunctuationRescue,
  'proofreading-passages': Game10_JuniorEditor,
};

/**
 * Orchestrates Intro Briefing -> Individual Simulation (1..10) -> Star Reward Celebration.
 */
export default function ModuleFGamePlayer({
  subtopic,
  muted,
  alreadyEarnedStars = 0,
  nextLabel = 'Next Lesson',
  onGameComplete,
  onNextStep,
}) {
  const game = MODULE_F_GAMES[subtopic.id];
  const [phase, setPhase] = useState('intro'); // 'intro' | 'playing' | 'complete'
  const [mistakes, setMistakes] = useState(0);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    stopAudio();
    setPhase('intro');
    setMistakes(0);
    setRunKey((k) => k + 1);
  }, [subtopic.id]);

  const computeStars = (wrong) => (wrong === 0 ? 3 : wrong <= 3 ? 2 : 1);

  const totalChallenges =
    !game
      ? 0
      : game.mode === 'missing-word-adventure'
        ? (game.chapters || []).reduce((n, c) => n + (c.blanks?.length || 0), 0)
        : game.mode === 'junior-editor'
          ? (game.editions || []).reduce((n, ed) => n + (ed.lines?.length || 0), 0)
          : (game.rounds || []).length;

  useEffect(() => {
    if (!game) return undefined;
    if (phase === 'intro') {
      speakSequence(
        [
          {
            text: `Welcome to ${game.title}! Set in ${game.placeName}.`,
            style: 'statement',
            pauseAfter: 420,
          },
          {
            text: game.objective,
            style: 'instruction',
            pauseAfter: 420,
          },
          {
            text: `Complete all ${totalChallenges} challenges to earn up to 3 stars. Press Start Game Mission when you are ready!`,
            style: 'instruction',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: `game-intro-${subtopic.id}-${runKey}` }
      );
      return () => stopAudio();
    }

    if (phase === 'complete') {
      const earnedStars = computeStars(mistakes);
      speakSequence(
        [
          {
            text: `Hooray! ${game.title} Complete! You solved all ${totalChallenges} challenges and earned ${earnedStars} out of 3 stars at ${game.placeName}!`,
            style: 'celebration',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: `game-complete-${subtopic.id}-${runKey}-${earnedStars}` }
      );
      return () => stopAudio();
    }

    return undefined;
  }, [game?.title, phase, subtopic.id, runKey, mistakes, totalChallenges, muted]);

  if (!game) {
    return (
      <div className="learn-card" style={{ padding: 24 }}>
        Simulation not found for {subtopic.title}.
      </div>
    );
  }

  const SimulationComponent = GAME_COMPONENTS[subtopic.id];

  const handleGameFinish = () => {
    const stars = computeStars(mistakes);
    setPhase('complete');
    onGameComplete(Math.max(alreadyEarnedStars, stars));
  };

  const handleRestart = () => {
    stopAudio();
    setMistakes(0);
    setRunKey((k) => k + 1);
    setPhase('playing');
  };

  if (phase === 'intro') {
    return (
      <div className="learn-card" style={{ padding: 26, background: 'linear-gradient(180deg, #ffffff 0%, #faf8ff 100%)' }}>
        <div className="grid-2" style={{ gap: 26, alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 24,
              padding: 5,
              background: `linear-gradient(135deg, ${subtopic.color} 0%, #ffc83d 52%, #0f766e 100%)`,
              boxShadow: '0 22px 44px -14px rgba(42, 15, 99, 0.36)',
            }}
          >
            <div style={{ position: 'relative', borderRadius: 19, overflow: 'hidden', background: '#ffffff' }}>
              <img
                src={game.imagePath}
                alt={`${game.title} in ${game.placeName}`}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="p3-game-hero-img"
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: -40,
                  left: '-8%',
                  width: '116%',
                  height: 92,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 65%, rgba(255,255,255,0) 100%)',
                  borderRadius: '50%',
                  pointerEvents: 'none',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  left: 12,
                  bottom: 12,
                  padding: '5px 12px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: '#1b1238',
                  fontSize: 12.5,
                  fontWeight: 800,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                }}
              >
                📍 {game.placeName} · Interactive Simulation
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="pill-badge" style={{ background: '#f4efff', color: '#6a3cf0' }}>
                📍 {game.placeName}
              </span>
              <ReadAloudButton text={`${game.title}. ${game.objective}`} muted={muted} label="Listen" style="instruction" />
            </div>

            <h2 className="lesson-heading" style={{ fontSize: 25, margin: 0 }}>{game.title}</h2>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: 'var(--color-ink)' }}>
              {game.objective}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 14, background: '#f7f5fc', border: '1px solid #e4dcf8' }}>
              <ReadingMascot mood="curious" size={44} />
              <span style={{ fontSize: 14.5, fontWeight: 700, color: '#2a0f63' }}>
                Complete all {totalChallenges} challenges to earn up to 3 stars!
              </span>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
              <button
                type="button"
                className="btn-main"
                onClick={() => {
                  stopAudio();
                  setPhase('playing');
                }}
              >
                <Play size={17} fill="currentColor" /> Start Game Mission <ArrowRight size={17} />
              </button>
              {alreadyEarnedStars > 0 && (
                <button type="button" className="btn-outline" onClick={onNextStep}>
                  {nextLabel}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'complete') {
    const earnedStars = computeStars(mistakes);
    return (
      <div className="learn-card" style={{ padding: 28, textAlign: 'center', background: 'linear-gradient(180deg, #ffffff 0%, #f5f1ff 100%)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
          <ReadingMascot mood="celebrating" size={88} />
        </div>
        <div style={{ display: 'inline-flex', gap: 6, marginBottom: 10 }}>
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              size={34}
              fill={n <= earnedStars ? '#ffc83d' : '#e5e0f5'}
              color={n <= earnedStars ? '#d97706' : '#c6bddc'}
            />
          ))}
        </div>
        <h2 className="screen-title" style={{ marginBottom: 6 }}>
          {game.title} Complete!
        </h2>
        <p style={{ fontSize: 17.5, color: 'var(--color-muted)', maxWidth: 520, margin: '0 auto 18px' }}>
          You solved all {totalChallenges} challenges and earned <strong>{earnedStars} / 3 stars</strong> at {game.placeName}!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={handleRestart}>
            <RotateCcw size={16} /> Replay Game
          </button>
          <button type="button" className="btn-main" onClick={onNextStep}>
            <span>{nextLabel}</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  if (!SimulationComponent) {
    return (
      <div className="learn-card" style={{ padding: 24 }}>
        Interactive component missing for {game.title}.
      </div>
    );
  }

  return (
    <SimulationComponent
      key={`${subtopic.id}-${runKey}`}
      game={game}
      subtopic={subtopic}
      muted={muted}
      onMistake={() => setMistakes((m) => m + 1)}
      onFinish={handleGameFinish}
    />
  );
}
