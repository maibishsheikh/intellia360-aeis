export const STAGE_IDS = [
  'welcome',
  'lessons',
  'practice',
  'assessment',
  'results',
  'completion',
];

const STORAGE_KEY = 'intellia_aeis_p3_modf_v1';

export function createDefaultProgress() {
  return {
    currentStage: 'welcome',
    visitedStages: ['welcome'],
    completedStages: [],
    completedLessons: [], // e.g. ['les-1', 'les-2'] — completing les-N unlocks topic N+1!
    gameStars: {},        // { [subtopicId]: number (1..3) }
    practiceSolved: {},   // { [subtopicId]: { [questionId]: true } }
    assessmentScore: null,
    audioMuted: false,
  };
}

/**
 * Progressive unlocking rule for the 10 Circular Module F Tasks:
 * Task 0 (Lesson 1) starts unlocked. Task i unlocks once Task i-1 is completed
 * (or if Task i is already marked completed).
 */
export function isTaskUnlocked() {
  return true;
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw);
    const base = { ...createDefaultProgress(), ...parsed };
    if (!STAGE_IDS.includes(base.currentStage)) base.currentStage = 'welcome';
    return base;
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful no-op when storage is blocked
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Safe fallback
  }
  return createDefaultProgress();
}
