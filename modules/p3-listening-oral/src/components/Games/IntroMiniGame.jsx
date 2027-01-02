import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import FeedbackPanel from '../FeedbackPanel.jsx';
import { playAudioEntry, stopAllAudio } from '../../services/audioService.js';
import { checkOptionAnswer, checkOrderAnswer, checkMappingAnswer, shuffleItems } from '../../utils/scoring.js';

/**
 * Reusable Phase 1 Introduction Mini-Game Engine.
 * Supports distinct playable warm-up formats tailored to each of the 12 lessons:
 * - 'audio-choice'   (listen & guess sound / speaker / mood / reply / quiz)
 * - 'detail-tap'     (click the hidden key details inside a clue board)
 * - 'action-order'   (follow multi-step actions / arrange pictures in order)
 * - 'match-pairs'    (match sounds/words/characters/replies)
 * - 'sentence-build' (click/order word tiles into a complete sentence)
 * - 'this-or-that'   (pick an opinion preference + reason)
 * - 'scene-spot'     (find objects in the illustrated preview scene)
 */
export default function IntroMiniGame({
  lesson,
  muted = false,
  onStatusChange,
  onComplete,
  onContinue,
}) {
  const game = lesson.introGame;
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [orderedIds, setOrderedIds] = useState([]);
  const [matchLeft, setMatchLeft] = useState('');
  const [matchedPairs, setMatchedPairs] = useState({});
  const [builtWords, setBuiltWords] = useState([]);
  const [opinionPick, setOpinionPick] = useState('');
  const [reasonPick, setReasonPick] = useState('');
  const [status, setStatus] = useState(null); // null | 'correct' | 'retry' | 'done'
  const [score, setScore] = useState(0);

  useEffect(() => {
    setRoundIdx(0);
    setPicked('');
    setSelectedIds([]);
    setOrderedIds([]);
    setMatchLeft('');
    setMatchedPairs({});
    setBuiltWords([]);
    setOpinionPick('');
    setReasonPick('');
    setStatus(null);
    setScore(0);
  }, [lesson.id]);

  if (!game) return null;

  const setResult = (nextStatus, nextScore = score) => {
    setStatus(nextStatus);
    if (onStatusChange) onStatusChange(nextStatus);
    if (nextStatus === 'done') {
      if (onComplete) onComplete(nextScore);
    }
  };

  const resetCurrent = () => {
    stopAllAudio();
    setPicked('');
    setSelectedIds([]);
    setOrderedIds([]);
    setMatchLeft('');
    setMatchedPairs({});
    setBuiltWords([]);
    setOpinionPick('');
    setReasonPick('');
    setStatus(null);
  };

  const playClue = (text, opts = {}) => {
    playAudioEntry({
      text,
      style: opts.style || 'narration',
      voiceRole: opts.voiceRole || 'narrator',
      rate: opts.rate ?? 0.92,
      pitch: opts.pitch,
      muted,
      isUserGesture: true,
    });
  };

  const renderAudioChoice = () => {
    const rounds = game.rounds || [];
    const cur = rounds[roundIdx];
    if (!cur) return null;

    const handlePick = (optId) => {
      if (status === 'correct' || status === 'done') return;
      setPicked(optId);
      if (checkOptionAnswer(optId, cur.correctId)) {
        const nextScore = score + 1;
        setScore(nextScore);
        playAudioEntry({ text: 'Wonderful effort!', style: 'celebration', voiceRole: 'owl', muted, isUserGesture: true });
        if (roundIdx + 1 >= rounds.length) {
          setResult('done', nextScore);
        } else {
          setResult('correct', nextScore);
        }
      } else {
        setResult('retry');
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800, color: lesson.color }}>
          <span>Round {roundIdx + 1} of {rounds.length}</span>
          <span>⭐ {score}</span>
        </div>

        <div style={{ padding: '12px 14px', borderRadius: 14, background: '#f5f2ff', border: `1.5px solid ${lesson.color}35` }}>
          <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 8 }}>{cur.prompt}</div>
          <button
            type="button"
            className="btn-outline"
            disabled={muted}
            onClick={() => playClue(cur.audioText, { style: cur.style, voiceRole: cur.voiceRole, rate: cur.rate, pitch: cur.pitch })}
            style={{ minHeight: 42, fontSize: 14, borderColor: lesson.color, color: lesson.color }}
          >
            <Volume2 size={16} /> {muted ? 'Muted' : cur.audioLabel || 'Play Clue'}
          </button>
        </div>

        <div className="grid-2" style={{ gap: 8 }}>
          {cur.options.map((opt) => {
            const isPicked = picked === opt.id;
            const cls =
              (status === 'correct' || status === 'done') && opt.id === cur.correctId
                ? 'btn-option is-correct'
                : status === 'retry' && isPicked
                ? 'btn-option is-retry'
                : 'btn-option';
            return (
              <button
                key={opt.id}
                type="button"
                className={cls}
                onClick={() => handlePick(opt.id)}
                style={{ fontSize: 15, minHeight: 50 }}
              >
                <span>{opt.emoji ? `${opt.emoji} ` : ''}{opt.label}</span>
              </button>
            );
          })}
        </div>

        {status === 'correct' && (
          <button
            type="button"
            className="btn-main"
            onClick={() => {
              setRoundIdx((i) => i + 1);
              resetCurrent();
            }}
            style={{ background: lesson.color, minHeight: 44, boxShadow: 'none' }}
          >
            Next Round <ArrowRight size={15} />
          </button>
        )}
      </div>
    );
  };

  const renderDetailTap = () => {
    const items = game.items || [];
    const targetIds = game.targetIds || [];

    const toggle = (id) => {
      if (status === 'done') return;
      if (targetIds.includes(id)) {
        const next = Array.from(new Set([...selectedIds, id]));
        setSelectedIds(next);
        if (next.length >= targetIds.length) {
          setScore(targetIds.length);
          setResult('done', targetIds.length);
        } else {
          setResult('correct', next.length);
          setScore(next.length);
        }
      } else {
        setResult('retry');
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className="btn-outline"
            disabled={muted}
            onClick={() => playClue(game.audioText)}
            style={{ minHeight: 42, fontSize: 14, borderColor: lesson.color, color: lesson.color }}
          >
            <Volume2 size={16} /> Play Audio Clue
          </button>
          <span style={{ fontWeight: 800, fontSize: 13.5, color: lesson.color }}>
            Found: {selectedIds.length} / {targetIds.length}
          </span>
        </div>

        <div className="grid-3" style={{ gap: 8 }}>
          {items.map((it) => {
            const found = selectedIds.includes(it.id);
            return (
              <button
                key={it.id}
                type="button"
                className={`visual-choice-card ${found ? 'is-correct' : ''}`}
                onClick={() => toggle(it.id)}
                style={{ padding: '10px 8px' }}
              >
                <span style={{ fontSize: 24 }}>{it.emoji}</span>
                <span style={{ fontSize: 13.5, fontWeight: 800 }}>{it.label}</span>
                {found && <CheckCircle2 size={15} color="#1b7f3b" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderActionOrder = () => {
    const items = game.items || [];
    const expected = game.expectedOrder || [];

    const pickItem = (id) => {
      if (status === 'done' || orderedIds.includes(id)) return;
      const next = [...orderedIds, id];
      setOrderedIds(next);
      if (next.length === expected.length) {
        if (checkOrderAnswer(next, expected)) {
          setScore(expected.length);
          setResult('done', expected.length);
        } else {
          setResult('retry');
        }
      } else {
        setStatus(null);
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {game.audioText && (
          <button
            type="button"
            className="btn-outline"
            disabled={muted}
            onClick={() => playClue(game.audioText)}
            style={{ alignSelf: 'flex-start', minHeight: 42, fontSize: 14, borderColor: lesson.color, color: lesson.color }}
          >
            <Volume2 size={16} /> Listen to the Order
          </button>
        )}

        <div className="game-tray">
          {items.map((it) => {
            const idx = orderedIds.indexOf(it.id);
            return (
              <button
                key={it.id}
                type="button"
                className={`game-tile ${idx >= 0 ? 'is-used' : ''}`}
                onClick={() => pickItem(it.id)}
                disabled={idx >= 0}
              >
                <span>{it.emoji}</span>
                <span>{it.label}</span>
                {idx >= 0 && <strong style={{ color: lesson.color }}>#{idx + 1}</strong>}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {orderedIds.length > 0 && status !== 'done' && (
            <button type="button" className="btn-outline" onClick={resetCurrent} style={{ minHeight: 40, fontSize: 13.5 }}>
              <RotateCcw size={14} /> Try Order Again
            </button>
          )}
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-muted)' }}>
            Selected: {orderedIds.length} / {expected.length}
          </span>
        </div>
      </div>
    );
  };

  const renderMatchPairs = () => {
    const lefts = game.leftItems || [];
    const rights = game.rightItems || [];
    const expected = game.correctPairs || {};

    const handleRight = (rId) => {
      if (!matchLeft || status === 'done') return;
      if (expected[matchLeft] === rId) {
        const next = { ...matchedPairs, [matchLeft]: rId };
        setMatchedPairs(next);
        setMatchLeft('');
        setScore(Object.keys(next).length);
        if (checkMappingAnswer(next, expected)) {
          setResult('done', Object.keys(next).length);
        } else {
          setResult('correct', Object.keys(next).length);
        }
      } else {
        setResult('retry');
      }
    };

    return (
      <div className="match-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: lesson.color }}>1. Pick a prompt</div>
          {lefts.map((l) => {
            const done = Boolean(matchedPairs[l.id]);
            return (
              <button
                key={l.id}
                type="button"
                className={`game-tile ${done ? 'is-correct' : matchLeft === l.id ? 'is-selected' : ''}`}
                disabled={done}
                onClick={() => {
                  setMatchLeft(l.id);
                  if (l.audioText) playClue(l.audioText);
                }}
                style={{ justifyContent: 'space-between', width: '100%' }}
              >
                <span>{l.emoji ? `${l.emoji} ` : ''}{l.label}</span>
                {done ? <CheckCircle2 size={15} /> : <Volume2 size={14} />}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: lesson.color }}>2. Tap its match</div>
          {rights.map((r) => {
            const used = Object.values(matchedPairs).includes(r.id);
            return (
              <button
                key={r.id}
                type="button"
                className={`game-tile ${used ? 'is-correct' : ''}`}
                disabled={used}
                onClick={() => handleRight(r.id)}
                style={{ justifyContent: 'flex-start', width: '100%' }}
              >
                <span>{r.emoji ? `${r.emoji} ` : ''}{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSentenceBuild = () => {
    const words = game.words || [];
    const expected = game.expectedSentence || [];

    const addWord = (w) => {
      if (status === 'done' || builtWords.includes(w)) return;
      const next = [...builtWords, w];
      setBuiltWords(next);
      if (next.length === expected.length) {
        if (next.every((val, i) => val === expected[i])) {
          setScore(1);
          setResult('done', 1);
          playClue(expected.join(' '));
        } else {
          setResult('retry');
        }
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          style={{
            minHeight: 54,
            padding: '10px 14px',
            borderRadius: 14,
            background: '#fff',
            border: `2.5px dashed ${lesson.color}`,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 6,
            alignItems: 'center',
          }}
        >
          {builtWords.length === 0 ? (
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>Tap the word tiles in order...</span>
          ) : (
            builtWords.map((w, i) => (
              <span key={`${w}-${i}`} className="sticker-chip" style={{ fontSize: 15 }}>
                {w}
              </span>
            ))
          )}
        </div>

        <div className="game-tray">
          {words.map((w) => (
            <button
              key={w}
              type="button"
              className={`game-tile ${builtWords.includes(w) ? 'is-used' : ''}`}
              disabled={builtWords.includes(w)}
              onClick={() => addWord(w)}
            >
              {w}
            </button>
          ))}
        </div>

        {builtWords.length > 0 && status !== 'done' && (
          <button type="button" className="btn-outline" onClick={resetCurrent} style={{ alignSelf: 'flex-start', minHeight: 40, fontSize: 13.5 }}>
            <RotateCcw size={14} /> Clear Sentence
          </button>
        )}
      </div>
    );
  };

  const renderThisOrThat = () => {
    const choices = game.choices || [];
    const reasons = game.reasons || [];

    const finishOpinion = (rId) => {
      setReasonPick(rId);
      const chosen = choices.find((c) => c.id === opinionPick);
      const rsn = reasons.find((r) => r.id === rId);
      if (chosen && rsn) {
        setScore(1);
        setResult('done', 1);
        playClue(`I prefer ${chosen.label} because ${rsn.label}`);
      }
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="grid-2" style={{ gap: 10 }}>
          {choices.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`visual-choice-card ${opinionPick === c.id ? 'is-correct' : ''}`}
              onClick={() => setOpinionPick(c.id)}
              style={{ borderColor: opinionPick === c.id ? lesson.color : undefined }}
            >
              <span style={{ fontSize: 28 }}>{c.emoji}</span>
              <span style={{ fontWeight: 800, fontSize: 15.5 }}>{c.label}</span>
            </button>
          ))}
        </div>

        {opinionPick && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontWeight: 800, fontSize: 14, color: lesson.color }}>
              Now pick a reason to complete “I prefer ... because ...”:
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {reasons.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`game-tile ${reasonPick === r.id ? 'is-correct' : ''}`}
                  onClick={() => finishOpinion(r.id)}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="game-stage-card" style={{ borderColor: `${lesson.color}45` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <span style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <Sparkles size={13} style={{ verticalAlign: 'text-bottom' }} /> Warm-Up Mini-Game
          </span>
          <h3 style={{ fontSize: 19, fontWeight: 800, color: 'var(--color-ink)' }}>{game.title}</h3>
        </div>
        {status === 'done' && (
          <span className="status-chip is-completed">
            <CheckCircle2 size={14} /> Completed!
          </span>
        )}
      </div>

      <p style={{ fontSize: 14.5, color: 'var(--color-muted)', fontWeight: 700, margin: 0 }}>{game.instructions}</p>

      {game.type === 'audio-choice' && renderAudioChoice()}
      {game.type === 'detail-tap' && renderDetailTap()}
      {game.type === 'action-order' && renderActionOrder()}
      {game.type === 'match-pairs' && renderMatchPairs()}
      {game.type === 'sentence-build' && renderSentenceBuild()}
      {game.type === 'this-or-that' && renderThisOrThat()}
      {game.type === 'scene-spot' && renderDetailTap()}

      {status === 'done' && (
        <div className="feedback-panel is-success" style={{ marginTop: 4, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <CheckCircle2 size={22} color="#1b7f3b" />
            <div>
              <strong>Awesome warm-up!</strong>
              <div>{game.completionMessage}</div>
            </div>
          </div>
          <button
            type="button"
            className="btn-main"
            onClick={onContinue}
            style={{ background: lesson.color, minHeight: 42, fontSize: 14.5, boxShadow: 'none' }}
          >
            Go to Story <ArrowRight size={15} />
          </button>
        </div>
      )}

      {status === 'retry' && (
        <FeedbackPanel
          status="retry"
          title="Almost there!"
          message={game.retryHint || 'Listen closely and try another choice!'}
        />
      )}
    </div>
  );
}
