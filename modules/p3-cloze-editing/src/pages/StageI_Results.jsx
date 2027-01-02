import React, { useEffect } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, RefreshCw } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { getResultBand, summarizeStrengths } from '../utils/scoring.js';
import { SUBTOPICS } from '../data/subtopics.js';
import { ASSESSMENT_ITEMS } from '../data/assessment.js';
import { speakSequence, stopAudio } from '../utils/audio.js';

export default function StageI_Results({
  assessmentScore,
  muted,
  onRetryAssessment,
  onReviewLessons,
  onGoCompletion,
}) {
  const scoreData = assessmentScore || { correct: 0, total: 10, percentage: 0, results: [] };
  const band = getResultBand(scoreData.percentage);
  const { strong, review } = summarizeStrengths(scoreData.results, SUBTOPICS);

  const summarySpeech = `${band.label}! You scored ${scoreData.correct} out of ${scoreData.total}, which is ${scoreData.percentage} percent. ${band.message}`;

  useEffect(() => {
    speakSequence(
      [
        {
          text: `${band.label}! You scored ${scoreData.correct} out of ${scoreData.total}, which is ${scoreData.percentage} percent.`,
          style: 'celebration',
          pauseAfter: 420,
        },
        {
          text: band.message,
          style: 'instruction',
          pauseAfter: 420,
        },
        {
          text: strong.length
            ? `Your strengths: ${strong.join(', ')}.`
            : 'Great effort trying every single question!',
          style: 'statement',
          pauseAfter: 400,
        },
        {
          text: review.length
            ? `Topics to review next: ${review.map((r) => r.shortTitle).join(', ')}.`
            : 'Nothing missed! Awesome careful checking!',
          style: 'instruction',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `results-${scoreData.correct}-${scoreData.total}` }
    );
    return () => stopAudio();
  }, [scoreData.correct, scoreData.total, scoreData.percentage, muted]);

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="learn-card" style={{ padding: 24, textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
          <ReadingMascot mood={scoreData.percentage >= 60 ? 'celebrating' : 'encouraging'} size={86} />
        </div>
        <h2 className="screen-title" style={{ marginBottom: 6 }}>
          {band.badge} {band.label}
        </h2>
        <div style={{ fontSize: 32, fontWeight: 800, color: '#6a3cf0', marginBottom: 6 }}>
          {scoreData.correct} / {scoreData.total} ({scoreData.percentage}%)
        </div>
        <p style={{ fontSize: 18, color: 'var(--color-muted)', maxWidth: 560, margin: '0 auto 12px' }}>
          {band.message}
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <ReadAloudButton text={summarySpeech} muted={muted} label="Hear Your Results" style="celebration" />
        </div>

        <div className="grid-2" style={{ textAlign: 'left', gap: 12, marginBottom: 16 }}>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--color-success-bg)', border: '1.5px solid var(--color-success)' }}>
            <strong style={{ color: '#14532d' }}>Strengths:</strong>
            <div style={{ fontSize: 15.5, marginTop: 4 }}>
              {strong.length ? strong.join(', ') : 'You tried every single Module F question!'}
            </div>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--color-retry-bg)', border: '1.5px solid var(--color-retry)' }}>
            <strong style={{ color: '#78350f' }}>Next to Practise:</strong>
            <div style={{ fontSize: 15.5, marginTop: 4 }}>
              {review.length ? review.map((r) => r.shortTitle).join(', ') : 'Nothing missed — awesome careful checking!'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-outline" onClick={onReviewLessons}>
            <BookOpen size={16} /> Review Tasks
          </button>
          <button type="button" className="btn-outline" onClick={onRetryAssessment}>
            <RefreshCw size={16} /> Try Mock Exam Again
          </button>
          <button type="button" className="btn-main" onClick={onGoCompletion}>
            <span>Claim Module F Badge</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      {/* Item-by-Item Learning Review */}
      <div className="learn-card" style={{ padding: 20 }}>
        <h3 className="lesson-heading" style={{ fontSize: 21, marginBottom: 12 }}>
          Answer Check &amp; Rule Explanations
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {ASSESSMENT_ITEMS.map((q, idx) => {
            const r = scoreData.results.find((res) => res.questionId === q.id);
            const ok = r?.isCorrect;
            const correctText = q.options.find((o) => o.id === q.correctOptionId)?.text;
            const studentText = q.options.find((o) => o.id === r?.studentAnswer)?.text || 'No answer';

            return (
              <div
                key={q.id}
                style={{
                  padding: 14,
                  borderRadius: 14,
                  background: ok ? 'var(--color-success-bg)' : 'var(--color-retry-bg)',
                  border: `1.5px solid ${ok ? 'var(--color-success)' : 'var(--color-retry)'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, marginBottom: 4 }}>
                  {ok ? <CheckCircle2 size={18} color="#1b7f3b" /> : <span>🔎</span>}
                  <span>Question {idx + 1}: {q.question}</span>
                </div>
                <div style={{ fontSize: 15.5 }}>
                  <strong>Your pick:</strong> {studentText} {!ok && <>· <strong>Best answer:</strong> {correctText}</>}
                </div>
                <div style={{ fontSize: 15, color: '#1b1238', marginTop: 4 }}>
                  <strong>Why:</strong> {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
