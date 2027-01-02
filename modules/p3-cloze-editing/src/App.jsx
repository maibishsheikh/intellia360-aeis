import React, { useEffect, useState } from 'react';
import HeaderNav from './components/HeaderNav.jsx';
import StageA_Welcome from './pages/StageA_Welcome.jsx';
import StageD_GuidedLessons from './pages/StageD_GuidedLessons.jsx';
import StageF_Practice from './pages/StageF_Practice.jsx';
import StageH_Assessment from './pages/StageH_Assessment.jsx';
import StageI_Results from './pages/StageI_Results.jsx';
import StageJ_Completion from './pages/StageJ_Completion.jsx';
import { SUBTOPICS } from './data/subtopics.js';
import { GUIDED_LESSONS } from './data/lessons.js';
import { stopAudio, unlockAudioFromGesture } from './utils/audio.js';
import {
  clearProgress,
  createDefaultProgress,
  isTaskUnlocked,
  loadProgress,
  saveProgress,
} from './utils/storage.js';

export default function App() {
  const [state, setState] = useState(() => loadProgress());
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [historyStack, setHistoryStack] = useState([]);

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  useEffect(() => {
    const urls = [
      './assets/images/welcome-p3-modf.jpg',
      './assets/images/p3-exam-hero.png',
      ...SUBTOPICS.map((t) => t.imagePath),
    ].filter(Boolean);
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    const unlockOnce = () => {
      unlockAudioFromGesture();
    };
    window.addEventListener('pointerdown', unlockOnce, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
  }, []);

  const navigateTo = (stageId, topicId = undefined) => {
    unlockAudioFromGesture();
    stopAudio();
    setHistoryStack((prev) => [
      ...prev.slice(-15),
      { stage: state.currentStage, topicId: activeTopicId },
    ]);
    if (topicId !== undefined) {
      setActiveTopicId(topicId);
    }
    setState((prev) => ({
      ...prev,
      currentStage: stageId,
      visitedStages: prev.visitedStages.includes(stageId)
        ? prev.visitedStages
        : [...prev.visitedStages, stageId],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    stopAudio();
    if (state.currentStage === 'lessons' && activeTopicId) {
      setActiveTopicId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (historyStack.length > 0) {
      const last = historyStack[historyStack.length - 1];
      setHistoryStack((prev) => prev.slice(0, -1));
      setActiveTopicId(last.topicId ?? null);
      setState((prev) => ({ ...prev, currentStage: last.stage }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTopicId(null);
    setState((prev) => ({ ...prev, currentStage: 'welcome' }));
  };

  const handleGoHome = () => {
    stopAudio();
    setActiveTopicId(null);
    setState((prev) => ({ ...prev, currentStage: 'welcome' }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoAllLessons = () => {
    stopAudio();
    setActiveTopicId(null);
    navigateTo('lessons', null);
  };

  const handleOpenTopicFromWelcome = (subId) => {
    unlockAudioFromGesture();
    const les = GUIDED_LESSONS.find((l) => l.subtopicId === subId);
    if (les) {
      navigateTo('lessons', subId);
    } else {
      navigateTo('lessons', null);
    }
  };

  const markLessonComplete = (subId) => {
    setState((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(subId)
        ? prev.completedLessons
        : [...prev.completedLessons, subId],
    }));
  };

  const markGameComplete = (subId, stars) => {
    setState((prev) => ({
      ...prev,
      gameStars: {
        ...prev.gameStars,
        [subId]: Math.max(prev.gameStars?.[subId] || 0, stars),
      },
    }));
  };

  const markPracticeSolved = (qId) => {
    setState((prev) => ({
      ...prev,
      practiceSolved: { ...prev.practiceSolved, [qId]: true },
    }));
  };

  const handleFinishAssessment = (scored) => {
    setState((prev) => ({
      ...prev,
      assessmentScore: scored,
      completedStages: Array.from(new Set([...prev.completedStages, 'assessment', 'results'])),
      currentStage: 'results',
    }));
  };

  const renderStage = () => {
    switch (state.currentStage) {
      case 'welcome':
        return (
          <StageA_Welcome
            completedCount={state.completedStages.length}
            completedLessonsCount={state.completedLessons.length}
            muted={state.audioMuted}
            onStart={() => navigateTo('lessons', null)}
            onOpenTopic={handleOpenTopicFromWelcome}
            onResetProgress={() => {
              clearProgress();
              setActiveTopicId(null);
              setHistoryStack([]);
              setState(createDefaultProgress());
            }}
          />
        );

      case 'lessons':
        return (
          <StageD_GuidedLessons
            activeTopicId={activeTopicId}
            onSelectTopicId={setActiveTopicId}
            completedLessons={state.completedLessons}
            gameStars={state.gameStars || {}}
            practiceSolved={state.practiceSolved}
            muted={state.audioMuted}
            onMarkLessonComplete={markLessonComplete}
            onMarkGameComplete={markGameComplete}
            onMarkPracticeSolved={markPracticeSolved}
            onGoFullPractice={() => navigateTo('practice')}
            onGoMockExam={() => navigateTo('assessment')}
          />
        );

      case 'practice':
        return (
          <StageF_Practice
            practiceSolved={state.practiceSolved}
            muted={state.audioMuted}
            onMarkSolved={markPracticeSolved}
            onGoMockExam={() => navigateTo('assessment')}
          />
        );

      case 'assessment':
        return (
          <StageH_Assessment
            muted={state.audioMuted}
            onFinishAssessment={handleFinishAssessment}
          />
        );

      case 'results':
        return (
          <StageI_Results
            assessmentScore={state.assessmentScore}
            muted={state.audioMuted}
            onRetryAssessment={() => navigateTo('assessment')}
            onReviewLessons={() => navigateTo('lessons', null)}
            onGoCompletion={() => navigateTo('completion')}
          />
        );

      case 'completion':
        return (
          <StageJ_Completion
            completedLessons={state.completedLessons}
            gameStars={state.gameStars || {}}
            practiceSolvedCount={Object.keys(state.practiceSolved).length}
            assessmentScore={state.assessmentScore}
            muted={state.audioMuted}
            onReplay={() => navigateTo('practice')}
            onGoHome={handleGoHome}
          />
        );

      default:
        return (
          <StageA_Welcome
            completedCount={state.completedStages.length}
            completedLessonsCount={state.completedLessons.length}
            muted={state.audioMuted}
            onStart={() => navigateTo('lessons', null)}
            onOpenTopic={handleOpenTopicFromWelcome}
            onResetProgress={() => {
              clearProgress();
              setState(createDefaultProgress());
            }}
          />
        );
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <HeaderNav
        currentStage={state.currentStage}
        onSelectStage={(stage) => navigateTo(stage)}
        onGoAllLessons={handleGoAllLessons}
        onBack={handleBack}
        onGoHome={handleGoHome}
        audioMuted={state.audioMuted}
        onToggleMute={() => {
          unlockAudioFromGesture();
          stopAudio();
          setState((prev) => ({ ...prev, audioMuted: !prev.audioMuted }));
        }}
      />

      <main className="container-page" style={{ flex: 1 }}>
        {renderStage()}
      </main>

      <footer
        style={{
          textAlign: 'center',
          padding: '16px 12px 24px',
          fontSize: 13.5,
          color: 'var(--color-muted)',
        }}
      >
        Intellia360 Primary 3 English · AEIS Preparation — Module F (Cloze, Editing &amp; Language Application).
      </footer>
    </div>
  );
}
