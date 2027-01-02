# Technical Requirements Document (TRD)
## Intellia360 AEIS Primary 3 — English — Module F: Cloze, Editing and Language Application

---

## 1. Tech Stack (Aligned with P2 Reference)
- **Frontend:** React 18 + Vite 5 (`base: './'`)
- **Typography:** `@fontsource/andika`, `@fontsource/plus-jakarta-sans`, `@fontsource/nunito`
- **Icons & Effects:** `lucide-react`, `canvas-confetti`
- **Audio:** Server-side ElevenLabs Alice (`Xb7hH8MSUJpSbSDYk0k2`) proxy (`vite.config.js` dev middleware + `api/elevenlabs.js` Vercel function) + pre-generated `public/assets/audio/` clips + `window.speechSynthesis` fallback.

## 2. Folder & Component Architecture
```text
intellia360-aeis-english-p3/
├── api/elevenlabs.js              # Server-side ElevenLabs proxy (process.env.ELEVENLABS_API_KEY)
├── public/assets/images/          # Optimized local storybook & Singapore illustrations
├── scripts/
│   ├── check_content.js           # Validates 10 subtopics, 10 games, 100 practice Qs, 10 exam Qs
│   ├── generate_audio.js          # Pre-generates Alice MP3 clips into public/assets/audio/
│   └── run_tests.js               # Unit tests for scoring, unlock logic, shuffle & answer checks
├── src/
│   ├── components/                # Reused P2 UI + CircularTaskChain + ModuleFGamePlayer
│   ├── data/
│   │   ├── subtopics.js           # 10 P3 Module F topic definitions & game metadata
│   │   ├── lessons.js             # Concept intros, rule chips & worked examples (T-01..T-10)
│   │   ├── gamesData.js           # Structured multi-round interactive datasets for Games 1..10
│   │   ├── practiceBank.js        # 100 P3 contextual questions (10 per topic, 5 in-lesson + 10 in Pack)
│   │   └── assessment.js          # 10-question independent Final Mock Exam covering T-01..T-10
│   ├── pages/                     # Welcome, Lessons (with Circular Task Chain), Exam Practise, Mock Exam, Results, Completion
│   ├── styles/tokens.css          # P2 AEIS light theme tokens + Circular Task Chain & Game styles
│   └── utils/                     # storage (with unlockedTaskIndex + completedGames), audio, scoring, shuffle, answerCheck
```

## 3. State Persistence & Unlocking Logic (`src/utils/storage.js`)
- Storage key: `intellia_aeis_p3_modf_v1`
- State includes: `currentStage`, `completedLessons` (task IDs whose Game Simulation was completed), `practiceSolved` (`{ [subtopicId]: { [qId]: true } }`), `gameStars` (`{ [subtopicId]: number }`), `assessmentScore`, `audioMuted`.
- **Unlock rule (`isTaskUnlocked(index, completedLessons)`):**
  - Task index `0` (`T-01`) is always unlocked.
  - Task index `i > 0` is unlocked if task `i - 1` is in `completedLessons` (or task `i` itself is already in `completedLessons`).

## 4. Verification Requirements
- `npm test`: Pure helper & unlock logic unit tests (`node scripts/run_tests.js`).
- `npm run check-content`: Validates 10 subtopics, 10 interactive games (all 3 rounds & keys), 100 practice items (10 per topic), 10 assessment items, zero `eval()`, zero leaked API keys.
- `npm run build`: Clean Vite production bundle.
- Live headless/HTTP check on `index.html`, images, and `/api/elevenlabs`.
