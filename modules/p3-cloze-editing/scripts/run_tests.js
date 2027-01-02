import assert from 'node:assert/strict';
import { scoreAssessment, getResultBand, summarizeStrengths } from '../src/utils/scoring.js';
import { shuffleItems } from '../src/utils/shuffle.js';
import { checkOptionAnswer, checkTypedAnswer, checkOrderSequence } from '../src/utils/answerCheck.js';
import { createDefaultProgress, isTaskUnlocked } from '../src/utils/storage.js';
import { SUBTOPICS } from '../src/data/subtopics.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';
import { MODULE_F_GAMES } from '../src/data/gamesData.js';
import { toSpokenText } from '../src/utils/spokenText.js';
import {
  DEFAULT_SPEECH_RATE,
  SPEECH_RATE_OPTIONS,
  RIGHT_VOICE_PHRASE,
  WRONG_VOICE_PHRASE,
  HINT_VOICE_PREFIX,
  getAudioState,
  setSpeechRate,
} from '../src/utils/audio.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`  PASS  ${name}`);
}

console.log('Running P3 Module F unit tests...');

test('checkOptionAnswer compares case-insensitively and handles empties', () => {
  assert.equal(checkOptionAnswer('a', 'A'), true);
  assert.equal(checkOptionAnswer('b', 'a'), false);
  assert.equal(checkOptionAnswer('', 'a'), false);
});

test('checkTypedAnswer normalises whitespace and case', () => {
  assert.equal(checkTypedAnswer('  Gardens by the Bay  ', 'gardens by the bay'), true);
  assert.equal(checkTypedAnswer('Sentosa', 'Merlion'), false);
});

test('checkOrderSequence checks exact phrase order for Puzzle Factory', () => {
  assert.equal(checkOrderSequence(['A', 'B', 'C'], ['A', 'B', 'C']), true);
  assert.equal(checkOrderSequence(['A', 'C', 'B'], ['A', 'B', 'C']), false);
  assert.equal(checkOrderSequence(['A', 'B'], ['A', 'B', 'C']), false);
});

test('shuffleItems preserves array length and elements deterministically or cleanly', () => {
  const input = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];
  const out = shuffleItems(input);
  assert.equal(out.length, input.length);
  assert.deepEqual(
    out.map((x) => x.id).sort((a, b) => a - b),
    [1, 2, 3, 4]
  );
});

test('isTaskUnlocked keeps all 10 Module F lessons directly accessible', () => {
  assert.equal(isTaskUnlocked(0, [], SUBTOPICS), true);
  assert.equal(isTaskUnlocked(1, [], SUBTOPICS), true);
  assert.equal(isTaskUnlocked(9, [], SUBTOPICS), true);
});

test('createDefaultProgress initialises clean non-PII Module F state', () => {
  const def = createDefaultProgress();
  assert.equal(def.currentStage, 'welcome');
  assert.deepEqual(def.completedLessons, []);
  assert.deepEqual(def.gameStars, {});
  assert.equal(def.audioMuted, false);
});

test('scoreAssessment calculates exact Mock Exam percentage and strength lists', () => {
  const picks = {};
  ASSESSMENT_ITEMS.forEach((q, i) => {
    picks[q.id] = i < 8 ? q.correctOptionId : 'wrong-id';
  });
  const res = scoreAssessment(ASSESSMENT_ITEMS, picks);
  assert.equal(res.total, 10);
  assert.equal(res.correct, 8);
  assert.equal(res.percentage, 80);

  const band = getResultBand(res.percentage);
  assert.ok(band.label.length > 0);

  const summary = summarizeStrengths(res.results, SUBTOPICS);
  assert.equal(summary.strong.length, 8);
  assert.equal(summary.review.length, 2);
});

test('all 10 interactive games provide 6 progressive solvable challenges', () => {
  assert.equal(SUBTOPICS.length, 10);
  for (const t of SUBTOPICS) {
    const g = MODULE_F_GAMES[t.id];
    assert.ok(g, `Missing game for ${t.id}`);
    if (g.mode === 'missing-word-adventure') {
      const blanks = g.chapters.reduce((n, ch) => n + ch.blanks.length, 0);
      assert.equal(blanks, 6);
    } else if (g.mode === 'junior-editor') {
      const lines = g.editions.reduce((n, ed) => n + ed.lines.length, 0);
      assert.equal(lines, 6);
    } else {
      assert.equal(g.rounds.length, 6, `${g.title} expected 6 rounds`);
    }
  }
});

test('Spelling Bee masks reconstruct exact target words when solved', () => {
  const bee = MODULE_F_GAMES['spelling-word-choice'];
  for (const r of bee.rounds) {
    let idx = 0;
    const rebuilt = r.wordMask.map((ch) => (ch === null ? r.expectedLetters[idx++] : ch)).join('');
    assert.equal(rebuilt, r.targetWord);
  }
});

test('Puzzle Factory and Punctuation Rescue rounds assemble cleanly', () => {
  const factory = MODULE_F_GAMES['sentence-completion'];
  for (const r of factory.rounds) {
    assert.equal(checkOrderSequence(r.correctOrder, r.correctOrder), true);
  }
  const punct = MODULE_F_GAMES['punctuation-correction'];
  for (const r of punct.rounds) {
    const fixedJoined = r.slots.map((s) => `${s.before}${s.fixed}`).join('');
    assert.equal(fixedJoined, r.fixedPreview);
  }
});

test('toSpokenText cleans blanks, abbreviations, punctuation and strips Module F', () => {
  assert.equal(toSpokenText('Welcome to Primary 3 Module F: Cloze'), 'Welcome to Primary 3 Cloze');
  assert.equal(toSpokenText('She _____ to school & asks ?'), 'She blank to school and asks question mark');
  assert.equal(toSpokenText('At 8 a.m. P3 WH MCQ'), 'At 8 A M Primary 3 W H multiple choice');
});

test('Voice engine defaults to calm Primary 3 speed (0.85–0.90) and encouraging feedback', () => {
  assert.ok(DEFAULT_SPEECH_RATE >= 0.85 && DEFAULT_SPEECH_RATE <= 0.9);
  assert.deepEqual(SPEECH_RATE_OPTIONS, [0.85, 0.88, 0.95]);
  assert.ok(RIGHT_VOICE_PHRASE.includes('Excellent'));
  assert.ok(WRONG_VOICE_PHRASE.includes('Good try'));
  assert.ok(HINT_VOICE_PREFIX.includes('clue'));

  const initial = getAudioState();
  assert.equal(initial.rate, DEFAULT_SPEECH_RATE);
  setSpeechRate(0.85);
  assert.equal(getAudioState().rate, 0.85);
  setSpeechRate(DEFAULT_SPEECH_RATE);
});

console.log(`All ${passed} unit tests passed.`);
