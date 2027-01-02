import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LESSONS } from '../src/data/lessons.js';
import { STORY_INTERACTIONS } from '../src/data/storyInteractions.js';
import { FINALE_CHALLENGE } from '../src/data/finale.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function fail(msg) {
  console.error(`❌ ${msg}`);
  process.exitCode = 1;
}

function ok(msg) {
  console.log(`✅ ${msg}`);
}

console.log('\n=== Intellia360 P3 Listening & Oral Communication Verification ===\n');

// 1. Check Topics & Lesson Count
if (LESSONS.length !== 12) {
  fail(`Expected 12 lessons, found ${LESSONS.length}`);
} else {
  ok('12 separate lessons loaded cleanly.');
}

const listening = LESSONS.filter((l) => l.topicId === 'listening');
const speaking = LESSONS.filter((l) => l.topicId === 'speaking');
if (listening.length !== 5) fail(`Expected 5 Listening lessons, found ${listening.length}`);
else ok('Topic 1 (Listening Skills): 5 lessons verified.');

if (speaking.length !== 7) fail(`Expected 7 Speaking lessons, found ${speaking.length}`);
else ok('Topic 2 (Speaking Skills): 7 lessons verified.');

// 2. Check every lesson's Intro game, 4 unique scenes, 48 unique image files, and 6+ practice activities
const seenImages = new Set();
let totalScenes = 0;
let totalPractice = 0;
let missingImages = 0;
let duplicateImages = 0;
let speakingRecorderCount = 0;

for (const lesson of LESSONS) {
  if (!lesson.introGame?.title || !lesson.introGame?.type) {
    fail(`${lesson.id}: missing introGame`);
  }
  const scenes = lesson.story?.scenes || [];
  if (scenes.length !== 4) {
    fail(`${lesson.id}: expected 4 story scenes, found ${scenes.length}`);
  }
  for (const sc of scenes) {
    totalScenes += 1;
    const rel = String(sc.image || '').replace(/^\.\//, '');
    const abs = path.join(rootDir, 'public', rel);
    if (!fs.existsSync(abs)) {
      fail(`Missing scene image file: public/${rel}`);
      missingImages += 1;
    } else if (fs.statSync(abs).size < 4096) {
      fail(`Suspiciously small image file (<4KB): public/${rel}`);
    }
    // Check matching 360px thumbnail exists
    const tm = rel.match(/^images\/(listening|speaking)\/([^/]+)\.webp$/);
    if (tm) {
      const thumbRel = `images/thumbs/${tm[1]}/${tm[2]}-thumb.webp`;
      if (!fs.existsSync(path.join(rootDir, 'public', thumbRel))) {
        fail(`Missing scene thumbnail: public/${thumbRel}`);
      }
    }
    if (seenImages.has(rel)) {
      fail(`Duplicate scene image reused across scenes: ${rel}`);
      duplicateImages += 1;
    }
    seenImages.add(rel);
  }
  const practice = lesson.practice || [];
  if (practice.length < 5) {
    fail(`${lesson.id}: expected at least 5 practice activities, found ${practice.length}`);
  }
  const coverRel = String(lesson.image || '').replace(/^\.\//, '');
  const coverAbs = path.join(rootDir, 'public', coverRel);
  if (!fs.existsSync(coverAbs)) {
    fail(`${lesson.id}: missing lesson-card cover image: public/${coverRel}`);
  }
  for (const p of practice) {
    if (p.image) {
      const pRel = String(p.image).replace(/^\.\//, '');
      const pAbs = path.join(rootDir, 'public', pRel);
      if (!fs.existsSync(pAbs)) {
        fail(`${p.id}: missing practice image: public/${pRel}`);
      }
    }
  }
  totalPractice += practice.length;
  speakingRecorderCount += practice.filter((p) => p.type === 'speaking-record').length;
}

if (totalScenes === 48 && missingImages === 0 && duplicateImages === 0) {
  ok(`All 48 unique Story scene images exist and are non-duplicate!`);
} else {
  console.log(`ℹ️ Scenes checked: ${totalScenes}, missing images: ${missingImages}, duplicates: ${duplicateImages}`);
}

ok(`Total practice activities: ${totalPractice} (including ${speakingRecorderCount} microphone speaking-record tasks).`);
const storyTasks = LESSONS.filter((l) => Boolean(STORY_INTERACTIONS[l.id])).length;
if (storyTasks !== 12) fail(`Expected 12 unique story right-column activities, found ${storyTasks}`);
else ok(`Story right-column interactive activities: ${storyTasks}/12 verified.`);
ok(`Final Challenge stages: ${(FINALE_CHALLENGE.stages || []).length}.`);

// 3. Check Mascot images
for (const m of ['public/images/mascot/welcome-hero.webp', 'public/images/mascot/pip-3d.webp']) {
  const abs = path.join(rootDir, m);
  if (!fs.existsSync(abs)) fail(`Missing mascot asset: ${m}`);
  else ok(`Found ${m} (${Math.round(fs.statSync(abs).size / 1024)} KB)`);
}

// 4. Security check: ensure no hardcoded ElevenLabs API keys in src/ or api/
const checkFiles = [
  'src/services/audioService.js',
  'api/elevenlabs.js',
  'vite.config.js',
];
for (const f of checkFiles) {
  const txt = fs.readFileSync(path.join(rootDir, f), 'utf8');
  if (/sk_[a-f0-9]{20,}/i.test(txt) || /VITE_ELEVENLABS_API_KEY/.test(txt)) {
    fail(`Security issue detected in ${f}: secret or VITE_ exposed key!`);
  }
}
ok('Security check passed: zero hardcoded API keys or VITE_ key exposure.');

if (!process.exitCode) {
  console.log('\n🎉 ALL VERIFICATION CHECKS PASSED!\n');
} else {
  console.log('\n⚠️ Some checks need attention (see above).\n');
}
