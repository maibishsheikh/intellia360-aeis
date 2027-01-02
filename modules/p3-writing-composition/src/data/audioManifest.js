// Central manifest for ElevenLabs MP3 narration (Primary 3 · 12-unit Writing & Composition module).
export const STAGE_AUDIO = {
  welcome: {
    file: './audio/guide-welcome.mp3',
    text: 'Hello Explorer! I am Pip the Owl. Ready to write vivid sentences, plan picture stories, and craft amazing Primary Three compositions?',
  },
  overview: {
    file: './audio/guide-overview.mp3',
    text: 'Welcome to Primary Three Writing and Composition. Explore twelve guided lessons from sentence construction and picture composition to story arcs, dialogue, and proofreading.',
  },
  lessons: {
    file: './audio/guide-lessons.mp3',
    text: 'Choose any Primary Three writing lesson below. Each lesson includes a story spotlight, visual guides, an interactive writing lab, common mistakes, and a five-question check.',
  },
  practice: {
    file: './audio/guide-practice.mp3',
    text: 'Welcome to Primary Three Exam Practise! Pick any of the twelve writing sets. Each set contains five focused questions with voice hints and helpful explanations.',
  },
  quiz: {
    file: './audio/guide-quiz.mp3',
    text: 'Welcome to the Primary Three Writing and Composition Exam! Answer twelve questions covering all twelve units. Take your time and read carefully.',
  },
  results: {
    file: './audio/guide-results.mp3',
    text: 'Well done for completing the Primary Three Writing and Composition exam! Review your mastery bars by unit and check every explanation below.',
  },
  finish: {
    file: './audio/guide-finish.mp3',
    text: 'Congratulations! You completed all twelve Primary Three Writing and Composition lessons and earned your Intellia360 Mastery Badge!',
  },
};

export function lessonAudioPath(lessonId) {
  return `./audio/lessons/${lessonId}.mp3`;
}

export function worldIntroAudioPath(worldId) {
  return `./audio/worlds/${worldId}-intro.mp3`;
}

export function questionAudioPath(questionId) {
  return `./audio/questions/${questionId}.mp3`;
}

export function hintAudioPath(questionId) {
  return `./audio/hints/${questionId}-hint.mp3`;
}

export function formatForSpeech(rawText) {
  return String(rawText ?? '')
    .replace(/___/g, 'blank')
    .replace(/—/g, ', ')
    .replace(/…/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/→/g, ' becomes ')
    .replace(/∅/g, 'no error')
    .replace(/\bNOT\b/g, 'not')
    .replace(/&/g, ' and ')
    .replace(/\s+/g, ' ')
    .trim();
}
