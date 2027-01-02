import React from 'react';
import ReadAloudButton from './ReadAloudButton.jsx';

/**
 * Sticky Singapore-contextual stimulus card used in Practise & Mock Exam screens.
 */
export default function ContextCard({
  badge = 'CONTEXT CLUE',
  title = 'Singapore Language Task',
  placeName = '',
  text = '',
  muted = false,
}) {
  return (
    <aside className="learn-card passage-paper" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <span className="small-label" style={{ color: '#6a3cf0' }}>
          {badge} {placeName ? `· ${placeName}` : ''}
        </span>
        {text && <ReadAloudButton text={text} muted={muted} label="Listen" style="passage" />}
      </div>

      <h3 className="lesson-heading" style={{ fontSize: 20, marginBottom: 10 }}>
        {title}
      </h3>

      <p className="passage-body" style={{ margin: 0, whiteSpace: 'pre-line' }}>
        {text}
      </p>
    </aside>
  );
}
