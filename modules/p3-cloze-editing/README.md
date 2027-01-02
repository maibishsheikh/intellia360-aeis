# Intellia360 · AEIS Primary 3 English — Module F: Cloze, Editing & Language Application

An interactive, voice-guided Singapore AEIS Primary 3 (ages 8–9) preparation module built with React and Vite, preserving the Intellia360 light lavender/mist design system.

---

## Learning Journey & Features

- **Home (`StageA_Welcome`):** Compact AEIS header, high-priority preloaded hero artwork, and a glossy **What You Will Learn** card indexing all 10 lessons.
- **All Lessons & Guided Introductions (`StageD_GuidedLessons`):** Direct access to all 10 lessons featuring Singapore character guides, clickable rule clues, warm-up try-examples, and a 2-step flow (`1. Introduction → 2. Game Mission`).
- **10 Individual Game-Based Simulations (`ModuleFGamePlayer` + `src/components/games/`):** Each topic has 6 progressive interactive challenges with Singapore contexts, drag-and-drop/tile/token interactions, hints, instant explanations, and 3-star rewards:
  1. **Grammar Multiple-Choice Questions** → *Grammar Detective*
  2. **Vocabulary Multiple-Choice Questions** → *Vocabulary Treasure Hunt*
  3. **Contextual Cloze Passages** → *Missing Word Adventure*
  4. **Grammar Cloze Exercises** → *Grammar Bridge Builder*
  5. **Spelling and Word-Choice Exercises** → *Spelling Bee Challenge*
  6. **Error Identification and Correction** → *Error Detective Mission*
  7. **Sentence Completion** → *Sentence Puzzle Factory*
  8. **Sentence Combining** → *Sentence Connector Machine*
  9. **Punctuation Correction** → *Punctuation Rescue Mission*
  10. **Proofreading Short Passages** → *Junior Editor*
- **Exam Practise (`StageF_Practice`):** Challenge Passport with 10 skill packs (100 original Singapore-contextual P3 questions, 10 per pack), Clue Hints, explanations, and star tracking.
- **Mock Exam, Results & Completion (`StageH_Assessment`, `StageI_Results`, `StageJ_Completion`):** 10 scored questions (no hints) with Question Palette, Mark for Review flagging, keyboard shortcuts (`A`–`D`, `←`/`→`), elapsed timer, strength/review breakdown, and completion celebration.

---

## Voice & Audio System

- **Teacher Voice:** Powered by ElevenLabs **Alice** (`Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`), tuned for Primary 3 comprehension at a default **`0.88x`** speed (`0.85x`, `0.88x`, `0.95x` selectable).
- **Automatic Sequential Narration:** Automatically reads welcome guidance, lesson introductions, game instructions, question stems, `Option A`–`D` choices with pauses, hints, right/wrong explanations, results, and completion banners.
- **Voice Controls:** Persistent header controls for **Pause / Resume**, **Replay**, **Speed (`0.85x`/`0.88x`/`0.95x`)**, **Tap to Enable Voice** (browser autoplay unlock), and **Sound On / Sound Off**.
- **Security & Caching:** Pre-generated static clips live in `public/assets/audio/` (`src/utils/audioMap.js`), while dynamic requests go through the server-side `/api/elevenlabs` proxy (`vite.config.js` in dev, `api/elevenlabs.js` on Vercel). Browser `SpeechSynthesis` acts as a fallback if `/api/elevenlabs` is unavailable.

---

## Responsive Design & Performance

- **Multi-Device Support:** Responsive breakpoints across **mobile** (`< 640px`), **tablet** (`640px–960px`), and **laptop/desktop** (`>= 960px`), including responsive nav/voice bar wrapping, adaptive hero imagery, 2/3/6-column step trackers, scalable spelling tiles, and stacked vs. split exam/practice workspaces.
- **Fast Image Delivery:** Compressed progressive JPEGs and optimized PNGs in `public/assets/images/`, `<link rel="preload">` hero tag in `index.html`, eager loading on visible cards, and startup `img.decode()` preloading in `src/App.jsx`.

---

## Project Structure

```text
├── api/
│   └── elevenlabs.js          # Vercel serverless proxy for ElevenLabs TTS
├── public/assets/
│   ├── audio/                 # Pre-generated Alice MP3 narration clips
│   └── images/                # Optimized welcome, lesson card, and exam artwork
├── scripts/
│   ├── check_content.js       # Validates syllabus coverage, assets, and secret hygiene
│   ├── generate_audio.js      # Pre-generates Alice MP3s & src/utils/audioMap.js
│   └── run_tests.js           # Node unit tests for scoring, answer logic, & voice engine
├── src/
│   ├── components/
│   │   ├── games/             # Game01_GrammarDetective .. Game10_JuniorEditor
│   │   ├── HeaderNav.jsx      # Top navigation + teacher voice controls
│   │   └── ModuleFGamePlayer.jsx
│   ├── data/                  # subtopics.js, lessons.js, gamesData.js, practiceBank.js, assessment.js
│   ├── pages/                 # StageA_Welcome .. StageJ_Completion
│   ├── styles/tokens.css      # Intellia360 design tokens & responsive CSS
│   └── utils/                 # audio.js, audioMap.js, spokenText.js, voiceConfig.js, scoring.js, storage.js
├── PRD.md
├── TRD.md
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- An ElevenLabs API key (optional for live TTS synthesis; static pre-generated MP3s work out of the box)

### Installation & Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure your server-side API key in `.env` at the repository root (never prefix with `VITE_`):
   ```env
   ELEVENLABS_API_KEY=<your-elevenlabs-api-key>
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server with `/api/elevenlabs` TTS middleware |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |
| `npm test` | Runs unit tests (`scripts/run_tests.js`) |
| `npm run check-content` | Verifies data integrity, safety, and no leaked secrets (`scripts/check_content.js`) |
| `npm run generate-audio` | Pre-generates Alice MP3 clips into `public/assets/audio/` and updates `audioMap.js` |

### Deployment (Vercel / Static + Serverless)

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: Set `ELEVENLABS_API_KEY` in project environment settings so [`api/elevenlabs.js`](api/elevenlabs.js) can synthesize uncached phrases server-side.
