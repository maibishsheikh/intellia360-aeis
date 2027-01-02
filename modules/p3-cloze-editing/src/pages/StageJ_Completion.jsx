import React, { useEffect, useMemo } from 'react';
import { Award, Home, Printer, RotateCcw } from 'lucide-react';
import ReadingMascot from '../components/ReadingMascot.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { SUBTOPICS } from '../data/subtopics.js';
import { PRACTICE_QUESTIONS } from '../data/practiceBank.js';
import { speakSequence, stopAudio } from '../utils/audio.js';

const CELEBRATION_SPEECH =
  'Hooray! You completed Intellia360 AEIS Primary 3 English: Cloze, Editing and Language Application! Pip is so proud of your sharp eyes and steady effort!';

export default function StageJ_Completion({
  completedLessons = [],
  gameStars = {},
  practiceSolvedCount = 0,
  assessmentScore,
  muted,
  onReplay,
  onGoHome,
}) {
  const confettiBits = useMemo(
    () => [
      { left: '8%', color: '#6a3cf0', delay: '0s' },
      { left: '19%', color: '#ffc83d', delay: '0.3s' },
      { left: '34%', color: '#0f766e', delay: '0.6s' },
      { left: '52%', color: '#f97316', delay: '0.2s' },
      { left: '68%', color: '#6a3cf0', delay: '0.7s' },
      { left: '81%', color: '#1b7f3b', delay: '0.4s' },
      { left: '92%', color: '#ffc83d', delay: '0.1s' },
    ],
    []
  );

  const totalStars = Object.values(gameStars).reduce((acc, s) => acc + (s || 0), 0);

  useEffect(() => {
    speakSequence(
      [
        {
          text: CELEBRATION_SPEECH,
          style: 'celebration',
          pauseAfter: 450,
        },
        {
          text: `You completed ${completedLessons.length} out of ${SUBTOPICS.length} lessons with ${totalStars} stars, and solved ${practiceSolvedCount} practise questions!`,
          style: 'statement',
          pauseAfter: 0,
        },
      ],
      { muted, dedupeKey: `completion-${completedLessons.length}-${totalStars}` }
    );
    return () => stopAudio();
  }, [completedLessons.length, totalStars, practiceSolvedCount, muted]);

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative' }}>
      <style>{`
        @keyframes aeisFall {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 0.95; }
          100% { transform: translateY(230px) rotate(220deg); opacity: 0; }
        }
      `}</style>

      <div className="learn-card" style={{ padding: 28, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          {confettiBits.map((c, idx) => (
            <span
              key={idx}
              style={{
                position: 'absolute',
                top: 0,
                left: c.left,
                width: 10,
                height: 16,
                borderRadius: 4,
                background: c.color,
                animation: `aeisFall 3.2s linear ${c.delay} infinite`,
              }}
            />
          ))}
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <ReadingMascot mood="celebrating" size={102} />
          </div>

          <span className="pill-badge" style={{ background: '#fff7d6', color: '#78350f', marginBottom: 10 }}>
            <Award size={16} /> AEIS PRIMARY 3 MODULE F CHAMPION
          </span>

          <h1 className="screen-title" style={{ marginBottom: 8 }}>
            Amazing Effort, Language Detective!
          </h1>
          <p style={{ fontSize: 18.5, color: 'var(--color-muted)', maxWidth: 560, margin: '0 auto 14px' }}>
            You explored all {SUBTOPICS.length} Cloze, Editing &amp; Language Application areas with Singapore stories and games.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
            <ReadAloudButton text={CELEBRATION_SPEECH} muted={muted} label="Hear Pip's Congratulations" style="celebration" />
          </div>

          <div className="grid-3" style={{ gap: 12, marginBottom: 20 }}>
            <div style={{ padding: 14, borderRadius: 16, background: '#f5f2ff', border: '1.5px solid #ddd6f3' }}>
              <div className="small-label" style={{ color: '#6a3cf0' }}>Tasks &amp; Stars</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {completedLessons.length} / {SUBTOPICS.length} ({totalStars}★)
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 16, background: '#f0fbf8', border: '1.5px solid #bfe6da' }}>
              <div className="small-label" style={{ color: '#0f766e' }}>Practise Questions</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {practiceSolvedCount} / {PRACTICE_QUESTIONS.length}
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 16, background: '#fff8ea', border: '1.5px solid #f0ddb8' }}>
              <div className="small-label" style={{ color: '#b45309' }}>Mock Exam Score</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {assessmentScore ? `${assessmentScore.correct}/${assessmentScore.total} (${assessmentScore.percentage}%)` : 'Ready!'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={() => window.print()}>
              <Printer size={16} /> Print Certificate
            </button>
            <button type="button" className="btn-outline" onClick={onReplay}>
              <RotateCcw size={16} /> Practise Again
            </button>
            <button type="button" className="btn-main" onClick={onGoHome}>
              <Home size={17} /> Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
