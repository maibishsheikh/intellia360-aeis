import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Gamepad2,
} from 'lucide-react';
import { SUBTOPICS } from '../data/subtopics.js';
import { GUIDED_LESSONS } from '../data/lessons.js';
import LessonCharacter, { getLessonCharacter } from '../components/LessonCharacter.jsx';
import { TOPIC_CANDY_STYLES } from '../components/TopicGlossyIcon.jsx';
import ModuleFGamePlayer from '../components/ModuleFGamePlayer.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import ReadAloudButton from '../components/ReadAloudButton.jsx';
import { playOnTap, speakRightWrong, speakSequence, stopAudio } from '../utils/audio.js';

export default function StageD_GuidedLessons({
  activeTopicId,
  onSelectTopicId,
  completedLessons = [],
  gameStars = {},
  muted,
  onMarkLessonComplete,
  onMarkGameComplete,
  onGoFullPractice,
  onGoMockExam,
}) {
  const [innerStep, setInnerStep] = useState('intro'); // 'intro' | 'game'
  const [activeToolIdx, setActiveToolIdx] = useState(null);
  const [warmPick, setWarmPick] = useState('');
  const [warmSolved, setWarmSolved] = useState(false);
  const [warmStatus, setWarmStatus] = useState(null);

  const selectedTopic = useMemo(
    () => SUBTOPICS.find((t) => t.id === activeTopicId) || null,
    [activeTopicId]
  );

  const selectedLesson = useMemo(
    () => GUIDED_LESSONS.find((l) => l.subtopicId === activeTopicId) || null,
    [activeTopicId]
  );

  useEffect(() => {
    stopAudio();
    setInnerStep('intro');
    setActiveToolIdx(null);
    setWarmPick('');
    setWarmSolved(false);
    setWarmStatus(null);
  }, [activeTopicId]);

  useEffect(() => {
    if (!selectedTopic || !selectedLesson) {
      speakSequence(
        [
          {
            text: 'All Lessons. Choose any of the 10 lessons below to learn the rule and play its interactive mission!',
            style: 'instruction',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: 'lessons-dashboard' }
      );
      return () => stopAudio();
    }

    if (innerStep === 'intro') {
      speakSequence(
        [
          {
            text: `Welcome to Lesson ${selectedTopic.num}: ${selectedLesson.title}!`,
            style: 'statement',
            pauseAfter: 450,
          },
          {
            text: selectedLesson.explanation,
            style: 'instruction',
            pauseAfter: 450,
          },
          {
            text: `Your goal: ${selectedTopic.objective}`,
            style: 'statement',
            pauseAfter: 400,
          },
          {
            text: `Tap the yellow rule clues to hear helpful tips, try the warm-up example, or click Play ${selectedTopic.gameName} when you are ready!`,
            style: 'instruction',
            pauseAfter: 0,
          },
        ],
        { muted, dedupeKey: `les-intro-${selectedTopic.id}` }
      );
    }

    return () => stopAudio();
  }, [selectedTopic?.id, selectedLesson?.subtopicId, innerStep, muted]);

  const handleOpenTopic = (subId) => {
    const topic = SUBTOPICS.find((t) => t.id === subId);
    const les = GUIDED_LESSONS.find((l) => l.subtopicId === subId);
    if (!topic || !les) return;
    onSelectTopicId(subId);
  };

  // ======================================================
  // VIEW 1: ALL 10 MODULE F LESSON CARDS
  // ======================================================
  if (!selectedTopic || !selectedLesson) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h2 className="lesson-heading" style={{ margin: 0 }}>Module F Lessons</h2>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: '#ffffff',
                border: '1.5px solid var(--color-line)',
                fontSize: 13.5,
                fontWeight: 800,
                color: 'var(--color-royal)',
              }}
            >
              {completedLessons.length} / {SUBTOPICS.length} Completed
            </span>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={onGoFullPractice} style={{ minHeight: 42, padding: '6px 14px', fontSize: 14.5 }}>
              <BookOpen size={16} /> Exam Practise
            </button>
            <button type="button" className="btn-main" onClick={onGoMockExam} style={{ minHeight: 42, padding: '8px 18px', fontSize: 15 }}>
              <ClipboardCheck size={16} /> Mock Exam
            </button>
          </div>
        </div>

        <div className="grid-3">
          {SUBTOPICS.map((topic) => {
            const isDone = completedLessons.includes(topic.id);
            const stars = gameStars[topic.id] || 0;
            const candy = TOPIC_CANDY_STYLES[topic.num] || TOPIC_CANDY_STYLES[1];

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleOpenTopic(topic.id)}
                className="learn-card learn-card--interactive"
                style={{
                  textAlign: 'left',
                  padding: 0,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  border: isDone ? '2.5px solid #1b7f3b' : `2px solid ${candy.border}`,
                  boxShadow: '0 14px 28px -14px rgba(42, 15, 99, 0.22)',
                }}
              >
                <div
                  className="p3-lesson-card-img-wrap"
                  style={{
                    background: candy.bg,
                    borderBottom: `2.5px solid ${candy.border}88`,
                  }}
                >
                  <img
                    src={topic.imagePath}
                    alt={`${topic.title} at ${topic.placeName}`}
                    loading="eager"
                    decoding="sync"
                    fetchPriority={topic.num <= 6 ? 'high' : 'auto'}
                    style={{
                      display: 'block',
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: -36,
                      left: '-8%',
                      width: '116%',
                      height: 82,
                      background: 'linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 60%, rgba(255,255,255,0) 100%)',
                      borderRadius: '50%',
                      pointerEvents: 'none',
                    }}
                  />

                  <div style={{ position: 'absolute', top: 10, left: 10, right: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        padding: '4px 11px',
                        borderRadius: 999,
                        background: candy.badge,
                        color: '#ffffff',
                        fontSize: 12,
                        fontWeight: 800,
                        boxShadow: '0 4px 10px -2px rgba(0,0,0,0.22)',
                      }}
                    >
                      Lesson {topic.num}
                    </span>
                    {isDone && (
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: '#1b7f3b',
                          color: '#ffffff',
                          fontSize: 12,
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        }}
                      >
                        <CheckCircle2 size={12} /> Done
                      </span>
                    )}
                  </div>

                  <span
                    style={{
                      position: 'absolute',
                      right: 10,
                      bottom: 10,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'rgba(255, 255, 255, 0.94)',
                      color: '#1b1238',
                      fontSize: 11.5,
                      fontWeight: 800,
                      boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
                    }}
                  >
                    🎮 {topic.gameName}{stars > 0 ? ` · ${stars}★` : ''}
                  </span>
                </div>

                <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 10, width: '100%' }}>
                  <div>
                    <h3 style={{ fontSize: 17.5, fontWeight: 800, color: 'var(--color-ink)', lineHeight: 1.3, marginBottom: 4 }}>
                      {topic.icon} {topic.shortTitle}
                    </h3>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--color-muted)' }}>
                      📍 {topic.placeName} · {topic.code}
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, color: 'var(--color-muted)', marginBottom: 5 }}>
                      <span>Game Stars: {stars}/3 ★</span>
                      <span style={{ color: topic.color }}>Open Lesson →</span>
                    </div>
                    <ProgressBar value={isDone ? 100 : (stars / 3) * 100} color={topic.color} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ======================================================
  // VIEW 2: INSIDE AN ACTIVE MODULE F LESSON (2 STEPS)
  // ======================================================
  const currentIdx = SUBTOPICS.findIndex((t) => t.id === selectedTopic.id);
  const nextTopic = SUBTOPICS[currentIdx + 1] || null;
  const lessonDone = completedLessons.includes(selectedTopic.id);
  const earnedStars = gameStars[selectedTopic.id] || 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Clean 2-Step Lesson Stepper: 1. Introduction & 2. Game Simulation */}
      <div className="learn-card" style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn-outline" onClick={() => onSelectTopicId(null)} style={{ minHeight: 38, padding: '5px 12px', fontSize: 14 }}>
              <ArrowLeft size={15} /> All Lessons
            </button>
            <span style={{ fontWeight: 800, fontSize: 18, color: '#2a0f63' }}>
              {selectedTopic.icon} Lesson {selectedTopic.num}: {selectedTopic.title}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13.5, fontWeight: 800, color: '#b45309' }}>
              Game Stars: {earnedStars}/3 ★
            </span>
            {lessonDone && (
              <span style={{ padding: '3px 10px', borderRadius: 999, background: '#e8f9ee', color: '#1b7f3b', fontSize: 13, fontWeight: 800 }}>
                ✓ Lesson Complete
              </span>
            )}
          </div>
        </div>

        <div className="grid-2" style={{ gap: 10 }}>
          <button
            type="button"
            className={`stage-pill ${innerStep === 'intro' ? 'is-active' : ''}`}
            onClick={() => setInnerStep('intro')}
            style={{ justifyContent: 'center' }}
          >
            <BookOpen size={15} /> 1. Introduction
          </button>
          <button
            type="button"
            className={`stage-pill ${innerStep === 'game' ? 'is-active' : (earnedStars > 0 ? 'is-done' : '')}`}
            onClick={() => setInnerStep('game')}
            style={{ justifyContent: 'center' }}
          >
            <Gamepad2 size={15} /> 2. {selectedTopic.gameName}
          </button>
        </div>
      </div>

      {/* STEP 1: SIMPLE CHARACTER-LED INTRODUCTION */}
      {innerStep === 'intro' && (() => {
        const charInfo = getLessonCharacter(selectedTopic.num);
        const bubbleText =
          activeToolIdx !== null && selectedLesson.ruleDetails?.[activeToolIdx]
            ? selectedLesson.ruleDetails[activeToolIdx]
            : selectedLesson.explanation;

        return (
          <div className="learn-card p3-lesson-intro-card">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 230px) 1fr',
                gap: 28,
                alignItems: 'center',
              }}
              className="intro-character-layout"
            >
              <div style={{ textAlign: 'center' }}>
                <LessonCharacter lessonNum={selectedTopic.num} celebrate={warmSolved} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div
                  style={{
                    position: 'relative',
                    padding: '18px 20px',
                    borderRadius: 18,
                    border: '2px solid #2563eb',
                    background: '#ffffff',
                    boxShadow: '0 6px 18px -10px rgba(37, 99, 235, 0.25)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: -10,
                      top: 32,
                      width: 16,
                      height: 16,
                      background: '#ffffff',
                      borderLeft: '2px solid #2563eb',
                      borderBottom: '2px solid #2563eb',
                      transform: 'rotate(45deg)',
                    }}
                  />
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#2563eb', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6 }}>
                    {charInfo.name} · LESSON {selectedTopic.num}
                  </div>
                  <p style={{ margin: '0 0 12px', fontSize: 18.5, fontWeight: 700, color: '#1b1238', lineHeight: 1.5 }}>
                    {bubbleText}
                  </p>
                  <ReadAloudButton
                    text={activeToolIdx !== null ? bubbleText : `${selectedLesson.title}. ${bubbleText}`}
                    muted={muted}
                    label="Listen"
                    style="instruction"
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {selectedLesson.kidRuleChips.map((chip, idx) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => {
                        setActiveToolIdx(idx);
                        const tip = selectedLesson.ruleDetails?.[idx] || chip;
                        playOnTap(tip, { muted, style: 'instruction' });
                      }}
                      style={{
                        padding: '8px 14px',
                        borderRadius: 999,
                        border: activeToolIdx === idx ? '1.5px solid #d97706' : '1px solid #f4dfb4',
                        background: activeToolIdx === idx ? '#ffefc2' : '#fff4d6',
                        color: '#92400e',
                        fontWeight: 800,
                        fontSize: 14,
                        cursor: 'pointer',
                        transition: 'all 150ms ease',
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {selectedLesson.warmUp && (
                  <div
                    style={{
                      padding: '12px 16px',
                      borderRadius: 12,
                      background: warmSolved ? '#ecfdf5' : '#f7f4ec',
                      border: warmSolved ? '1.5px solid #1b7f3b' : '1px solid #ede5d4',
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#1b1238',
                      lineHeight: 1.5,
                    }}
                  >
                    <strong>Try Example:</strong>{' '}
                    <span>
                      {selectedLesson.warmUp.promptBefore}{' '}
                      <span
                        style={{
                          padding: '1px 9px',
                          borderRadius: 7,
                          background: warmSolved ? '#d1fae5' : '#ede7ff',
                          color: warmSolved ? '#14532d' : '#6a3cf0',
                          fontWeight: 800,
                        }}
                      >
                        {warmSolved
                          ? selectedLesson.warmUp.options.find((o) => o.id === selectedLesson.warmUp.correctId)?.text
                          : '_____'}
                      </span>{' '}
                      {selectedLesson.warmUp.promptAfter}
                    </span>
                    {warmStatus === 'retry' && (
                      <div style={{ marginTop: 4, fontSize: 13.5, color: '#92400e' }}>
                        💡 Clue: {selectedLesson.warmUp.clueWord} — try the other pill below!
                      </div>
                    )}
                    {warmStatus === 'success' && (
                      <div style={{ marginTop: 4, fontSize: 14, fontWeight: 800, color: '#14532d' }}>
                        ✓ {selectedLesson.warmUp.revealFeedback}
                      </div>
                    )}
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                  {selectedLesson.warmUp?.options.map((opt, idx) => {
                    const isPicked = warmPick === opt.id;
                    const isCorrect = warmSolved && opt.id === selectedLesson.warmUp.correctId;
                    const isGold = idx === 0;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          if (warmSolved) return;
                          setWarmPick(opt.id);
                          if (opt.id === selectedLesson.warmUp.correctId) {
                            setWarmSolved(true);
                            setWarmStatus('success');
                            playOnTap(selectedLesson.warmUp.revealFeedback, { muted, style: 'celebration' });
                          } else {
                            setWarmStatus('retry');
                            speakRightWrong(
                              false,
                              muted,
                              selectedLesson.warmUp.clueWord
                                ? `Clue: ${selectedLesson.warmUp.clueWord}. Try the other pill!`
                                : ''
                            );
                          }
                        }}
                        style={{
                          padding: '10px 20px',
                          borderRadius: 999,
                          border: isCorrect ? '2px solid #1b7f3b' : isPicked ? '2px solid #2563eb' : 'none',
                          background: isCorrect ? '#d1fae5' : isGold ? '#f5c23b' : '#e0ebff',
                          color: isCorrect ? '#14532d' : '#1b1238',
                          fontWeight: 800,
                          fontSize: 15.5,
                          cursor: warmSolved ? 'default' : 'pointer',
                          boxShadow: isGold && !warmSolved ? '0 4px 12px -4px rgba(217, 119, 6, 0.4)' : 'none',
                        }}
                      >
                        {isCorrect ? `✓ ${opt.text}` : opt.text}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      stopAudio();
                      setInnerStep('game');
                    }}
                    style={{
                      marginLeft: 'auto',
                      padding: '10px 22px',
                      borderRadius: 999,
                      border: 'none',
                      background: 'linear-gradient(135deg, #2a0f63, #6a3cf0)',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: 15.5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      cursor: 'pointer',
                      boxShadow: '0 8px 18px -8px rgba(106, 60, 240, 0.5)',
                    }}
                  >
                    <span>Play {selectedTopic.gameName}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* STEP 2: INTERACTIVE GAME SIMULATION */}
      {innerStep === 'game' && (
        <ModuleFGamePlayer
          subtopic={selectedTopic}
          muted={muted}
          alreadyEarnedStars={gameStars[selectedTopic.id] || 0}
          nextLabel={nextTopic ? `Next: Lesson ${nextTopic.num} (${nextTopic.shortTitle})` : 'Go to Exam Practise'}
          onGameComplete={(stars) => {
            onMarkGameComplete(selectedTopic.id, stars);
            onMarkLessonComplete(selectedTopic.id);
          }}
          onNextStep={() => (nextTopic ? handleOpenTopic(nextTopic.id) : onGoFullPractice())}
        />
      )}
    </div>
  );
}
