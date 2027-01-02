import React, { useEffect } from 'react';
import Navigation from './components/Navigation/Navigation.jsx';
import Welcome from './pages/Welcome/Welcome.jsx';
import Objectives from './pages/Objectives/Objectives.jsx';
import LessonSelection from './pages/LessonSelection/LessonSelection.jsx';
import LessonPlayer from './pages/LessonPlayer/LessonPlayer.jsx';
import FinalChallenge from './pages/FinalChallenge/FinalChallenge.jsx';
import Results from './pages/Results/Results.jsx';
import { LESSONS } from './data/lessons.js';
import { useProgress } from './hooks/useProgress.js';
import { getLessonProgress } from './utils/storage.js';
import { markAudioUnlocked } from './services/audioService.js';

export default function App() {
  const {
    progress,
    setView,
    openLesson,
    goLessonPhase,
    markIntroDone,
    markStoryDone,
    markActivitySolved,
    markFinaleStageSolved,
    toggleMute,
    resetAllProgress,
  } = useProgress();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const unlock = () => markAudioUnlocked();
    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const muted = Boolean(progress.audioMuted);
  const activeLesson = LESSONS.find((l) => l.id === progress.activeLessonId) || LESSONS[0];
  const activeLessonProgress = getLessonProgress(progress, activeLesson.id);
  const completedCount = LESSONS.filter(
    (l) => getLessonProgress(progress, l.id).status === 'completed'
  ).length;

  const handleBack = () => {
    if (progress.view === 'lesson' || progress.view === 'results' || progress.view === 'finale') {
      setView('dashboard', null);
      return;
    }
    setView('welcome', null);
  };

  return (
    <div className="aeis-shell">
      <Navigation
        view={progress.view}
        activeLessonCode={progress.view === 'lesson' ? activeLesson.code : ''}
        audioMuted={muted}
        onToggleMute={toggleMute}
        onGoWelcome={() => setView('welcome', null)}
        onGoObjectives={() => setView('objectives', null)}
        onGoLessons={() => setView('dashboard', null)}
        onGoFinale={() => setView('finale', null)}
        onGoRewards={() => setView('results', null)}
        onBack={handleBack}
        completedCount={completedCount}
      />

      <main className="aeis-main">
        <div className="container-page">
          {progress.view === 'welcome' && (
            <Welcome
              progress={progress}
              muted={muted}
              onStart={() => setView('dashboard', null)}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onOpenFinale={() => setView('finale', null)}
              onResetProgress={resetAllProgress}
            />
          )}

          {progress.view === 'objectives' && (
            <Objectives
              muted={muted}
              onOpenLessons={() => setView('dashboard', null)}
            />
          )}

          {progress.view === 'dashboard' && (
            <LessonSelection
              progress={progress}
              muted={muted}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onOpenFinale={() => setView('finale', null)}
              onOpenRewards={() => setView('results', null)}
              onResetProgress={resetAllProgress}
            />
          )}

          {progress.view === 'lesson' && (
            <LessonPlayer
              lesson={activeLesson}
              lessonProgress={activeLessonProgress}
              muted={muted}
              onGoPhase={goLessonPhase}
              onOpenLesson={(id, phase) => openLesson(id, phase)}
              onMarkIntroDone={markIntroDone}
              onMarkStoryDone={markStoryDone}
              onMarkActivitySolved={markActivitySolved}
              onBackToLessons={() => setView('dashboard', null)}
              onOpenFinale={() => setView('finale', null)}
            />
          )}

          {progress.view === 'finale' && (
            <FinalChallenge
              finaleState={progress.finale}
              muted={muted}
              onMarkStageSolved={markFinaleStageSolved}
              onBackToLessons={() => setView('dashboard', null)}
              onOpenRewards={() => setView('results', null)}
            />
          )}

          {progress.view === 'results' && (
            <Results
              progress={progress}
              muted={muted}
              onOpenLesson={(lessonId) => openLesson(lessonId)}
              onBackToLessons={() => setView('dashboard', null)}
              onResetProgress={resetAllProgress}
            />
          )}
        </div>
      </main>

      <footer className="aeis-footer">
        Intellia360 · Primary 3 English — Module E: Listening and Oral Communication
      </footer>
    </div>
  );
}
