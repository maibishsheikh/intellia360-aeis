import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, RotateCcw } from 'lucide-react';
import SpeakingRecorder from '../SpeakingRecorder/SpeakingRecorder.jsx';
import { checkMappingAnswer, checkOptionAnswer, checkOrderAnswer, shuffleItems } from '../../utils/scoring.js';

/**
 * Reusable Practice Activity Widgets covering ALL required interaction types:
 * - multiple-choice / listen-select / true-false / picture-spot
 * - match-pairs
 * - arrange-order
 * - drag-drop (HTML5 drag + accessible tap-to-place)
 * - fill-blank
 * - sentence-builder
 * - speaking-record (listen → repeat → record/replay + text alternative)
 */

export function ChoiceWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const [picked, setPicked] = useState('');
  const options = useMemo(() => (activity.shuffle === false ? activity.options : shuffleItems(activity.options || [])), [activity.id]);

  const handlePick = (optId) => {
    if (solved) return;
    setPicked(optId);
    if (checkOptionAnswer(optId, activity.correctId)) {
      onSuccess();
    } else {
      onRetry();
    }
  };

  const isTrueFalse = activity.type === 'true-false';
  const gridCls = isTrueFalse || options.length === 2 ? 'grid-2' : options.every((o) => o.emoji) && options.length === 4 ? 'grid-2' : '';

  return (
    <div className={gridCls} style={{ display: gridCls ? undefined : 'flex', flexDirection: gridCls ? undefined : 'column', gap: 10 }}>
      {options.map((opt) => {
        const isCorrect = solved && opt.id === activity.correctId;
        const isWrong = !solved && picked === opt.id && opt.id !== activity.correctId;
        const cls = isCorrect ? 'btn-option is-correct' : isWrong ? 'btn-option is-retry' : 'btn-option';
        return (
          <button
            key={opt.id}
            type="button"
            className={cls}
            onClick={() => handlePick(opt.id)}
            style={{ borderColor: isCorrect ? undefined : isWrong ? undefined : undefined }}
          >
            <span>
              {opt.emoji && <span style={{ marginRight: 8 }}>{opt.emoji}</span>}
              {opt.label}
            </span>
            {isCorrect && <CheckCircle2 size={18} color="#1b7f3b" />}
          </button>
        );
      })}
    </div>
  );
}

