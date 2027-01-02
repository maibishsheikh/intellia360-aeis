import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';
import { toSpokenText } from '../src/utils/spokenText.js';
import { SUBTOPICS } from '../src/data/subtopics.js';
import { GUIDED_LESSONS } from '../src/data/lessons.js';
import { MODULE_F_GAMES } from '../src/data/gamesData.js';
import { ASSESSMENT_ITEMS } from '../src/data/assessment.js';
import { shuffleItems } from '../src/utils/shuffle.js';

const RIGHT_VOICE_PHRASE = "Excellent! That's correct. You did a great job!";
const WRONG_VOICE_PHRASE = "Good try! Let's think again. Look carefully at the sentence.";
const HINT_VOICE_PREFIX = "Here's a little clue to help you.";

function loadApiKey() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const raw = fs.readFileSync(envPath, 'utf8');
    const match = raw.match(/^\s*ELEVENLABS_API_KEY\s*=\s*(.+)\s*$/m);
    if (match) return match[1].trim().replace(/^["']|["']$/g, '');
  }
  return (process.env.ELEVENLABS_API_KEY || '').trim();
}

function collectAudioPrompts() {
  const prompts = [
    // Shared teacher feedback & navigation greetings
    { raw: RIGHT_VOICE_PHRASE, style: 'celebration' },
    { raw: WRONG_VOICE_PHRASE, style: 'encouragement' },
    { raw: HINT_VOICE_PREFIX, style: 'instruction' },
    {
      raw: 'Welcome to AEIS Primary 3 English: Cloze, Editing, and Language Application!',
      style: 'statement',
    },
    {
      raw: 'Hello Learner! I am Pip the Owl. Join me across Singapore to master Primary 3 Cloze, Editing, and Language Application step by step!',
      style: 'instruction',
    },
    {
      raw: 'What You Will Learn. Let us explore all 10 lessons together.',
      style: 'statement',
    },
    {
      raw: `What you will learn: ${SUBTOPICS.map((t) => t.title).join('. ')}`,
      style: 'statement',
    },
    {
      raw: 'Tap Start Learning or pick any lesson card below to begin!',
      style: 'instruction',
    },
    {
      raw: 'Tap Continue Learning or pick any lesson card below to keep going!',
      style: 'instruction',
    },
    {
      raw: 'All Lessons. Choose any of the 10 lessons below to learn the rule and play its interactive mission!',
      style: 'instruction',
    },
    {
      raw: 'Exam Practise Challenge Passport! Pick any of the 10 skill packs below to practise 10 Singapore AEIS questions and earn stars.',
      style: 'instruction',
    },
    {
      raw: 'AEIS Primary 3 English Exam. Ready to show what you have learned?',
      style: 'statement',
    },
    {
      raw: 'Answer all 10 scored Cloze, Editing, and Language Application questions at your own pace. Press Start Your Exam when you are ready!',
      style: 'instruction',
    },
    {
      raw: 'Hooray! You completed Intellia360 AEIS Primary 3 English: Cloze, Editing and Language Application! Pip is so proud of your sharp eyes and steady effort!',
      style: 'celebration',
    },
  ];

  // Welcome stage per-topic previews
  for (const topic of SUBTOPICS) {
    prompts.push({
      raw: `Lesson ${topic.num}: ${topic.title}. ${topic.objective}`,
      style: 'statement',
    });
  }

  // Guided lessons (intro, explanation, goal, play prompt, chips, warmups)
  for (const les of GUIDED_LESSONS) {
    const topic = SUBTOPICS.find((t) => t.id === les.subtopicId);
    if (topic) {
      prompts.push({ raw: `Welcome to Lesson ${topic.num}: ${les.title}!`, style: 'statement' });
      prompts.push({ raw: `Your goal: ${topic.objective}`, style: 'statement' });
      prompts.push({
        raw: `Tap the yellow rule clues to hear helpful tips, try the warm-up example, or click Play ${topic.gameName} when you are ready!`,
        style: 'instruction',
      });
    }
    prompts.push({ raw: les.explanation, style: 'instruction' });
    prompts.push({ raw: `${les.title}. ${les.explanation}`, style: 'instruction' });
    for (const tip of les.ruleDetails || []) {
      prompts.push({ raw: tip, style: 'instruction' });
    }
    if (les.warmUp) {
      prompts.push({
        raw: `Clue: ${les.warmUp.clueWord}. Try the other pill!`,
        style: 'encouragement',
      });
      prompts.push({ raw: les.warmUp.revealFeedback, style: 'celebration' });
    }
  }

  // All 10 Game Simulations (intros, completions, rounds/chapters/editions, options, hints, explanations)
  for (const g of Object.values(MODULE_F_GAMES)) {
    const totalChallenges =
      g.mode === 'missing-word-adventure'
        ? (g.chapters || []).reduce((n, c) => n + (c.blanks?.length || 0), 0)
        : g.mode === 'junior-editor'
          ? (g.editions || []).reduce((n, ed) => n + (ed.lines?.length || 0), 0)
          : (g.rounds || []).length;

    prompts.push({ raw: `Welcome to ${g.title}! Set in ${g.placeName}.`, style: 'statement' });
    prompts.push({ raw: g.objective, style: 'instruction' });
    prompts.push({
      raw: `Complete all ${totalChallenges} challenges to earn up to 3 stars. Press Start Game Mission when you are ready!`,
      style: 'instruction',
    });
    for (const stars of [1, 2, 3]) {
      prompts.push({
        raw: `Hooray! ${g.title} Complete! You solved all ${totalChallenges} challenges and earned ${stars} out of 3 stars at ${g.placeName}!`,
        style: 'celebration',
      });
    }

    if (Array.isArray(g.rounds)) {
      g.rounds.forEach((r, idx) => {
        if (r.sentenceBefore !== undefined && r.sentenceAfter !== undefined) {
          prompts.push({ raw: `${r.sentenceBefore} blank ${r.sentenceAfter}`, style: 'question' });
        }
        if (r.spokenPrompt) prompts.push({ raw: r.spokenPrompt, style: 'question' });
        if (r.hint) prompts.push({ raw: r.hint, style: 'instruction' });
        if (r.explanation) prompts.push({ raw: r.explanation, style: 'instruction' });
        if (r.clueWords) prompts.push({ raw: `Look closely at the words: ${r.clueWords}.`, style: 'instruction' });
        if (r.clueHighlight) prompts.push({ raw: r.clueHighlight, style: 'instruction' });

        if (g.mode === 'grammar-detective') {
          prompts.push({
            raw: `Case ${idx + 1} of ${g.rounds.length}. Drag or tap a Detective Lens Word to complete the sentence.`,
            style: 'instruction',
          });
        } else if (g.mode === 'vocab-treasure') {
          prompts.push({
            raw: `Chest ${idx + 1} of ${g.rounds.length}, ${r.chestName}. Drag or click the matching Golden Word Key to open the chest.`,
            style: 'instruction',
          });
        } else if (g.mode === 'bridge-builder') {
          prompts.push({
            raw: `Plank ${idx + 1} of ${g.rounds.length}, ${r.plankLabel}. Choose the right Wooden Grammar Plank so Aiden can cross Marina Bay!`,
            style: 'instruction',
          });
        } else if (g.mode === 'spelling-bee') {
          prompts.push({
            raw: `Word ${idx + 1} of ${g.rounds.length}. Listen carefully and tap the missing letter tiles to spell the word.`,
            style: 'instruction',
          });
          prompts.push({ raw: `Available letters: ${r.tileBank.join(', ')}.`, style: 'statement' });
          prompts.push({ raw: `The correct spelling is ${r.targetWord}. ${r.explanation}`, style: 'instruction' });
        } else if (g.mode === 'error-detective') {
          prompts.push({
            raw: `Suspect ${idx + 1} of ${g.rounds.length}. Tap the one word breaking the grammar rule in this sentence.`,
            style: 'instruction',
          });
          prompts.push({ raw: r.tokens.join(' '), style: 'question' });
          prompts.push({
            raw: `Good eye! ${r.tokens[r.errorIdx]} has an error. Pick the exact repair word below.`,
            style: 'instruction',
          });
          (r.fixes || []).forEach((fix, fIdx) => {
            prompts.push({ raw: `Option ${String.fromCharCode(65 + fIdx)}: ${fix.text}`, style: 'statement' });
          });
        } else if (g.mode === 'sentence-puzzle') {
          prompts.push({ raw: `Build ${idx + 1} of ${g.rounds.length}. ${r.prompt}`, style: 'instruction' });
          prompts.push({
            raw: `Drag or tap these phrase bricks onto the factory belt in order: ${r.scrambledTiles.join(', ')}.`,
            style: 'statement',
          });
        } else if (g.mode === 'connector-machine') {
          prompts.push({
            raw: `Fusion ${idx + 1} of ${g.rounds.length}. Drag or click the right Connector Gear to join Capsule A and Capsule B.`,
            style: 'instruction',
          });
          prompts.push({ raw: `Capsule A: ${r.sentenceA}`, style: 'statement' });
          prompts.push({ raw: `Capsule B: ${r.sentenceB}`, style: 'statement' });
          prompts.push({ raw: `${r.joinedPreview} ${r.explanation}`, style: 'instruction' });
          (r.gears || []).forEach((gear, gIdx) => {
            prompts.push({ raw: `Option ${String.fromCharCode(65 + gIdx)}: ${gear.text}`, style: 'statement' });
          });
        } else if (g.mode === 'punctuation-rescue') {
          prompts.push({
            raw: `Sign ${idx + 1} of ${g.rounds.length}: ${r.signTitle}. Tap a glowing spot, then pick the right punctuation stamp tool below!`,
            style: 'instruction',
          });
          prompts.push({ raw: (r.slots || []).map((s) => `${s.before} ${s.wrong}`).join(' '), style: 'question' });
          prompts.push({
            raw: 'Your Stamp Tools are: Capital Letter, Full Stop, Comma, Question Mark, Exclamation Mark, and Speech Marks.',
            style: 'instruction',
          });
          (r.slots || []).forEach((s) => {
            if (s.hint) prompts.push({ raw: s.hint, style: 'instruction' });
          });
        }

        if (Array.isArray(r.options)) {
          r.options.forEach((opt, optIdx) => {
            prompts.push({ raw: `Option ${String.fromCharCode(65 + optIdx)}: ${opt.text}`, style: 'statement' });
          });
        }
      });
    }

    if (Array.isArray(g.chapters)) {
      g.chapters.forEach((ch, idx) => {
        prompts.push({
          raw: `Chapter ${idx + 1} of ${g.chapters.length}: ${ch.chapterTitle}. Read the story and drag or tap Word Stones into the 3 glowing blanks.`,
          style: 'instruction',
        });
        prompts.push({ raw: ch.segments.join(' blank '), style: 'statement' });
        prompts.push({ raw: `Your Word Stones are: ${ch.wordBank.join(', ')}.`, style: 'instruction' });
        if (ch.explanation) prompts.push({ raw: ch.explanation, style: 'instruction' });
        (ch.blanks || []).forEach((b) => {
          if (b.hint) prompts.push({ raw: b.hint, style: 'instruction' });
        });
      });
    }

    if (Array.isArray(g.editions)) {
      g.editions.forEach((ed, edIdx) => {
        prompts.push({
          raw: `Edition ${edIdx + 1} of ${g.editions.length}: ${ed.storyTitle}. Let's proofread each line!`,
          style: 'statement',
        });
        (ed.lines || []).forEach((ln, lIdx) => {
          prompts.push({
            raw: `Line ${lIdx + 1}, ${ln.skillType}: ${ln.wrongLine}. Pick the fix for ${ln.errorWord}.`,
            style: 'question',
          });
          prompts.push({
            raw: `Now look at Line ${lIdx + 1}, ${ln.skillType}: ${ln.wrongLine}. Pick the fix for ${ln.errorWord}.`,
            style: 'question',
          });
          if (ln.hint) prompts.push({ raw: ln.hint, style: 'instruction' });
          if (ln.explanation) prompts.push({ raw: ln.explanation, style: 'instruction' });
          (ln.options || []).forEach((opt, optIdx) => {
            prompts.push({ raw: `Option ${String.fromCharCode(65 + optIdx)}: ${opt.text}`, style: 'statement' });
          });
        });
      });
    }
  }

  // Mock Exam (Stage H)
  ASSESSMENT_ITEMS.forEach((q, idx) => {
    prompts.push({ raw: `Question ${idx + 1} of ${ASSESSMENT_ITEMS.length}.`, style: 'statement' });
    prompts.push({ raw: `${q.contextTitle}: ${q.contextText}`, style: 'statement' });
    prompts.push({ raw: q.question, style: 'question' });
    const shuffledOpts = shuffleItems(q.options);
    shuffledOpts.forEach((opt, optIdx) => {
      prompts.push({ raw: `Option ${String.fromCharCode(65 + optIdx)}: ${opt.text}`, style: 'statement' });
    });
  });

  const unique = new Map();
  for (const p of prompts) {
    const spoken = toSpokenText(p.raw);
    if (!spoken || unique.has(spoken)) continue;
    unique.set(spoken, { raw: p.raw, spoken, style: p.style });
  }
  return Array.from(unique.values());
}

