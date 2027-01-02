import React from 'react';
import { CheckCircle2, Lightbulb } from 'lucide-react';

export default function FeedbackPanel({ status, title, message, hint }) {
  if (!status && !hint) return null;
  const isSuccess = status === 'correct';

  return (
    <div
      className={`feedback-panel ${isSuccess ? 'is-success' : 'is-retry'}`}
      role="status"
      aria-live="polite"
    >
      {isSuccess ? (
        <CheckCircle2 size={21} color="#1B7F3B" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      ) : (
        <Lightbulb size={21} color="#B45309" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      )}
      <div>
        <div style={{ fontWeight: 800, marginBottom: 2 }}>
          {title || (isSuccess ? 'Wonderful effort! That is correct!' : status === 'retry' ? "Good try! Let's try again." : 'Hint')}
        </div>
        {message && <div>{message}</div>}
        {hint && <div style={{ marginTop: 4, fontWeight: 700 }}>Hint: {hint}</div>}
      </div>
    </div>
  );
}
