import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { LESSON_PHASES } from '../../utils/storage.js';
import { LESSONS } from '../../data/lessons.js';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import IntroMiniGame from '../../components/Games/IntroMiniGame.jsx';
import StoryPlayer from '../../components/InteractiveActivities/StoryPlayer.jsx';
import PracticeActivityView from '../../components/InteractiveActivities/PracticeActivityView.jsx';
import { stopAllAudio } from '../../services/audioService.js';
import SmoothImage from '../../components/SmoothImage.jsx';

const PHASE_ICONS = {
  introduction: BookOpen,
  story: Play,
  practice: Sparkles,
};

export default function LessonPlayer({
  lesson,
  lessonProgress,
  muted,
  onGoPhase,
  onOpenLesson,
  onMarkIntroDone,
  onMarkStoryDone,
  onMarkActivitySolved,
  onBackToLessons,
  onOpenFinale,
}) {
  const currentPhase = lessonProgress.currentPhase || 'introduction';
  const completedPhases = lessonProgress.completedPhases || [];
  const [warmupMood, setWarmupMood] = useState('happy');
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    setWarmupMood('happy');
    setImgErr(false);
    // Selective preload: warm ONLY this lesson's first story scene when opened
    const firstSceneImg = lesson.story?.scenes?.[0]?.image;
    if (firstSceneImg && typeof Image !== 'undefined') {
      const pre = new Image();
      pre.src = firstSceneImg;
    }
  }, [lesson.id]);

  const lessonIdx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = lessonIdx >= 0 && lessonIdx + 1 < LESSONS.length ? LESSONS[lessonIdx + 1] : null;
  const solvedCount = (lesson.practice || []).filter(
    (a) => Boolean((lessonProgress.practiceSolved || {})[a.id])
  ).length;

  const switchPhase = (phaseId, markCurDone = false) => {
    stopAllAudio();
    onGoPhase(lesson.id, phaseId, markCurDone ? currentPhase : null);
  };

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Breadcrumb + 3-Phase Stepper */}
      <div className="learn-card" style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-outline"
              onClick={onBackToLessons}
              style={{ minHeight: 38, padding: '4px 11px', fontSize: 13.5 }}
            >
              <ArrowLeft size={14} /> All Lessons
            </button>
            <div style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--color-ink)' }}>
              <span style={{ color: lesson.color }}>Lesson {lesson.num}:</span> {lesson.title}
            </div>
          </div>

          <span style={{ fontSize: 13.5, fontWeight: 800, color: lesson.color }}>
            {lesson.topicId === 'listening' ? '🎧 Listening' : '🎤 Speaking'} · Stars: {solvedCount}/{lesson.practice.length}
          </span>
        </div>

        <div className="lesson-stepper-tabs" role="tablist" aria-label="Lesson phases">
          {LESSON_PHASES.map((p) => {
            const Icon = PHASE_ICONS[p.id];
            const isAct = currentPhase === p.id;
            const isDone = completedPhases.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isAct}
                onClick={() => switchPhase(p.id, false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  minHeight: 46,
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: isAct ? `2px solid ${lesson.color}` : isDone ? '1.5px solid #86efac' : '1.5px solid var(--color-line)',
                  background: isAct ? lesson.color : isDone ? '#ecfdf5' : '#ffffff',
                  color: isAct ? '#ffffff' : isDone ? '#1b7f3b' : 'var(--color-ink)',
                  fontWeight: 800,
                  fontSize: 14.5,
                  cursor: 'pointer',
                }}
              >
                <Icon size={15} />
                <span>{p.num}. {p.label} {isDone && !isAct ? '✓' : ''}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PHASE 1: INTRODUCTION */}
      {currentPhase === 'introduction' && (
        <div className="learn-card" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span style={{ fontSize: 12, fontWeight: 800, color: lesson.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Phase 1 · Introduction &amp; Warm-Up Game
              </span>
              <h2 className="lesson-heading" style={{ margin: 0 }}>{lesson.title}</h2>
            </div>
            <button
              type="button"
              className="btn-main"
              onClick={() => {
                onMarkIntroDone(lesson.id);
                switchPhase('story', true);
              }}
              style={{ minHeight: 44, background: lesson.color, boxShadow: 'none' }}
            >
              <Play size={15} fill="currentColor" /> Start Story <ArrowRight size={15} />
            </button>
          </div>

          <OwlCompanionBar
            mood={warmupMood === 'done' || warmupMood === 'correct' ? 'celebrating' : warmupMood === 'retry' ? 'encouraging' : 'happy'}
            message={lesson.introduction.welcomeText}
            autoPlay={true}
            muted={muted}
            resetKey={`intro-${lesson.id}`}
            accentColor={lesson.color}
          />

          <div className="intro-hero-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  borderRadius: 20,
                  padding: 4,
                  background: `linear-gradient(135deg, ${lesson.color}66, #ffc83d88, #0f766e66)`,
                  boxShadow: '0 12px 26px -12px rgba(42,15,99,0.22)',
                }}
              >
                <div style={{ borderRadius: 16, overflow: 'hidden', background: '#ede9fe', height: 220 }}>
                  <SmoothImage
                    src={lesson.image}
                    alt={`${lesson.title} preview`}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    objectPosition="center 32%"
                    fallback={<div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${lesson.color}, #2a0f63)` }} />}
                  />
                </div>
              </div>

              <div
                style={{
                  padding: 15,
                  borderRadius: 16,
                  background: 'var(--color-cream)',
                  border: '1.5px solid var(--color-warm-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 16, color: lesson.color }}>
                  {lesson.introduction.conceptTitle}
                </div>
                <p style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--color-ink)', margin: 0 }}>
                  {lesson.introduction.conceptSummary}
                </p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {lesson.introduction.tips.map((tip) => (
                    <span
                      key={tip}
                      style={{
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: '#fff',
                        border: `1.5px solid ${lesson.color}30`,
                        fontSize: 12.5,
                        fontWeight: 800,
                      }}
                    >
                      {tip}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 4 }}>
                  {lesson.objectives.map((obj) => (
                    <div key={obj} style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
                      <CheckCircle2 size={15} color={lesson.color} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <IntroMiniGame
              lesson={lesson}
              muted={muted}
              onStatusChange={(s) => setWarmupMood(s)}
              onComplete={() => onMarkIntroDone(lesson.id)}
              onContinue={() => {
                onMarkIntroDone(lesson.id);
                switchPhase('story', true);
              }}
            />
          </div>
        </div>
      )}

      {/* PHASE 2: STORY */}
      {currentPhase === 'story' && (
        <StoryPlayer
          lesson={lesson}
          muted={muted}
          onMarkStoryDone={() => onMarkStoryDone(lesson.id)}
          onGoPractice={() => switchPhase('practice', true)}
        />
      )}

      {/* PHASE 3: PRACTICE */}
      {currentPhase === 'practice' && (
        <PracticeActivityView
          lesson={lesson}
          solvedMap={lessonProgress.practiceSolved || {}}
          muted={muted}
          isLastLesson={!nextLesson}
          onMarkSolved={(actId, total, sticker) =>
            onMarkActivitySolved(lesson.id, actId, total, sticker)
          }
          onNextLesson={() => {
            if (nextLesson) onOpenLesson(nextLesson.id, 'introduction');
          }}
          onFinishModule={onOpenFinale}
        />
      )}
    </div>
  );
}
