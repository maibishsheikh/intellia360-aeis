# Product Requirements Document (PRD)
## Intellia360 AEIS Primary 3 — English — Module F: Cloze, Editing and Language Application

---

## 1. Product Overview
- **Platform:** Intellia360 (`AEIS PREPARATION`)
- **Grade / Module:** Primary 3 (P3) — Module F: Cloze, Editing and Language Application
- **Target Learners:** Primary 3 students (~8–9 years old) preparing for Singapore AEIS English contextual grammar, vocabulary, cloze, editing, sentence construction, punctuation, and proofreading tasks.
- **UI & Architecture Continuity:** Preserves the Intellia360 Primary 2 light mist/royal violet/teal/gold visual identity, reusable UI components (`HeaderNav`, `ReadingMascot` Pip the Owl, `FeedbackBanner`, `ReadAloudButton`, `ProgressBar`), 3-step lesson workflow (`Introduction -> Game Simulation -> Practise`), Exam Practise (`10 Qs Each`), and 10-question `Mock Exam -> Results -> Certificate`.

## 2. Educational Scope — All 10 Prescribed Module F Areas
1. **Grammar-based Multiple-Choice Questions (`grammar-mcq`)** — Subject-verb agreement, tenses, pronouns, modals, and prepositions in context.
2. **Vocabulary-based Multiple-Choice Questions (`vocabulary-mcq`)** — Context-driven word meaning and collocation choices.
3. **Contextual Cloze Passages (`contextual-cloze`)** — Multi-blank short Singapore passages testing meaning, logic, and coherence.
4. **Grammar Cloze Exercises (`grammar-cloze`)** — Grammatical accuracy across continuous sentences (tense consistency, articles, connectors).
5. **Spelling and Word-Choice Exercises (`spelling-word-choice`)** — Common P3 spelling patterns and confusing homophones/near-pairs (*their/there*, *bought/brought*, *station*, *library*).
6. **Error Identification and Correction (`error-correction`)** — Spotting a grammatical mistake inside a sentence and selecting its repair.
7. **Sentence Completion (`sentence-completion`)** — Ordering and assembling words/phrases into grammatically complete sentences.
8. **Sentence Combining (`sentence-combining`)** — Joining pairs of short sentences cleanly using P3 conjunctions (*and, but, because, so, when, although*).
9. **Punctuation Correction (`punctuation-correction`)** — Fixing capital letters, full stops, question marks, exclamation marks, commas, and speech marks.
10. **Proofreading Short Passages (`proofreading-passages`)** — Acting as a young editor to repair spelling, grammar, and punctuation errors across a passage.

## 3. Circular Task Chain & Progressive Unlocking Logic
- Displays a **10-node Circular Task Chain (`1` → `2` → ... → `10`)** inside Lessons showing **Completed (`✓`)**, **Active**, and **Locked (`🔒`)** states.
- Task 1 starts unlocked; completing each task's interactive **Game Simulation** marks that task complete and unlocks the next circular node cleanly.
- Every task follows the calm 3-step P3 Lesson structure (`1. Introduction` → `2. Game Simulation` → `3. Practise (5 Qs)`), while **Exam Practise** provides 10-question banks per topic (`100` questions total) and **Mock Exam** tests all 10 Module F skills independently.

## 4. Game-Based Simulation Design (Games 1–10)
- **GAME 1 – Grammar Detective** (Spot grammar slots in Singapore scenes)
- **GAME 2 – Vocabulary Treasure Hunt** (Unlock treasure chests with context word clues)
- **GAME 3 – Singapore Story Cloze** (Fill interactive 3-blank story cloze passages with word bank chips)
- **GAME 4 – Grammar Bridge Builder** (Place correct grammar planks to cross Marina Bay bridge)
- **GAME 5 – Spelling Challenge** (Repair tricky P3 spellings and word choices)
- **GAME 6 – Error Detective** (Tap the wrong word token inside a sentence, then apply the fix)
- **GAME 7 – Sentence Puzzle Factory** (Drag-and-drop / tap-to-order scrambled phrase tiles into complete sentences)
- **GAME 8 – Sentence Combination Lab** (Fuse two sentence cards with the right conjunction)
- **GAME 9 – Punctuation Rescue** (Repair missing punctuation marks inside broken school & MRT signs)
- **GAME 10 – Proofreading Mission** (Fix 3 line errors inside a short passage before publishing)

## 5. Audio, Accessibility & Child Safety
- British English throughout; familiar Singapore names (*Ethan, Chloe, Aiden, Mei Lin, Arjun, Sarah, Daniel, Priya*) and places (*Marina Bay, Gardens by the Bay, Singapore Zoo, Sentosa, Merlion Park, MRT stations, hawker centres, classrooms, community libraries, playgrounds*).
- Explicit on-tap Alice narration (`ELEVENLABS_API_KEY` server-side only, never auto-reading comprehension prompts without tap, graceful browser fallback).
- Zero `eval()`, zero countdown timers, full keyboard & tap alternatives for drag-and-drop, and non-PII `localStorage` persistence.
