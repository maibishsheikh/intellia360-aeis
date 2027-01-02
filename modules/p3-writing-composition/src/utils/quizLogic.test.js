import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildShuffledOptionsMap,
  checkAnswer,
  createEmptyAnswersMap,
  scoreAssessment,
} from './quizLogic';
import { ASSESSMENT_ITEMS, COMPOSITION_MODEL } from '../data/assessmentData';
import { PRACTICE_ITEMS, PRACTICE_WORLDS } from '../data/practiceData';
import { LESSONS } from '../data/lessonsData';
import { LESSON_EXTRAS } from '../data/lessonExtras';
import { SUBTOPIC_GUIDES } from '../data/subtopicGuides';
import { LESSON_STORIES } from '../data/lessonStories';
import { CORE_TOPICS } from '../data/moduleMeta';
import { STAGE_AUDIO } from '../data/audioManifest';

describe('Primary 3 Writing & Composition Explorer quizLogic', () => {
  it('scores a perfect 12/12 P3 exam across all 12 units', () => {
    const answers = {};
    ASSESSMENT_ITEMS.forEach((q) => {
      answers[q.id] = q.answer;
    });
    const res = scoreAssessment(ASSESSMENT_ITEMS, answers);
    expect(res.total).toBe(12);
    expect(res.correct).toBe(12);
    expect(res.wrong).toBe(0);
    expect(res.percentage).toBe(100);
    expect(Object.keys(res.byTopic)).toHaveLength(12);
  });

  it('scores 0/12 when every answer is wrong and resets cleanly on retry', () => {
    const answers = {};
    ASSESSMENT_ITEMS.forEach((q) => {
      answers[q.id] = q.options.find((o) => o !== q.answer);
    });
    expect(scoreAssessment(ASSESSMENT_ITEMS, answers).correct).toBe(0);
    expect(scoreAssessment(ASSESSMENT_ITEMS, createEmptyAnswersMap()).correct).toBe(0);
  });

  it('validates answers by value after shuffling', () => {
    const map = buildShuffledOptionsMap(ASSESSMENT_ITEMS, () => 0.3);
    for (const q of ASSESSMENT_ITEMS) {
      expect([...map[q.id]].sort()).toEqual([...q.options].sort());
      expect(checkAnswer(q, q.answer)).toBe(true);
    }
  });
});

