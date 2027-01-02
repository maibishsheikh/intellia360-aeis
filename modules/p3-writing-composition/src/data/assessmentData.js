// 12 scored Primary 3 Writing & Composition Exam items (1 item per unit — NO hints during exam)
// Covers Singapore MOE P3 Writing & Composition skills, ~100+ word flow, BME, dialogue & British English proofreading.
export const ASSESSMENT_ITEMS = [
  {
    id: 'p3-wc-01',
    topicId: 'sentence-construction',
    question: 'Which option is a COMPLETE sentence rather than a fragment or run-on?',
    options: [
      'Because dark storm clouds gathered quickly above the park.',
      'Mei Ling opened her yellow umbrella the rain poured down.',
      'Wei Ming tilted his umbrella carefully over the elderly lady.',
    ],
    answer: 'Wei Ming tilted his umbrella carefully over the elderly lady.',
    explanation: 'It has a clear Subject (“Wei Ming”), main Verb (“tilted”), Object (“his umbrella”), and completes the whole thought.',
  },
  {
    id: 'p3-wc-02',
    topicId: 'expanding-sentences',
    question: 'Which sentence expands “The puppy barked.” using WHEN, WHERE, and WHY naturally?',
    options: [
      'Yesterday evening, the frightened brown puppy barked loudly beside the bench to call for help.',
      'Puppy barked fastly yesterday.',
      'The big giant huge puppy barked.',
    ],
    answer: 'Yesterday evening, the frightened brown puppy barked loudly beside the bench to call for help.',
    explanation: 'It adds When (Yesterday evening), Where (beside the bench), and Why (to call for help) in smooth order.',
  },
  {
    id: 'p3-wc-03',
    topicId: 'meaningful-paragraphs',
    question: 'Topic Sentence: “Our school Eco-Garden is teeming with life.” Which detail does NOT belong in this paragraph?',
    options: [
      'Orange butterflies fluttered gently around blooming red hibiscus bushes.',
      'Last Tuesday, my elder brother won a trophy at his chess tournament.',
      'Rows of bright green basil and mint grew neatly beside the footpath.',
    ],
    answer: 'Last Tuesday, my elder brother won a trophy at his chess tournament.',
    explanation: 'A chess tournament is off-topic and breaks paragraph unity.',
  },
  {
    id: 'p3-wc-04',
    topicId: 'picture-description',
    question: 'Which sentence best describes a picture of a boy shielding an auntie at a rainy bus stop without dull listing?',
    options: [
      'I can see a boy. I can see rain. I can see bags.',
      'As heavy rain splashed onto the pavement, a kind boy shielded a grateful auntie beneath his yellow umbrella.',
      'There is an umbrella and there is a bus.',
    ],
    answer: 'As heavy rain splashed onto the pavement, a kind boy shielded a grateful auntie beneath his yellow umbrella.',
    explanation: 'It weaves setting, action, prop, and emotion smoothly without repeating “I can see…”.',
  },
  {
    id: 'p3-wc-05',
    topicId: 'picture-composition',
    question: 'In a Singapore P3 4-picture composition, which approach produces a high-scoring 100+ word story?',
    options: [
      'Writing “In Picture 1, they packed food. In Picture 2, it rained.” in 20 words total.',
      'Connecting all four scenes smoothly without “Picture 1/2/3/4” labels, adding ~25–35 words of actions, feelings, and dialogue per scene.',
      'Ignoring Pictures 3 and 4 to write only about Picture 1.',
    ],
    answer: 'Connecting all four scenes smoothly without “Picture 1/2/3/4” labels, adding ~25–35 words of actions, feelings, and dialogue per scene.',
    explanation: 'Smooth scene links and ~25–35 words per picture build a coherent 100+ word story.',
  },
  {
    id: 'p3-wc-06',
    topicId: 'story-sequencing',
    question: 'Arrange these events in logical cause-and-effect order: (1) The owner hugged her puppy warmly. (2) Ethan read the phone number on its collar. (3) The siblings spotted a shivering puppy.',
    options: ['3 → 2 → 1', '2 → 3 → 1', '1 → 2 → 3'],
    answer: '3 → 2 → 1',
    explanation: 'They must spot the puppy (3) before reading its collar tag (2), leading to the reunion (1).',
  },
  {
    id: 'p3-wc-07',
    topicId: 'creative-story',
    question: 'Which ending is the most satisfying and imaginative for a story about returning a lost wallet?',
    options: [
      'Suddenly I woke up in bed and realised it was all a dream.',
      'Walking home beneath the golden sky, Ravi beamed proudly, knowing his honesty had saved someone’s day.',
      'Then we went home, ate rice, and brushed our teeth.',
    ],
    answer: 'Walking home beneath the golden sky, Ravi beamed proudly, knowing his honesty had saved someone’s day.',
    explanation: 'It closes with earned pride and a meaningful takeaway instead of dream or bedtime clichés.',
  },
  {
    id: 'p3-wc-08',
    topicId: 'descriptive-writing',
    question: 'Which sentence uses “Show, don’t tell” to express that Amir was nervous before stepping on stage?',
    options: [
      'Amir felt very nervous and scared.',
      'Amir’s palms grew clammy and his heart hammered loudly as he gripped his cue card.',
      'Amir was not brave at that time.',
    ],
    answer: 'Amir’s palms grew clammy and his heart hammered loudly as he gripped his cue card.',
    explanation: 'Clammy palms, a hammering heart, and gripping the card show nervousness vividly.',
  },
  {
    id: 'p3-wc-09',
    topicId: 'narrative-writing',
    question: 'Which sentence keeps PAST TENSE consistent across a 100+ word narrative?',
    options: [
      'Last Saturday, Siti dashed beneath the wooden pavilion and helps Mum dry the picnic basket.',
      'Last Saturday, Siti dashed beneath the wooden pavilion and helped Mum dry the picnic basket.',
      'Last Saturday, Siti dashes beneath the wooden pavilion and helped Mum dry the picnic basket.',
    ],
    answer: 'Last Saturday, Siti dashed beneath the wooden pavilion and helped Mum dry the picnic basket.',
    explanation: 'Both narration verbs (“dashed” and “helped”) stay locked in the simple past tense.',
  },
  {
    id: 'p3-wc-10',
    topicId: 'beginning-middle-ending',
    question: 'Which opening line is the strongest HOOK for a sudden-rain composition?',
    options: [
      'CRACK! A deafening clap of thunder rattled the bus shelter just as Ethan stepped off the kerb.',
      'Yesterday morning, I woke up at six-thirty, washed my face, and ate toast.',
      'In this composition I will write about rain.',
    ],
    answer: 'CRACK! A deafening clap of thunder rattled the bus shelter just as Ethan stepped off the kerb.',
    explanation: 'The Sound Hook drops the reader straight into the action instead of morning-routine fluff.',
  },
  {
    id: 'p3-wc-11',
    topicId: 'dialogue-writing',
    question: 'Choose the sentence with accurate dialogue punctuation and a vivid reporting verb:',
    options: [
      '“Stay quiet so we don’t startle the bird,” whispered Maya softly.',
      '“Stay quiet so we don’t startle the bird”, Whispered Maya softly.',
      'Maya whispered “stay quiet so we don’t startle the bird”.',
    ],
    answer: '“Stay quiet so we don’t startle the bird,” whispered Maya softly.',
    explanation: 'Comma sits inside closing speech marks, “whispered” stays lowercase, and spoken words start with a capital.',
  },
  {
    id: 'p3-wc-12',
    topicId: 'editing-proofreading',
    question: 'Pick the sentence that passes the full C.U.P.S. British English proofreading check:',
    options: [
      'on sunday, i realised my favorite blue umberella was still dry.',
      'On Sunday, I realised my favourite blue umbrella was still dry.',
      'On Sunday, I realized my favourite blue umbrella was still dry',
    ],
    answer: 'On Sunday, I realised my favourite blue umbrella was still dry.',
    explanation: 'Capitals (“On”, “Sunday”, “I”), British spellings (“realised”, “favourite”, “umbrella”), comma, and full stop are all accurate.',
  },
];

