# TDR — Technical Design Document
## Intellia360 Primary 3 English | Module E: Listening and Oral Communication

## 1. Technology Stack

Matching the Intellia360 Primary 2 reference architecture:
- **Frontend:** React 18.3, Vite 5.4, JavaScript (ES Modules)
- **Styling:** Custom CSS Design System (`variables.css`, `global.css`, `components.css`, `games.css`) with Intellia360 tokens
- **Fonts:** `@fontsource/andika` (child-friendly body) + `@fontsource/nunito` (headings)
- **Icons & FX:** `lucide-react`, `canvas-confetti`
- **Backend / Serverless Audio Proxy:** Node.js serverless handler at `api/elevenlabs.js` (Vercel-compatible) + Vite dev middleware in `vite.config.js`
- **Audio Generation Script:** `scripts/generate_audio.js` (CLI for pre-generating MP3 files into `public/audio/`)
- **Browser APIs:** `HTMLAudioElement`, `SpeechSynthesis` (emergency fallback), `MediaRecorder` (local voice recording, never uploaded), optional `SpeechRecognition` / `webkitSpeechRecognition` (gentle transcript preview only), `localStorage`

---

## 2. Project Folder Structure

```text
p3-Listening-and-Oral-Communication/
├── api/
│   └── elevenlabs.js                 # Secure server-side ElevenLabs TTS proxy
├── public/
│   ├── images/
│   │   ├── mascot/                   # welcome-hero.png, pip-3d.png
│   │   ├── listening/                # lesson-01-scene-1.png ... lesson-05-scene-4.png (20 files)
│   │   └── speaking/                 # lesson-06-scene-1.png ... lesson-12-scene-4.png (28 files)
│   └── audio/                        # Pre-generated MP3 target directory
├── scripts/
│   ├── generate_audio.js             # Batch ElevenLabs MP3 generator
│   └── verify_project.js             # Asset, lesson, scene & image integrity checks
├── src/
│   ├── components/
│   │   ├── Navigation/Navigation.jsx
│   │   ├── OwlMascot/OwlMascot.jsx
│   │   ├── LessonCard/LessonCard.jsx
│   │   ├── AudioPlayer/AudioPlayer.jsx
│   │   ├── SpeakingRecorder/SpeakingRecorder.jsx
│   │   ├── Games/
│   │   │   ├── IntroMiniGame.jsx     # 12 unique lesson warm-up games
│   │   │   └── ActivityWidgets.jsx   # Reusable practice interaction engines
│   │   ├── InteractiveActivities/
│   │   │   ├── StoryPlayer.jsx       # Sequential 4-scene auto-player
│   │   │   └── PracticeActivityView.jsx
│   │   ├── FeedbackPanel.jsx
│   │   └── ProgressBar.jsx
│   ├── data/
│   │   ├── topics.js                 # Topic 1 & Topic 2 metadata
│   │   ├── badges.js                 # 12 lesson + 6 milestone/special badges
│   │   ├── lessons.js                # Aggregates all 12 lessons cleanly
│   │   ├── audioManifest.js          # Optional static MP3 path registry
│   │   └── finale.js                 # The Great English Communication Adventure
│   ├── lessons/
│   │   ├── listening/                # lesson01.js ... lesson05.js
│   │   └── speaking/                 # lesson06.js ... lesson12.js
│   ├── hooks/
│   │   ├── useAudio.js
│   │   └── useProgress.js
│   ├── pages/
│   │   ├── Welcome/Welcome.jsx
│   │   ├── Objectives/Objectives.jsx
│   │   ├── LessonSelection/LessonSelection.jsx
│   │   ├── LessonPlayer/LessonPlayer.jsx
│   │   ├── FinalChallenge/FinalChallenge.jsx
│   │   └── Results/Results.jsx
│   ├── services/
│   │   └── audioService.js           # Safe audio engine: static MP3 -> /api/elevenlabs -> SpeechSynthesis
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   ├── components.css
│   │   └── games.css
│   ├── utils/
│   │   ├── storage.js
│   │   ├── scoring.js
│   │   └── voiceConfig.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── PRD.md
├── TDR.md
└── README.md
```

---

## 3. Data Schema per Lesson (`src/lessons/{topic}/lessonXX.js`)

Each lesson file exports a structured object:
- `id`, `num`, `code`, `topicId` (`'listening'` | `'speaking'`), `title`, `shortDescription`, `color`, `accentSoft`, `difficulty`, `badgeTitle`, `image` (Scene 1 path), `objectives[]`, `introduction` (`welcomeText`, `conceptTitle`, `conceptSummary`, `tips[]`), `introGame` (unique config per lesson), `story` (`title`, `setting`, `moral`, `scenes[4]`, `storyCheck`), `practice[6]` (varied activity configs with `type`, `prompt`, `audioScript`, `voiceRole`, `hint`, `explanation`, `sticker`, etc.).

---

## 4. Security & ElevenLabs Architecture

- **Environment variables (server-side only):**
  - `ELEVENLABS_API_KEY`
  - `ELEVENLABS_VOICE_ID`
  - `ELEVENLABS_MODEL_ID` (default: `eleven_multilingual_v2`)
- **Zero browser exposure:** No `VITE_` prefix on API keys; frontend calls relative `POST ./api/elevenlabs` with `{ text, style, voiceRole }`.
- **Caching & deduplication:** `audioService.js` caches object URLs in memory, deduplicates in-flight requests, checks `GET ./api/elevenlabs` health gracefully, and avoids hammering failed endpoints.
- **Audio concurrency guarantee:** Every new play request increments/replaces a unique `Symbol` token, cancels previous `HTMLAudioElement` and `speechSynthesis`, clears gap timers, and notifies listeners on lesson/phase changes.
- **Voice recordings:** Stored strictly in browser memory as `Blob` object URLs for immediate replay; revoked on reset/unmount; never uploaded anywhere.

---

## 5. Progress Persistence

`localStorage` key: `intellia360_p3_listening_oral_v1` storing:
- `view`, `activeLessonId`, `audioMuted`
- `lessons`: map of `{ status, currentPhase, completedPhases, introDone, storyDone, practiceSolved, stickers, badgeEarned }`
- `finale`: `{ completed, stagesSolved }`

---

## 6. Deployment Notes

Prepared for Vercel deployment (`api/elevenlabs.js` automatically becomes a serverless function). Per project rules, no automatic Git commit, push, or Vercel deployment is performed during local development.
