import React, { useState } from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import { isTaskUnlocked } from '../utils/storage.js';

/**
 * Circular task chain communicating Completed, Active, Unlocked-Ready, and Locked states.
 */
export default function CircularTaskChain({
  subtopics = [],
  activeSubId = null,
  completedLessons = [],
  gameStars = {},
  onSelectTopic,
}) {
  const [lockedNotice, setLockedNotice] = useState('');

  const completedCount = completedLessons.length;
  const activeTopic = subtopics.find((t) => t.id === activeSubId)
    || subtopics.find((_, i) => isTaskUnlocked(i, completedLessons, subtopics) && !completedLessons.includes(subtopics[i].id))
    || subtopics[0];

  const nextTopic = subtopics.find((t, i) => isTaskUnlocked(i, completedLessons, subtopics) && !completedLessons.includes(t.id));

  const handleClick = (topic, index, unlocked) => {
    if (!unlocked) {
      const prev = subtopics[index - 1];
      setLockedNotice(`Task ${topic.num} (${topic.shortTitle}) unlocks right after you finish Task ${prev.num}: ${prev.shortTitle}!`);
      return;
    }
    setLockedNotice('');
    onSelectTopic(topic.id);
  };

  return (
    <div className="p3-chain-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '3px 10px',
              borderRadius: 999,
              background: '#f4efff',
              color: '#6a3cf0',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={13} /> Circular Task Chain
          </span>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-ink)' }}>
            Running: {activeTopic ? `Task ${activeTopic.num} · ${activeTopic.shortTitle}` : 'Choose Task 1'}
          </span>
        </div>

        <div style={{ fontSize: 13, fontWeight: 800, color: '#0f766e' }}>
          {nextTopic
            ? `Next Unlock: Task ${nextTopic.num} (${nextTopic.shortTitle})`
            : `All ${subtopics.length} Tasks Unlocked! (${completedCount}/${subtopics.length} Done)`}
        </div>
      </div>

      <div className="p3-chain-track" role="list" aria-label="Module F circular task sequence">
        {subtopics.map((topic, index) => {
          const isDone = completedLessons.includes(topic.id);
          const unlocked = isTaskUnlocked(index, completedLessons, subtopics);
          const isActive = activeSubId ? activeSubId === topic.id : activeTopic?.id === topic.id && !isDone;
          const stars = gameStars[topic.id] || 0;

          let stateClass = '';
          let statusText = 'Ready';
          if (isActive) {
            stateClass = 'is-active';
            statusText = 'Active';
          } else if (isDone) {
            stateClass = 'is-done';
            statusText = 'Done';
          } else if (!unlocked) {
            stateClass = 'is-locked';
            statusText = 'Locked';
          }

          return (
            <button
              key={topic.id}
              type="button"
              role="listitem"
              aria-current={isActive ? 'step' : undefined}
              aria-label={`Task ${topic.num} ${topic.shortTitle}: ${statusText}`}
              className={`p3-circle-btn ${!unlocked ? 'is-locked-btn' : ''}`}
              onClick={() => handleClick(topic, index, unlocked)}
            >
              <div className={`p3-circle-node ${stateClass}`}>
                {isDone && !isActive ? (
                  <Check size={20} strokeWidth={3} />
                ) : !unlocked ? (
                  <Lock size={17} />
                ) : (
                  <span>{topic.num}</span>
                )}
              </div>

              <span className="p3-circle-label">
                {topic.shortTitle}
              </span>

              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: isActive ? '#6a3cf0' : isDone ? '#1b7f3b' : unlocked ? '#0f766e' : '#8476a8',
                }}
              >
                {stars > 0 ? '★'.repeat(Math.min(3, stars)) : statusText}
              </span>
            </button>
          );
        })}
      </div>

      {lockedNotice && (
        <div
          role="status"
          style={{
            marginTop: 10,
            padding: '8px 12px',
            borderRadius: 12,
            background: '#fff4dd',
            border: '1.5px solid #d97706',
            color: '#78350f',
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          {lockedNotice}
        </div>
      )}
    </div>
  );
}