export function MatchPairsWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const [selectedLeft, setSelectedLeft] = useState('');
  const [pairs, setPairs] = useState(solved ? activity.correctPairs : {});
  const rightList = useMemo(() => shuffleItems(activity.rightItems || []), [activity.id]);

  const handleRight = (rId) => {
    if (!selectedLeft || solved) return;
    if (activity.correctPairs[selectedLeft] === rId) {
      const next = { ...pairs, [selectedLeft]: rId };
      setPairs(next);
      setSelectedLeft('');
      if (checkMappingAnswer(next, activity.correctPairs)) {
        onSuccess();
      }
    } else {
      onRetry();
    }
  };

  return (
    <div className="match-grid">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: accentColor }}>1. Choose from left</div>
        {(activity.leftItems || []).map((l) => {
          const isMatched = Boolean(pairs[l.id]);
          return (
            <button
              key={l.id}
              type="button"
              className={`game-tile ${isMatched ? 'is-correct' : selectedLeft === l.id ? 'is-selected' : ''}`}
              disabled={isMatched}
              onClick={() => setSelectedLeft(l.id)}
              style={{ width: '100%', justifyContent: 'space-between', textAlign: 'left' }}
            >
              <span>{l.emoji ? `${l.emoji} ` : ''}{l.label}</span>
              {isMatched && <CheckCircle2 size={16} />}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: accentColor }}>2. Match on right</div>
        {rightList.map((r) => {
          const isUsed = Object.values(pairs).includes(r.id);
          return (
            <button
              key={r.id}
              type="button"
              className={`game-tile ${isUsed ? 'is-correct' : ''}`}
              disabled={isUsed}
              onClick={() => handleRight(r.id)}
              style={{ width: '100%', justifyContent: 'flex-start', textAlign: 'left' }}
            >
              <span>{r.emoji ? `${r.emoji} ` : ''}{r.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ArrangeOrderWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const initial = useMemo(() => {
    if (solved) {
      return (activity.expectedOrder || []).map((id) => activity.items.find((x) => x.id === id)).filter(Boolean);
    }
    return shuffleItems(activity.items || []);
  }, [activity.id, solved]);

  const [order, setOrder] = useState(initial);

  const move = (idx, dir) => {
    if (solved) return;
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    const next = [...order];
    [next[idx], next[target]] = [next[target], next[idx]];
    setOrder(next);
  };

  const check = () => {
    if (checkOrderAnswer(order.map((x) => x.id), activity.expectedOrder)) {
      onSuccess();
    } else {
      onRetry();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {order.map((item, idx) => (
        <div key={item.id} className="sequence-row" style={{ borderColor: solved ? '#86efac' : undefined, background: solved ? '#ecfdf5' : undefined }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 15.5 }}>
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                background: solved ? '#1b7f3b' : accentColor,
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13.5,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {idx + 1}
            </span>
            <span>{item.emoji ? `${item.emoji} ` : ''}{item.label}</span>
          </div>
          {!solved && (
            <div style={{ display: 'flex', gap: 4 }}>
              <button
                type="button"
                className="btn-outline"
                disabled={idx === 0}
                onClick={() => move(idx, -1)}
                aria-label={`Move ${item.label} up`}
                style={{ minHeight: 38, padding: '4px 8px' }}
              >
                <ArrowUp size={15} />
              </button>
              <button
                type="button"
                className="btn-outline"
                disabled={idx === order.length - 1}
                onClick={() => move(idx, 1)}
                aria-label={`Move ${item.label} down`}
                style={{ minHeight: 38, padding: '4px 8px' }}
              >
                <ArrowDown size={15} />
              </button>
            </div>
          )}
        </div>
      ))}

      {!solved && (
        <button
          type="button"
          className="btn-main"
          onClick={check}
          style={{ alignSelf: 'flex-start', background: accentColor, minHeight: 46, boxShadow: 'none' }}
        >
          Check Order
        </button>
      )}
    </div>
  );
}

export function DragDropWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const [selectedItem, setSelectedItem] = useState('');
  const [placements, setPlacements] = useState(solved ? activity.correctMapping : {});
  const [dragOverZone, setDragOverZone] = useState('');

  const assign = (zoneId, itemId) => {
    if (solved || !itemId) return;
    const next = { ...placements, [zoneId]: itemId };
    setPlacements(next);
    setSelectedItem('');
  };

  const check = () => {
    if (checkMappingAnswer(placements, activity.correctMapping)) {
      onSuccess();
    } else {
      onRetry();
    }
  };

  const usedIds = Object.values(placements);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-muted)' }}>
        Drag an item onto a box (or tap an item, then tap a box).
      </div>

      <div className="game-tray">
        {(activity.items || []).map((item) => {
          const used = usedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              draggable={!solved}
              onDragStart={(e) => {
                e.dataTransfer.setData('text/plain', item.id);
                setSelectedItem(item.id);
              }}
              onClick={() => setSelectedItem(selectedItem === item.id ? '' : item.id)}
              className={`game-tile ${selectedItem === item.id ? 'is-selected' : used ? 'is-used' : ''}`}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid-3" style={{ gap: 10 }}>
        {(activity.zones || []).map((zone) => {
          const placedId = placements[zone.id];
          const placedObj = (activity.items || []).find((x) => x.id === placedId);
          return (
            <div
              key={zone.id}
              className={`drop-zone ${dragOverZone === zone.id ? 'is-drag-over' : solved ? 'is-correct' : placedObj ? 'is-filled' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOverZone(zone.id); }}
              onDragLeave={() => setDragOverZone('')}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverZone('');
                const id = e.dataTransfer.getData('text/plain') || selectedItem;
                assign(zone.id, id);
              }}
              onClick={() => {
                if (selectedItem) assign(zone.id, selectedItem);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (selectedItem) assign(zone.id, selectedItem);
                }
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: accentColor }}>{zone.label}</div>
              {placedObj ? (
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  {placedObj.emoji} {placedObj.label}
                </div>
              ) : (
                <div style={{ fontSize: 12.5, color: 'var(--color-muted)' }}>Drop or tap here</div>
              )}
            </div>
          );
        })}
      </div>

      {!solved && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-main"
            disabled={Object.keys(placements).length < (activity.zones || []).length}
            onClick={check}
            style={{ background: accentColor, minHeight: 46, boxShadow: 'none' }}
          >
            Check Placement
          </button>
          <button type="button" className="btn-outline" onClick={() => { setPlacements({}); setSelectedItem(''); }} style={{ minHeight: 46 }}>
            <RotateCcw size={15} /> Reset
          </button>
        </div>
      )}
    </div>
  );
}

export function FillBlankWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const [choice, setChoice] = useState(solved ? activity.correctWord : '');

  const check = (word) => {
    if (solved) return;
    setChoice(word);
    if (checkOptionAnswer(word, activity.correctWord)) {
      onSuccess();
    } else {
      onRetry();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 16,
          background: '#fff9ee',
          border: '2px solid #f3e6c8',
          fontSize: 18,
          fontWeight: 700,
          lineHeight: 1.6,
        }}
      >
        {activity.before}{' '}
        <span
          style={{
            display: 'inline-block',
            minWidth: 96,
            padding: '2px 10px',
            borderRadius: 8,
            borderBottom: `3px solid ${solved ? '#1b7f3b' : accentColor}`,
            background: solved ? '#dcfce7' : '#ffffff',
            color: solved ? '#14532d' : accentColor,
            textAlign: 'center',
          }}
        >
          {choice || '_____'}
        </span>{' '}
        {activity.after}
      </div>

      <div className="game-tray">
        {(activity.wordBank || []).map((w) => (
          <button
            key={w}
            type="button"
            className={`game-tile ${solved && w === activity.correctWord ? 'is-correct' : !solved && choice === w ? 'is-retry' : ''}`}
            onClick={() => check(w)}
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SentenceBuilderWidget({ activity, solved, accentColor, onSuccess, onRetry }) {
  const [built, setBuilt] = useState(solved ? activity.expectedWords : []);
  const shuffled = useMemo(() => shuffleItems(activity.words || []), [activity.id]);

  const toggleWord = (w) => {
    if (solved || built.includes(w)) return;
    const next = [...built, w];
    setBuilt(next);
  };

  const check = () => {
    if (checkOrderAnswer(built, activity.expectedWords)) {
      onSuccess();
    } else {
      onRetry();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div
        style={{
          minHeight: 58,
          padding: '10px 14px',
          borderRadius: 16,
          background: '#fff',
          border: `2.5px dashed ${solved ? '#1b7f3b' : accentColor}`,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 7,
          alignItems: 'center',
        }}
      >
        {built.length === 0 ? (
          <span style={{ color: 'var(--color-muted)', fontSize: 14.5 }}>Tap words below to build a complete sentence...</span>
        ) : (
          built.map((w, i) => (
            <span key={`${w}-${i}`} className="sticker-chip" style={{ fontSize: 15 }}>
              {w}
            </span>
          ))
        )}
      </div>

      <div className="game-tray">
        {shuffled.map((w) => (
          <button
            key={w}
            type="button"
            className={`game-tile ${built.includes(w) ? 'is-used' : ''}`}
            disabled={built.includes(w)}
            onClick={() => toggleWord(w)}
          >
            {w}
          </button>
        ))}
      </div>

      {!solved && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-main"
            disabled={built.length < (activity.expectedWords || []).length}
            onClick={check}
            style={{ background: accentColor, minHeight: 46, boxShadow: 'none' }}
          >
            Check Sentence
          </button>
          <button type="button" className="btn-outline" onClick={() => setBuilt([])} style={{ minHeight: 46 }}>
            <RotateCcw size={15} /> Clear
          </button>
        </div>
      )}
    </div>
  );
}

export function SpeakingRecordWidget({ activity, muted, accentColor, resetTrigger, onSuccess }) {
  return (
    <SpeakingRecorder
      promptText={activity.prompt}
      modelText={activity.modelText}
      sampleAnswer={activity.sampleAnswer}
      voiceStyle={activity.voiceStyle || 'pronunciation'}
      rate={activity.rate ?? 0.88}
      muted={muted}
      accentColor={accentColor}
      resetTrigger={resetTrigger}
      onCompleted={() => onSuccess()}
    />
  );
}