async function synthesize(apiKey, spoken, style) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: spoken,
      model_id: MODEL_ID,
      voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
    }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(`ElevenLabs HTTP ${res.status}: ${msg.slice(0, 140)}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const apiKey = loadApiKey();
  if (!apiKey) {
    console.warn('No ELEVENLABS_API_KEY in .env; keeping empty audioMap fallback.');
    return;
  }

  const outDir = path.resolve(process.cwd(), 'public/assets/audio');
  fs.mkdirSync(outDir, { recursive: true });

  const entries = collectAudioPrompts();
  const mapEntries = {};
  console.log(`Pre-generating ${entries.length} Alice (${VOICE_ID}) MP3 clips for P3 Module F...`);

  for (let i = 0; i < entries.length; i += 1) {
    const { raw, spoken, style } = entries[i];
    const hash = crypto.createHash('sha1').update(`${VOICE_ID}:${spoken}`).digest('hex').slice(0, 14);
    const filename = `alice_${hash}.mp3`;
    const filePath = path.join(outDir, filename);
    const relPath = `assets/audio/${filename}`;

    if (!fs.existsSync(filePath) || fs.statSync(filePath).size < 200) {
      try {
        const buf = await synthesize(apiKey, spoken, style);
        fs.writeFileSync(filePath, buf);
        console.log(`  [${i + 1}/${entries.length}] Generated ${filename} (${buf.length} bytes)`);
      } catch (err) {
        console.warn(`  [${i + 1}/${entries.length}] Skipped ${filename}: ${err.message}`);
        continue;
      }
    } else {
      console.log(`  [${i + 1}/${entries.length}] Cached ${filename}`);
    }

    mapEntries[raw] = relPath;
    mapEntries[spoken] = relPath;
  }

  const outMap = path.resolve(process.cwd(), 'src/utils/audioMap.js');
  fs.writeFileSync(
    outMap,
    `// Pre-generated by scripts/generate_audio.js using Alice (${VOICE_ID})\nexport const audioMap = ${JSON.stringify(mapEntries, null, 2)};\n`,
    'utf8'
  );
  console.log(`Saved ${Object.keys(mapEntries).length / 2} core audio clips to src/utils/audioMap.js.`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
