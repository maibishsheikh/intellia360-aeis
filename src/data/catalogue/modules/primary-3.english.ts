/**
 * Primary 3 English modules — all five are standalone React + Vite apps
 * built to `/public/modules/{slug}/` by `npm run build:modules` and
 * launched from the catalogue via a static-app launch target.
 *
 * Slugs are deliberately prefixed with `p3-` so they never collide with
 * the Primary 2 English modules that live under the same `modules/`
 * directory (e.g. `p3-reading-comprehension` vs `reading-comprehension`).
 */

import type { ModuleRecord } from "../types";

const base = {
  levelId: "primary-3" as const,
  subjectId: "english" as const,
  availability: "available" as const,
  learningContentGrade: "Primary 3",
  curriculumStatus: "draft" as const,
  aeisAdmissionTargets: [],
};

export const primary3EnglishModules: ModuleRecord[] = [
  {
    ...base,
    id: "p3-english-reading-comprehension",
    slug: "reading-comprehension",
    title: "Reading Comprehension",
    summary:
      "Longer illustrated passages with scaffolded questions — main idea, supporting detail, character motivation and inference practice for the Primary 3 reader.",
    objectives: [
      "Read longer fiction and informational passages",
      "Identify main idea and supporting details",
      "Explain character motivation and point of view",
      "Answer inferential WH questions",
      "Trace sequence and cause/effect",
      "Work out unfamiliar word meanings from context",
    ],
    estimatedMinutes: 30,
    interactionTags: ["story", "evidence-hunt", "inference", "assessment"],
    launch: { kind: "static-app", staticPath: "/modules/p3-reading-comprehension/index.html" },
    icon: "book-open",
    color: "#6a3cf0",
  },
  {
    ...base,
    id: "p3-english-cloze-editing",
    slug: "cloze-editing",
    title: "Cloze, Editing & Language Application",
    summary:
      "Targeted practice on the exam-style skills that unite grammar and usage: cloze passages, sentence editing and contextual language application.",
    objectives: [
      "Choose the correct word to complete a cloze passage",
      "Spot and fix grammar, punctuation and spelling errors",
      "Apply subject-verb agreement and tense consistency",
      "Select the right connector to join ideas",
      "Recognise common error patterns in Primary 3 writing",
    ],
    estimatedMinutes: 25,
    interactionTags: ["cloze", "error-spotting", "multiple-choice", "drag-drop"],
    launch: { kind: "static-app", staticPath: "/modules/p3-cloze-editing/index.html" },
    icon: "spell-check",
    color: "#0f766e",
  },
  {
    ...base,
    id: "p3-english-vocabulary-spelling",
    slug: "vocabulary-spelling",
    title: "Vocabulary & Spelling",
    summary:
      "Build an active vocabulary for Primary 3 — word meaning, synonyms and antonyms, high-frequency spelling patterns and a spelling bee challenge.",
    objectives: [
      "Learn Primary 3 high-frequency vocabulary in context",
      "Use synonyms and antonyms accurately",
      "Spell common Primary 3 words correctly",
      "Recognise common prefixes and suffixes",
      "Choose the best word for the situation",
    ],
    estimatedMinutes: 20,
    interactionTags: ["matching", "flashcards", "spelling-bee", "practice"],
    launch: { kind: "static-app", staticPath: "/modules/p3-vocabulary-spelling/index.html" },
    icon: "book-a",
    color: "#c2740f",
  },
  {
    ...base,
    id: "p3-english-listening-oral",
    slug: "listening-oral",
    title: "Listening & Oral Communication",
    summary:
      "Listen to short dialogues and monologues, answer comprehension questions, and practise speaking tasks modelled on the Primary 3 oral exam.",
    objectives: [
      "Follow longer spoken instructions and narratives",
      "Listen for main idea and specific details",
      "Answer questions about speaker intent and tone",
      "Read a passage aloud with appropriate expression",
      "Describe a picture using full sentences",
      "Respond to conversation prompts in complete answers",
    ],
    estimatedMinutes: 25,
    interactionTags: ["audio", "listen-and-answer", "read-aloud", "speaking-prompt"],
    launch: { kind: "static-app", staticPath: "/modules/p3-listening-oral/index.html" },
    icon: "ear",
    color: "#3647d4",
  },
  {
    ...base,
    id: "p3-english-writing-composition",
    slug: "writing-composition",
    title: "Writing & Composition",
    summary:
      "Plan and write Primary 3 compositions — picture sequences, guided paragraphs and short narratives — with sentence-building and editing practice.",
    objectives: [
      "Plan a story from a picture sequence",
      "Write well-formed paragraphs with topic sentences",
      "Use descriptive language and a variety of sentence structures",
      "Apply correct punctuation and capitalisation",
      "Edit a draft for clarity and error correction",
    ],
    estimatedMinutes: 30,
    interactionTags: ["writing-lab", "picture-plan", "edit", "performance-task"],
    launch: { kind: "static-app", staticPath: "/modules/p3-writing-composition/index.html" },
    icon: "pen-line",
    color: "#db2777",
  },
];