// Guided 100+ word Primary 3 Composition Model & Checklist for capstone reference
export const COMPOSITION_MODEL = {
  title: 'Kindness in the Rain (114 Words · Singapore P3 Model)',
  wordCount: 114,
  paragraphs: [
    'PITTER-PATTER! Heavy raindrops drummed loudly against the shelter roof as Wei Ming waited at the bus stop on Friday afternoon. Dark storm clouds loomed overhead, turning the road into a mirror of silver puddles.',
    'Beside him, a frail elderly lady struggled to balance two bulging paper grocery bags. Watching her shiver in the chilly breeze, Wei Ming snapped open his bright yellow umbrella and tilted it gently above her head. “Let’s share my umbrella until the bus arrives, Auntie!” he offered warmly.',
    'A relieved smile lit up the lady’s wrinkled face. Soon, the green bus rolled up. Helping her board safely, Wei Ming waved goodbye, proud that one small act of kindness had brightened a stormy afternoon.',
  ],
  checklist: [
    '100+ words (114 words) across 3 clear Beginning–Middle–Ending paragraphs',
    'Engaging Sound Hook (“PITTER-PATTER!”) + sensory details (drummed, silver puddles, shiver)',
    'Consistent past tense narration + 1 accurately punctuated line of dialogue',
    'British English spelling & clean C.U.P.S. capitals and punctuation',
  ],
};
