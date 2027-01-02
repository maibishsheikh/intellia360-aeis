# Intellia360 — Primary 3 English | Module E: Listening and Oral Communication

An interactive, story-driven Primary 3 English educational web application featuring **2 main topics**, **12 complete lessons**, **48 unique 3D animated story scene illustrations**, **12 playable Introduction mini-games**, **72 varied Practice activities**, **in-browser voice recording & replay**, a **5-stage Final Challenge**, gamified badges, and secure server-side **ElevenLabs** voice integration.

Built to belong to the same Intellia360 design family as **Primary 2 English: Listening Skills**.

---

## Project Structure

- `api/elevenlabs.js` — Secure Vercel serverless TTS endpoint (never exposes API keys to the browser).
- `public/images/mascot/` — `welcome-hero.jpg` and `pip-3d.jpg`.
- `public/images/listening/` — 20 unique 3D story scene images (`lesson-01-scene-1.jpg` to `lesson-05-scene-4.jpg`).
- `public/images/speaking/` — 28 unique 3D story scene images (`lesson-06-scene-1.jpg` to `lesson-12-scene-4.jpg`).
- `src/lessons/listening/` — Lessons 1–5 data modules.
- `src/lessons/speaking/` — Lessons 6–12 data modules.
- `src/components/` — Reusable UI, `OwlMascot`, `StoryPlayer`, `PracticeActivityView`, `IntroMiniGame`, `ActivityWidgets`, `AudioPlayer`, and `SpeakingRecorder`.
- `src/services/audioService.js` — Audio playback engine (static MP3 → `/api/elevenlabs` → browser SpeechSynthesis + text fallback).
- `scripts/generate_audio.js` — Batch CLI to pre-generate ElevenLabs MP3 files into `public/audio/`.
- `scripts/verify_project.js` — Automated curriculum, image uniqueness, and security checker.

---

## Local Setup & Commands

```bash
npm install
npm run dev      # Starts Vite dev server at http://localhost:3006
npm run verify   # Checks all 12 lessons, 48 unique scene images, mascot & security
npm run build    # Builds production bundle into dist/
npm run preview  # Previews production dist/ build locally
```

---

## Adding Your ElevenLabs API Key (Secure Setup)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and fill in your real ElevenLabs credentials (never commit `.env` to Git):
   ```env
   ELEVENLABS_API_KEY=your_real_elevenlabs_api_key
   ELEVENLABS_VOICE_ID=Xb7hH8MSUJpSbSDYk0k2
   ELEVENLABS_MODEL_ID=eleven_multilingual_v2
   ```
3. Restart `npm run dev`. The local Vite middleware at `/api/elevenlabs` automatically picks up `.env` server-side — your key is never bundled into frontend JavaScript.
4. *(Optional)* To pre-generate static MP3 files for all 12 stories so playback is instant and saves repeated API calls:
   ```bash
   npm run generate-audio
   ```

> **Fallback Behaviour:** Before an ElevenLabs key is added, the app automatically falls back to browser Web Speech narration and keeps full readable transcripts available so every activity remains usable.

---

## Deployment Notes

`api/elevenlabs.js` is structured as a standard Vercel Serverless Function. When you are ready to deploy, add `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`, and `ELEVENLABS_MODEL_ID` in your Vercel Project Environment Variables.
