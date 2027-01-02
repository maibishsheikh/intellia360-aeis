/**
 * Batch ElevenLabs Audio Pre-Generation CLI
 * Usage:
 *   1. Add ELEVENLABS_API_KEY=your_real_key to `.env` (never commit `.env`!).
 *   2. Run: npm run generate-audio
 *
 * Generates static MP3 narration files under `public/audio/` for all 12 lessons'
 * story scenes and writes their mappings to `src/data/audioManifest.js`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LESSONS } from '../src/data/lessons.js';
import { DEFAULT_MODEL_ID, DEFAULT_VOICE_ID, ROLE_VOICE_IDS, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadEnvLocal() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return {};
  const out = {};
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+)\s*$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

const env = { ...loadEnvLocal(), ...process.env };
const apiKey = (env.ELEVENLABS_API_KEY || '').trim();
const primaryVoiceId = (env.ELEVENLABS_VOICE_ID || '').trim() || DEFAULT_VOICE_ID;
const modelId = (env.ELEVENLABS_MODEL_ID || '').trim() || DEFAULT_MODEL_ID;

if (!apiKey || apiKey === 'your_api_key_here') {
  console.error('❌ ELEVENLABS_API_KEY is missing or still set to a placeholder in .env');
  console.error('   Copy .env.example to .env, add your real ElevenLabs API key, and re-run.');
  process.exit(1);
}

async function synthesize({ text, style = 'narration', outPath }) {
  const voiceId = primaryVoiceId;

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.narration,
    }),
  });

  if (!res.ok) {
    throw new Error(`ElevenLabs HTTP ${res.status} for ${outPath}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
}

async function main() {
  const manifest = {};
  for (const lesson of LESSONS) {
    console.log(`🎙️ Generating story audio for ${lesson.code}: ${lesson.title}...`);
    for (let sIdx = 0; sIdx < lesson.story.scenes.length; sIdx += 1) {
      const sc = lesson.story.scenes[sIdx];
      const turns = [];

      const narRel = `audio/${lesson.id}/scene-${sIdx + 1}-narrator.mp3`;
      const narAbs = path.join(rootDir, 'public', narRel);
      if (!fs.existsSync(narAbs)) {
        await synthesize({ text: sc.narration, voiceRole: 'narrator', style: 'narration', outPath: narAbs });
      }
      turns.push({ speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: sc.narration, file: narRel });

      for (let dIdx = 0; dIdx < (sc.dialogue || []).length; dIdx += 1) {
        const d = sc.dialogue[dIdx];
        const role = d.voiceRole || (dIdx % 2 === 0 ? 'speakerC' : 'speakerB');
        const rel = `audio/${lesson.id}/scene-${sIdx + 1}-d${dIdx + 1}.mp3`;
        const abs = path.join(rootDir, 'public', rel);
        if (!fs.existsSync(abs)) {
          await synthesize({ text: d.line, voiceRole: role, style: dIdx % 2 === 0 ? 'dialogueA' : 'dialogueB', outPath: abs });
        }
        turns.push({ speaker: d.speaker, voiceRole: role, text: d.line, file: rel });
      }

      manifest[sc.id] = { turns };
    }
  }

  const outFile = path.join(rootDir, 'src', 'data', 'audioManifest.js');
  fs.writeFileSync(outFile, `export const AUDIO_MANIFEST = ${JSON.stringify(manifest, null, 2)};\n`);
  console.log('\n✅ All story MP3 files generated and src/data/audioManifest.js updated!');
}

main().catch((err) => {
  console.error('❌ Audio generation failed:', err.message);
  process.exit(1);
});
