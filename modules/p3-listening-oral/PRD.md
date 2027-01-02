# PRD — Intellia360 Primary 3 English | Module E: Listening and Oral Communication

## 1. Project Overview

**Product:** Intellia360 — Primary 3 English: Module E — Listening and Oral Communication  
**Target Audience:** Primary 3 learners (ages 8–9)  
**Platform:** Responsive Web Application (desktop, laptop, tablet, mobile)  
**Design Family:** Matches Intellia360 Primary 2 English: Listening Skills (`AEIS Reading Comprehension` visual identity, Mist Lavender / Royal Violet / Teal / Accent Gold palette, Andika & Nunito typography, Pip the Owl mascot, 3-phase lesson experience).

This module transforms listening and speaking curriculum goals into a playful, story-driven adventure game where students listen carefully, think actively, speak aloud with confidence, record and replay their voices, and earn stars and badges.

---

## 2. Learning Objectives

1. **Listening Skills (Topic 1):**
   - Comprehend short stories and everyday conversations, identifying speakers, main ideas, and details.
   - Extract key information (names, places, objects, numbers, times) from spoken passages.
   - Follow one-step, two-step, and three-step spoken instructions accurately.
   - Recognise chronological order (`First`, `Next`, `Then`, `Finally`) and simple cause-and-effect.
   - Answer Who / What / Where / When / Why / How questions based on audio passages.

2. **Speaking Skills (Topic 2):**
   - Read words and short sentences aloud with clear pronunciation.
   - Speak with suitable pace, pauses, clarity, and expressive emotion.
   - Observe illustrations and describe people, objects, and actions aloud.
   - Describe people, places, and everyday activities in complete descriptive sentences.
   - Express opinions and preferences politely using `"I think"`, `"I prefer"`, `"I like"`, and `"I would rather"`.
   - Answer spoken questions using complete sentences instead of single words.
   - Participate in polite, turn-taking everyday conversations.

---

## 3. Module Structure: Two Main Topics & Twelve Separate Lessons

### Topic 1 — Listening Skills
1. **Lesson 1:** Listening to Short Stories and Conversations
2. **Lesson 2:** Identifying Key Information
3. **Lesson 3:** Following Instructions
4. **Lesson 4:** Understanding Sequence and Events
5. **Lesson 5:** Answering Questions Based on Audio Passages

### Topic 2 — Speaking Skills
6. **Lesson 6:** Reading Aloud with Correct Pronunciation
7. **Lesson 7:** Fluency, Clarity and Expression
8. **Lesson 8:** Picture-Based Oral Discussion
9. **Lesson 9:** Describing People, Places and Activities
10. **Lesson 10:** Expressing Opinions and Preferences
11. **Lesson 11:** Answering Questions in Complete Sentences
12. **Lesson 12:** Participating in Simple Conversations

### Final Module Challenge
**The Great English Communication Adventure:** A 5-stage capstone mission combining audio comprehension, sequence ordering, pronunciation/reading aloud, picture description, and polite conversation role-play.

---

## 4. Three-Phase Lesson Learning Experience

Every lesson uses the consistent Intellia360 3-phase flow:

1. **Phase 1 — Introduction:** Friendly Pip the Owl welcome, child-friendly learning objectives, key tips, 3D lesson preview, and a **unique playable Introduction mini-game** tailored to the lesson topic (12 distinct mini-games across the module).
2. **Phase 2 — Story:** A **4-scene animated story** unique to each lesson (48 scenes total), with:
   - Scene title, stage badge (`Beginning`, `Challenge`, `Learning Moment`, `Ending & Takeaway`)
   - Scene-specific 3D animated cartoon movie illustration
   - Narration + character dialogue + learning takeaway
   - Automatic full-story playback (`Scene 1 → 2 → 3 → 4`), Pause, Resume, Stop, Replay Scene, Replay Full Story, manual scene picker, transcript toggle, progress bar, and zero overlapping audio
   - Mid-story interactive check and end-of-story comprehension check
3. **Phase 3 — Practice:** **6 varied interactive activities per lesson** (72 total activities across 12 lessons) including multiple choice, listen-and-select, true/false, match pairs, arrange-in-order, drag-and-drop/tap-to-place, fill-in-the-blanks, sentence builder, picture detective, and live microphone speaking/recording challenges.

---

## 5. Audio, Speaking & Gamification Requirements

- **Audio:** Secure ElevenLabs integration prepared via server-side `/api/elevenlabs` endpoint and `scripts/generate_audio.js` pre-generation CLI, with zero hardcoded secrets and graceful browser Web Speech + readable text fallbacks.
- **Speaking:** Browser `MediaRecorder` voice recording (Start, Stop, Replay, Try Again), clear permission prompt only on user request, optional gentle Web Speech API transcript feedback (never falsely claiming certified pronunciation scoring), and full text-based alternatives when microphone access is denied or unavailable.
- **Gamification:** Stars per activity (72 stars), lesson badges (12), topic badges (`Listening Explorer`, `Speaking Superstar`), skill badges (`Story Detective`, `Pronunciation Champion`, `Conversation Hero`), `Final Adventure Champion` badge, local `localStorage` persistence, and printable completion certificate.

---

## 6. Visual Asset Requirements

- High-quality, cohesive **3D animated cartoon movie style** matching the Intellia360 Primary 2 family.
- **Pip the Owl** mascot: consistent fluffy purple-lavender owl with round dark glasses, golden beak, striped purple-gold scarf, and teal headphones in listening scenes.
- **48 unique Story scene illustrations** (`public/images/listening/` and `public/images/speaking/`), plus `welcome-hero.png` and `pip-3d.png` (`public/images/mascot/`).
- No flat 2D clipart, emoji placeholders, stock photos, or repeated unrelated images.

---

## 7. Acceptance Criteria

- Both topics and all 12 lessons are complete and distinct.
- Every lesson has Introduction (unique mini-game), Story (4 unique scenes + 4 unique 3D images + auto-playback), and Practice (6 varied interactive activities).
- Speaking lessons include genuine oral recording/replay and text alternatives.
- Final module challenge (`The Great English Communication Adventure`) integrates listening & speaking skills.
- Secure `.env.example` / `.gitignore` / server-side `/api/elevenlabs` setup with zero leaked secrets.
- Responsive across desktop, laptop, tablet, and mobile.
- Clean `npm run build` and automated content/asset verification script pass with zero errors.
