import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, Star } from 'lucide-react';
import AudioPlayer from '../AudioPlayer/AudioPlayer.jsx';
import FeedbackPanel from '../FeedbackPanel.jsx';
import { OwlCompanionBar } from '../OwlMascot/OwlMascot.jsx';
import {
  ArrangeOrderWidget,
  ChoiceWidget,
  DragDropWidget,
  FillBlankWidget,
  MatchPairsWidget,
  SentenceBuilderWidget,
  SpeakingRecordWidget,
} from '../Games/ActivityWidgets.jsx';
import { pickPositiveFeedback, pickRetryFeedback } from '../../utils/scoring.js';
import { playAudioEntry, stopAllAudio } from '../../services/audioService.js';
import SmoothImage from '../SmoothImage.jsx';

export default function PracticeActivityView({
  lesson,
  solvedMap = {},
  muted = false,
  onMarkSolved,
  onNextLesson,
  onFinishModule,
  isLastLesson = false,
}) {
  const activities = lesson.practice || [];
  const [actIdx, setActIdx] = useState(0);
  const [status, setStatus] = useState(null); // null | 'correct' | 'retry'
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const current = activities[actIdx] || activities[0];

  useEffect(() => {
    setActIdx(0);
    setStatus(null);
    setFeedbackMsg('');
    setShowHint(false);
    setResetTick((n) => n + 1);
    stopAllAudio();
  }, [lesson.id]);

  if (!current) return null;

  const goActivity = (idx) => {
    stopAllAudio();
    setActIdx(idx);
    setStatus(null);
    setFeedbackMsg('');
    setShowHint(false);
    setResetTick((n) => n + 1);
  };

  const handleSuccess = () => {
    setStatus('correct');
    setFeedbackMsg(current.explanation || pickPositiveFeedback());
    setShowHint(false);
    onMarkSolved && onMarkSolved(current.id, activities.length, current.sticker || '');
    playAudioEntry({ text: pickPositiveFeedback(), style: 'celebration', voiceRole: 'owl', muted, isUserGesture: true });
  };

  const handleRetry = () => {
    setStatus('retry');
    setFeedbackMsg(pickRetryFeedback());
    playAudioEntry({ text: "Good try! Let's try again.", style: 'encouragement', voiceRole: 'owl', muted, isUserGesture: true });
  };

  const solvedCount = activities.filter((a) => Boolean(solvedMap[a.id])).length;
  const allSolved = solvedCount === activities.length;
  const isCurrentSolved = Boolean(solvedMap[current.id]) || status === 'correct';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Activity Progress Strip */}
      <div className="learn-card" style={{ padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase' }}>
              Phase 3 · Interactive Practice ({activities.length} Challenges)
            </div>
            <h2 style={{ fontSize: 21, fontWeight: 800 }}>
              Activity {actIdx + 1}: {current.title}
            </h2>
          </div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 13px',
              borderRadius: 999,
              background: 'var(--color-accent-soft)',
              color: '#92400e',
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            <Star size={15} fill="#ffc83d" color="#d97706" /> {solvedCount} / {activities.length} Stars
          </span>
        </div>

        <div className="practice-tab-strip">
          {activities.map((a, i) => {
            const done = Boolean(solvedMap[a.id]);
            const active = i === actIdx;
            return (
              <button
                key={a.id}
                type="button"
                className="btn-outline"
                onClick={() => goActivity(i)}
                style={{
                  minHeight: 38,
                  padding: '4px 12px',
                  fontSize: 13.5,
                  borderColor: active ? lesson.color : done ? '#86efac' : undefined,
                  background: active ? lesson.color : done ? '#ecfdf5' : '#ffffff',
                  color: active ? '#fff' : done ? '#1b7f3b' : undefined,
                }}
              >
                {i + 1} {done ? '✓' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pip Companion Reaction */}
      <OwlCompanionBar
        mood={status === 'correct' || isCurrentSolved ? 'celebrating' : status === 'retry' ? 'encouraging' : lesson.topicId === 'speaking' ? 'excited' : 'listening'}
        message={
          status === 'correct'
            ? feedbackMsg
            : status === 'retry'
            ? feedbackMsg
            : current.instruction || current.prompt
        }
        muted={muted}
        resetKey={`${lesson.id}-${current.id}`}
        showAudioButton={true}
        accentColor={lesson.color}
      />

      {/* Active Challenge Card */}
      <div className="game-stage-card" style={{ borderColor: `${lesson.color}40` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', marginBottom: 4 }}>
              {current.type.replace('-', ' ')}
            </div>
            <p style={{ fontSize: 18, fontWeight: 800, color: 'var(--color-ink)', margin: 0 }}>
              {current.prompt}
            </p>
          </div>
          {current.hint && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => setShowHint((v) => !v)}
              style={{ minHeight: 38, fontSize: 13.5, padding: '4px 12px' }}
            >
              <Lightbulb size={15} color="#b45309" /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}
        </div>

        {/* Optional Picture Preview for Picture-Based Activities */}
        {current.image && (
          <div style={{ maxWidth: 520, width: '100%', aspectRatio: '16 / 9', borderRadius: 16, overflow: 'hidden', border: '2px solid var(--color-line)', background: '#ede9fe' }}>
            <SmoothImage
              src={current.image}
              alt={current.title}
              loading="lazy"
              decoding="async"
              objectPosition="center 30%"
            />
          </div>
        )}

        {/* Audio Player when activity has spoken audio (and isn't already using SpeakingRecorder's built-in model button) */}
        {(current.audioScript || current.audioTurns) && current.type !== 'speaking-record' && (
          <AudioPlayer
            label={current.audioLabel || 'Listen Carefully'}
            text={current.audioScript}
            turns={current.audioTurns}
            voiceRole={current.voiceRole || 'narrator'}
            style={current.voiceStyle || 'narration'}
            rate={current.rate}
            muted={muted}
            accentColor={lesson.color}
          />
        )}

        {showHint && current.hint && (
          <FeedbackPanel status="hint" hint={current.hint} />
        )}

        {/* Widget Switch */}
        {(current.type === 'multiple-choice' ||
          current.type === 'listen-select' ||
          current.type === 'true-false' ||
          current.type === 'picture-spot') && (
          <ChoiceWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'match-pairs' && (
          <MatchPairsWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'arrange-order' && (
          <ArrangeOrderWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'drag-drop' && (
          <DragDropWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'fill-blank' && (
          <FillBlankWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'sentence-builder' && (
          <SentenceBuilderWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            solved={isCurrentSolved}
            accentColor={lesson.color}
            onSuccess={handleSuccess}
            onRetry={handleRetry}
          />
        )}

        {current.type === 'speaking-record' && (
          <SpeakingRecordWidget
            key={`${current.id}-${resetTick}`}
            activity={current}
            muted={muted}
            accentColor={lesson.color}
            resetTrigger={resetTick}
            onSuccess={handleSuccess}
          />
        )}

        {isCurrentSolved && current.type !== 'speaking-record' && (
          <FeedbackPanel
            status="correct"
            title="Great job! Star earned ⭐"
            message={current.explanation || 'Wonderful effort!'}
          />
        )}

        {status === 'retry' && !isCurrentSolved && (
          <FeedbackPanel status="retry" message={feedbackMsg} />
        )}

        {/* Navigation Between Activities */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 8, borderTop: '1px solid var(--color-line)' }}>
          <button
            type="button"
            className="btn-outline"
            disabled={actIdx === 0}
            onClick={() => goActivity(actIdx - 1)}
            style={{ minHeight: 44 }}
          >
            <ArrowLeft size={16} /> Previous
          </button>

          {actIdx + 1 < activities.length ? (
            <button
              type="button"
              className="btn-main"
              onClick={() => goActivity(actIdx + 1)}
              style={{ minHeight: 44, background: lesson.color, boxShadow: 'none' }}
            >
              Next Activity <ArrowRight size={16} />
            </button>
          ) : (
            <button
              type="button"
              className="btn-main"
              onClick={() => (isLastLesson ? onFinishModule() : onNextLesson())}
              style={{ minHeight: 44, background: '#0f766e', boxShadow: 'none' }}
            >
              {isLastLesson ? 'Final Challenge' : 'Next Lesson'} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Lesson Completion Banner */}
      {allSolved && (
        <div
          className="learn-card"
          style={{
            padding: 20,
            background: 'linear-gradient(135deg, #ecfdf5 0%, #fffbeb 100%)',
            borderColor: '#86efac',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <CheckCircle2 size={32} color="#1b7f3b" />
            <div>
              <div style={{ fontWeight: 800, fontSize: 19, color: '#14532d' }}>
                Lesson {lesson.num} Complete! Badge Unlocked: {lesson.badgeTitle}
              </div>
              <div style={{ fontSize: 14.5, color: '#166534' }}>
                You earned all {activities.length} stars in “{lesson.title}”!
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn-main" onClick={isLastLesson ? onFinishModule : onNextLesson} style={{ background: '#0f766e', boxShadow: 'none' }}>
              {isLastLesson ? 'Go to Final Challenge' : 'Continue to Next Lesson'} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