describe('Primary 3 Writing & Composition curriculum, media and audio integrity', () => {
  it('contains zero leftover Grammar or AEIS branding in visible unit/world titles and includes a 100+ word composition model', () => {
    for (const t of CORE_TOPICS) {
      expect(t.title.toLowerCase()).not.toContain('grammar');
      expect(t.title.toLowerCase()).not.toContain('advanced');
    }
    for (const l of LESSONS) {
      expect(l.title.toLowerCase()).not.toContain('grammar');
      expect(l.title.toLowerCase()).not.toContain('advanced');
    }
    for (const w of PRACTICE_WORLDS) {
      expect(w.title.toLowerCase()).not.toContain('grammar');
      expect(w.title.toLowerCase()).not.toContain('advanced');
    }
    const modelWords = COMPOSITION_MODEL.paragraphs.join(' ').trim().split(/\s+/).length;
    expect(modelWords).toBeGreaterThanOrEqual(100);
  });

  it('contains 12 complete lessons with 2 subtopics, tables, 4 Try-It Qs, 3 mistakes, and 5 test Qs each', () => {
    expect(LESSONS).toHaveLength(12);
    expect(PRACTICE_WORLDS).toHaveLength(12);
    expect(PRACTICE_ITEMS).toHaveLength(60);

    const lessonIds = new Set();
    const extraQIds = new Set();

    for (const lesson of LESSONS) {
      expect(lessonIds.has(lesson.id)).toBe(false);
      lessonIds.add(lesson.id);
      expect(lesson.intro.length).toBeGreaterThan(10);
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(3);
      expect(lesson.sections).toHaveLength(2);
      for (const sec of lesson.sections) {
        expect(sec.visualId.length).toBeGreaterThan(2);
        expect(sec.concept.length).toBeGreaterThan(20);
        expect(sec.examples.length).toBeGreaterThanOrEqual(3);
        expect(sec.examples.length).toBeLessThanOrEqual(5);
        expect(sec.remember.length).toBeGreaterThan(10);
      }
      expect(lesson.mistakes).toHaveLength(3);

      const extras = LESSON_EXTRAS[lesson.id];
      expect(extras, `Missing extras for ${lesson.id}`).toBeTruthy();
      expect(extras.comparisons).toHaveLength(2);
      for (const c of extras.comparisons) {
        expect(c.headers.length).toBeGreaterThanOrEqual(2);
        expect(c.rows.length).toBeGreaterThanOrEqual(2);
      }

      expect(extras.subtopicChecks).toHaveLength(2);
      for (const group of extras.subtopicChecks) {
        expect(group).toHaveLength(2);
        for (const q of group) {
          expect(extraQIds.has(q.id), `Duplicate ID ${q.id}`).toBe(false);
          extraQIds.add(q.id);
          expect(q.options).toContain(q.answer);
          expect(q.hint.length).toBeGreaterThan(5);
          expect(q.explanation.length).toBeGreaterThan(5);
        }
      }

      expect(extras.finalAssessment).toHaveLength(5);
      for (const q of extras.finalAssessment) {
        expect(extraQIds.has(q.id), `Duplicate ID ${q.id}`).toBe(false);
        extraQIds.add(q.id);
        expect(q.options).toContain(q.answer);
        expect(q.explanation.length).toBeGreaterThan(5);
      }

      const guides = SUBTOPIC_GUIDES[lesson.id];
      expect(guides, `Missing guides for ${lesson.id}`).toHaveLength(2);
      for (const g of guides) {
        expect(g.intro.length).toBeGreaterThan(20);
        expect(g.basic.length).toBeGreaterThan(20);
        expect(g.howItWorks.length).toBeGreaterThan(20);
        expect(g.rules.length).toBeGreaterThanOrEqual(3);
        expect(g.types.length).toBeGreaterThanOrEqual(3);
        expect(g.progressiveExamples.length).toBeGreaterThanOrEqual(4);
        expect(g.realLife.length).toBeGreaterThanOrEqual(2);
        expect(g.confusion.title.length).toBeGreaterThan(5);
        expect(g.visualCaption.length).toBeGreaterThan(15);
      }

      const story = LESSON_STORIES[lesson.id];
      expect(story, `Missing story for ${lesson.id}`).toBeTruthy();
      expect(story.lines.length).toBeGreaterThanOrEqual(4);
      expect(story.notice.length).toBeGreaterThanOrEqual(3);
    }

    const qIds = new Set();
    for (const w of PRACTICE_WORLDS) {
      expect(w.questions).toHaveLength(5);
      for (const q of w.questions) {
        expect(qIds.has(q.id)).toBe(false);
        qIds.add(q.id);
        expect(q.options).toContain(q.answer);
        expect(q.hint.length).toBeGreaterThan(5);
        expect(q.explanation.length).toBeGreaterThan(5);
      }
    }
  });

  it('verifies all 151 ElevenLabs MP3 files, 8 scene images, and brand logo exist on disk', () => {
    const pub = path.resolve(process.cwd(), 'public');
    let mp3Count = 0;

    for (const entry of Object.values(STAGE_AUDIO)) {
      const p = path.join(pub, entry.file.replace('./', ''));
      expect(fs.existsSync(p), `Missing ${p}`).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(1024);
      mp3Count += 1;
    }
    for (const l of LESSONS) {
      const p = path.join(pub, 'audio', 'lessons', `${l.id}.mp3`);
      expect(fs.existsSync(p), `Missing ${p}`).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(1024);
      mp3Count += 1;
    }
    for (const w of PRACTICE_WORLDS) {
      const wp = path.join(pub, 'audio', 'worlds', `${w.id}-intro.mp3`);
      expect(fs.existsSync(wp), `Missing ${wp}`).toBe(true);
      expect(fs.statSync(wp).size).toBeGreaterThan(1024);
      mp3Count += 1;
      for (const q of w.questions) {
        const qp = path.join(pub, 'audio', 'questions', `${q.id}.mp3`);
        const hp = path.join(pub, 'audio', 'hints', `${q.id}-hint.mp3`);
        expect(fs.existsSync(qp), `Missing ${qp}`).toBe(true);
        expect(fs.existsSync(hp), `Missing ${hp}`).toBe(true);
        expect(fs.statSync(qp).size).toBeGreaterThan(1024);
        expect(fs.statSync(hp).size).toBeGreaterThan(1024);
        mp3Count += 2;
      }
    }
    expect(mp3Count).toBe(151);

    const images = [
      'hero-writing.jpg',
      'rainy-bus-stop-scene.jpg',
      'park-lost-puppy-scene.jpg',
      'four-frame-picnic-scene.jpg',
      'hawker-market-scene.jpg',
      'classroom-story-scene.jpg',
      'dialogue-stage-scene.jpg',
      'proofreading-desk-scene.jpg',
      'intellia-360-logo.png',
    ];
    for (const img of images) {
      const ip = path.join(pub, 'assets', img);
      expect(fs.existsSync(ip), `Missing ${ip}`).toBe(true);
      expect(fs.statSync(ip).size).toBeGreaterThan(10000);
    }
  });
});
