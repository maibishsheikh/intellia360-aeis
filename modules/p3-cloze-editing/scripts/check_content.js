import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SUBTOPICS } from '../src/data/subtopics.js';
import { GUIDED_LESSONS } from '../src/data/lessons.js';
import { MODULE_F_GAMES } from '../src/data/gamesData.js';
import { PRACTICE_QUESTIONS } from '../src/data/practiceBank.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';

const root = process.cwd();

console.log('Checking P3 Module F content integrity & safety...');

// 1. Subtopics
assert.equal(SUBTOPICS.length, 10, 'Expected 10 Module F subtopics');
const subIds = new Set(SUBTOPICS.map((t) => t.id));
assert.equal(subIds.size, 10, 'Duplicate subtopic IDs detected');

// Check every topic image exists
for (const topic of SUBTOPICS) {
  const rel = topic.imagePath.replace(/^\.\//, '');
  const full = path.join(root, 'public', rel);
  assert.ok(fs.existsSync(full), `Missing image asset for ${topic.id}: ${full}`);
}
assert.ok(fs.existsSync(path.join(root, 'public/assets/images/welcome-p3-modf.jpg')), 'Missing P3 Module F welcome artwork');
assert.ok(fs.existsSync(path.join(root, 'public/assets/images/p3-exam-hero.png')), 'Missing P3 Mock Exam hero graphic');

// 2. Guided Lessons
assert.equal(GUIDED_LESSONS.length, 10, 'Expected 10 guided lessons');
for (const les of GUIDED_LESSONS) {
  assert.ok(subIds.has(les.subtopicId), `Unknown subtopicId in lesson: ${les.subtopicId}`);
  assert.ok(les.explanation && les.explanation.length > 10, `Lesson missing explanation: ${les.id}`);
  assert.ok(les.workedExample?.prompt && les.workedExample?.answer, `Lesson missing example: ${les.id}`);
}

// 3. Games (All 10 dedicated P3 simulations with 6 challenges each)
for (const topic of SUBTOPICS) {
  const g = MODULE_F_GAMES[topic.id];
  assert.ok(g, `Missing game for subtopic ${topic.id}`);
  assert.ok(g.title && g.objective, `Game missing title/objective: ${topic.id}`);

  if (g.mode === 'missing-word-adventure') {
    assert.equal(g.chapters.length, 2, 'Missing Word Adventure must have 2 chapters');
    g.chapters.forEach((ch) => {
      assert.equal(ch.blanks.length, 3, `Chapter ${ch.id} must have 3 blanks`);
      assert.equal(ch.segments.length, 4, `Chapter ${ch.id} must have 4 segments`);
      ch.blanks.forEach((b) => assert.ok(ch.wordBank.includes(b.correctWord), `Missing blank word ${b.correctWord} in ${ch.id}`));
    });
  } else if (g.mode === 'junior-editor') {
    assert.equal(g.editions.length, 2, 'Junior Editor must have 2 editions');
    g.editions.forEach((ed) => {
      assert.equal(ed.lines.length, 3, `Edition ${ed.id} must have 3 lines`);
      ed.lines.forEach((ln) => {
        assert.ok(ln.options.some((o) => o.id === ln.correctOptionId), `Missing answer option in ${ln.id}`);
      });
    });
  } else {
    assert.ok(Array.isArray(g.rounds) && g.rounds.length >= 5, `Game ${g.id} must have at least 5 rounds, got ${g.rounds?.length}`);
    for (const r of g.rounds) {
      if (g.mode === 'grammar-detective' || g.mode === 'treasure-hunt' || g.mode === 'bridge-builder') {
        assert.ok(r.options.some((o) => o.id === r.correctOptionId), `Missing correct option in ${r.id}`);
      } else if (g.mode === 'spelling-bee') {
        const maskBlanks = r.wordMask.filter((ch) => ch === null).length;
        assert.equal(maskBlanks, r.expectedLetters.length, `Word mask mismatch in ${r.id}`);
        assert.ok(r.spokenPrompt && r.tileBank.length >= r.expectedLetters.length, `Invalid Spelling Bee tile setup in ${r.id}`);
      } else if (g.mode === 'error-detective') {
        assert.ok(r.errorIdx >= 0 && r.errorIdx < r.tokens.length, `Invalid errorIdx in ${r.id}`);
        assert.ok(r.fixes.some((f) => f.id === r.correctFixId), `Invalid correctFixId in ${r.id}`);
      } else if (g.mode === 'puzzle-factory') {
        assert.equal(r.scrambledTiles.length, r.correctOrder.length, `Tile mismatch in ${r.id}`);
      } else if (g.mode === 'connector-machine') {
        assert.ok(r.gears.some((gear) => gear.id === r.correctGearId), `Invalid correctGearId in ${r.id}`);
      } else if (g.mode === 'punctuation-rescue') {
        assert.ok(Array.isArray(r.slots) && r.slots.length >= 2, `Punctuation sign ${r.id} needs >= 2 repair slots`);
      } else {
        assert.fail(`Unknown game mode: ${g.mode}`);
      }
    }
  }
}

// 4. Practice Bank (100 Qs, 10 per topic)
assert.equal(PRACTICE_QUESTIONS.length, 100, `Expected 100 practice questions, got ${PRACTICE_QUESTIONS.length}`);
const qIds = new Set();
for (const topic of SUBTOPICS) {
  const count = PRACTICE_QUESTIONS.filter((q) => q.subtopicId === topic.id).length;
  assert.equal(count, 10, `Expected 10 practice questions for ${topic.id}, got ${count}`);
}
for (const q of PRACTICE_QUESTIONS) {
  assert.ok(!qIds.has(q.id), `Duplicate practice ID: ${q.id}`);
  qIds.add(q.id);
  assert.ok(q.options.some((o) => o.id === q.correctOptionId), `Missing correctOptionId in ${q.id}`);
  assert.ok(q.hint && q.explanation, `Missing hint/explanation in ${q.id}`);
}

// 5. Mock Exam Assessment (10 Qs, 1 per topic)
assert.equal(ASSESSMENT_ITEMS.length, 10, 'Expected 10 Mock Exam questions');
const assmSubs = new Set(ASSESSMENT_ITEMS.map((q) => q.subtopicId));
assert.equal(assmSubs.size, 10, 'Mock Exam must cover all 10 Module F subtopics');
for (const q of ASSESSMENT_ITEMS) {
  assert.ok(q.options.some((o) => o.id === q.correctOptionId), `Invalid correctOptionId in ${q.id}`);
  assert.ok(q.explanation, `Missing explanation in ${q.id}`);
}

// 6. Safety check: zero eval() & zero secret leaks inside src/ or index.html
const scanDirs = [path.join(root, 'src'), path.join(root, 'index.html')];
function walk(target) {
  if (!fs.existsSync(target)) return;
  const stat = fs.statSync(target);
  if (stat.isDirectory()) {
    for (const child of fs.readdirSync(target)) walk(path.join(target, child));
  } else if (/\.(jsx?|html|css)$/.test(target)) {
    const content = fs.readFileSync(target, 'utf8');
    assert.ok(!/\beval\s*\(/.test(content), `Forbidden eval() detected in ${target}`);
    assert.ok(!/sk_[a-zA-Z0-9]{20,}/.test(content), `Leaked API key detected in ${target}`);
  }
}
scanDirs.forEach(walk);

console.log('Content check passed: 10 topics, 10 lessons, 10 interactive games, 100 practice Qs, 10 mock exam Qs, zero eval(), zero leaked secrets.');
