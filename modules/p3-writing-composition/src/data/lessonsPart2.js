// Primary 3 English Writing & Composition — Units 7 to 12 (Singapore MOE Syllabus, British English)
export const LESSONS_PART_2 = [
  {
    id: 'creative-story',
    number: 7,
    phase: 'Part 3 · Storytelling Flow',
    title: 'Creative Story Writing',
    subtitle: 'Sparkling Plot Ideas, Believable Characters & Imaginative Endings',
    image: './assets/dialogue-stage-scene.jpg',
    labType: 'creative-story',
    intro:
      'What makes one composition stand out from twenty others? Fresh plot ideas, characters with clear feelings, and an ending that feels both surprising and meaningful!',
    definition:
      'Creative story writing combines an engaging problem (plot), relatable characters with distinct traits, and an imaginative yet believable ending.',
    objectives: [
      'Brainstorm fresh plot twists using the "What if...?" question.',
      'Shape memorable characters through actions, dialogue, and traits.',
      'Write satisfying, imaginative endings that avoid clichés like "It was all a dream".',
    ],
    sections: [
      {
        code: '7.1',
        title: 'Plot Ideas and Memorable Characters',
        visualId: 'cre-plot',
        concept:
          'Great plots start with an everyday setting plus one interesting twist ("What if...?"). Give your main character a clear goal, a flaw or worry, and a brave or kind choice that moves the story forward.',
        howToUse: [
          { name: 'The "What If…?" Spark', desc: 'Library visit → "What if a glowing bookmark fell out of an old book?"' },
          { name: 'Character Traits', desc: 'Show whether a character is shy, clumsy, resourceful, or kind through what they do.' },
          { name: 'Avoid Overused Clichés', desc: 'Skip "I woke up and it was all a dream" — solve the real problem in the story!' },
        ],
        examples: [
          { before: 'Plot spark: ', clue: 'What if the school bell rang early', after: ' and nobody noticed the lost kitten inside the cupboard?' },
          { before: 'Trait shown: ', clue: 'Though Jia Hui felt nervous on stage,', after: ' she took a deep breath and stepped up to help her partner.' },
          { before: 'Character contrast: ', clue: 'Carefree Ben', after: ' forgot his raincoat, while ', clue2: 'prepared Siti', after2: ' carried two.' },
          { before: 'Meaningful twist: ', clue: 'Inside the dusty envelope', after: ' lay a faded map of the old school garden.' },
        ],
        remember: 'Every strong story pairs an intriguing "What if…?" problem with a character who acts to solve it.',
      },
      {
        code: '7.2',
        title: 'Crafting Imaginative Endings',
        visualId: 'cre-endings',
        concept:
          'A rushed ending like "We went home. The end." leaves readers flat. End with a clear resolution, a character’s changed feeling, a lesson learnt, or a warm closing image.',
        howToUse: [
          { name: 'Lesson-Learnt Ending', desc: 'Show what the character realised ("From that day onwards, Noah checked his bag every night.").' },
          { name: 'Warm Circle Ending', desc: 'Connect back to the beginning ("As the rainbow faded, the picnic tasted sweeter than ever.").' },
          { name: 'Hopeful / Funny Twist', desc: 'End with a smile or promise ("Next time, Grandpa joked, we will bring two umbrellas!").' },
        ],
        examples: [
          { before: 'Lesson ending: ', clue: 'Wei Ming realised that', after: ' a small act of kindness can brighten someone’s entire day.' },
          { before: 'Warm image: ', clue: 'Tucking the rescued puppy gently into its basket,', after: ' the children waved goodbye with proud smiles.' },
          { before: 'Hopeful ending: ', clue: 'Holding her new library card tightly,', after: ' Maya could not wait for next Saturday’s adventure.' },
          { before: 'Never write: ', clue: 'Instead of "I woke up",', after: ' finish the real problem the characters worked hard to solve!' },
        ],
        remember: 'Great endings show how the problem is solved, how the character feels, and what they learnt.',
      },
    ],
    mistakes: [
      { wrong: 'Suddenly an alien landed and fixed everything. Then I woke up. It was all a dream.', right: 'Keep solutions believable within your story world and solve the problem yourself.', why: '"It was all a dream" and magic shortcuts weaken your story’s payoff.' },
      { wrong: 'We went home. I ate dinner and slept. The end.', right: 'Walking home together, Afiq grinned proudly, knowing his honesty had saved the day.', why: 'Avoid tired bedtime endings that have nothing to do with the story.' },
      { wrong: 'Introducing 7 unrelated characters with no main hero.', right: 'Focus on 2–3 clear characters so readers care about what happens to them.', why: 'Too many characters crowd a short Primary 3 composition.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-7a',
        question: 'Which ending is the MOST creative and satisfying for a story about returning a lost wallet?',
        options: [
          'Then I went home, brushed my teeth, and went to sleep.',
          'Suddenly I woke up in bed and realised it was all a dream.',
          'With a grateful smile, the uncle shook Ravi’s hand, leaving Ravi glowing with pride all the way home.',
        ],
        answer: 'With a grateful smile, the uncle shook Ravi’s hand, leaving Ravi glowing with pride all the way home.',
        hint: 'Look for an ending connected to the story with emotion and pride.',
        explanation: 'It wraps up the real problem warmly without falling back on bedtime or dream clichés.',
      },
      {
        id: 'p3-wc-lc-7b',
        question: 'Which question helps you invent a fresh story plot?',
        options: ['How many pages is my notebook?', 'What if something unexpected happens during an ordinary day?', 'What colour is my pen?'],
        answer: 'What if something unexpected happens during an ordinary day?',
        hint: 'Think of the plot-spark question writers ask.',
        explanation: 'Asking "What if...?" turns an ordinary setting into an exciting story problem.',
      },
    ],
    summary: [
      'Start with an ordinary scene and ask "What if...?" to spark a fresh plot.',
      'Focus on 2–3 memorable characters whose actions show their traits.',
      'Finish with a meaningful ending (lesson learnt, warm feeling, or circle-back) — no dream or bedtime clichés!',
    ],
    audioText:
      'Unit Seven: Creative Story Writing. Invent sparkling plot ideas, build memorable characters, and craft imaginative endings that leave your reader smiling.',
  },
  {
    id: 'descriptive-writing',
    number: 8,
    phase: 'Part 3 · Storytelling Flow',
    title: 'Descriptive Writing',
    subtitle: 'Five Senses, Strong Verbs & "Show, Don’t Tell"',
    image: './assets/hawker-market-scene.jpg',
    labType: 'descriptive-writing',
    intro:
      'Descriptive writing lets your reader step right inside the scene — seeing the colours, hearing the bustle, smelling the food, and feeling every emotion without simply being told.',
    definition:
      'Descriptive writing uses the five senses, vivid strong verbs, and "Show, don’t tell" clues so readers picture scenes and feel emotions directly.',
    objectives: [
      'Describe settings using the five senses (sight, sound, smell, taste, touch).',
      'Replace weak, plain verbs ("walked", "ate") with strong action verbs ("strolled", "devoured").',
      'Use "Show, don’t tell" body language and sensory clues for emotions.',
    ],
    sections: [
      {
        code: '8.1',
        title: 'Using the Five Senses and Strong Verbs',
        visualId: 'desc-senses',
        concept:
          'Imagine walking into a morning hawker market. Instead of writing "The market was busy and nice", invite the reader’s five senses and pick strong verbs that carry energy on their own.',
        howToUse: [
          { name: 'Sight & Sound', desc: 'Bright red rambutans, glowing lanterns · sizzling woks, cheerful chatter.' },
          { name: 'Smell, Taste & Touch', desc: 'Fragrant broth, sweet juicy mango, warm steam rising against cool morning air.' },
          { name: 'Strong Verbs', desc: 'Swap "walked slowly" → "strolled" · "looked quickly" → "glanced" · "rained hard" → "poured".' },
        ],
        examples: [
          { before: 'Smell + Sight: ', clue: 'Fragrant steam curled', after: ' above bowls of golden noodles.' },
          { before: 'Sound: ', clue: 'Raindrops drummed loudly', after: ' against the metal roof of the shelter.' },
          { before: 'Strong verb: Instead of "ran fast", write: ', clue: 'Ethan sprinted', after: ' across the courtyard.' },
          { before: 'Touch + Taste: ', clue: 'The icy mango dessert', after: ' melted smoothly on Siti’s tongue.' },
        ],
        remember: 'Pick 2–3 sensory clues plus strong verbs to paint a vivid picture without listing all five senses mechanically.',
      },
      {
        code: '8.2',
        title: 'Show, Don’t Tell Emotions and Scenes',
        visualId: 'desc-show',
        concept:
          '"Telling" states an emotion in a dry label: "Amir was scared." "Showing" describes what Amir’s body, voice, and surroundings do so the reader feels his fear automatically!',
        howToUse: [
          { name: 'Showing Fear / Nervousness', desc: 'Tell: "She was scared." → Show: "Her knees trembled and her heart thumped like a drum."' },
          { name: 'Showing Joy / Excitement', desc: 'Tell: "He was happy." → Show: "A wide grin lit up his face and he punched the air."' },
          { name: 'Showing Anger / Embarrassment', desc: 'Tell: "He was embarrassed." → Show: "His cheeks turned crimson and he stared at his shoes."' },
        ],
        examples: [
          { before: 'Showing cold: ', clue: 'Teeth chattering,', after: ' the soaked puppy curled tightly into a ball.' },
          { before: 'Showing surprise: ', clue: 'Jia Hui’s jaw dropped', after: ' as the confetti burst from the box.' },
          { before: 'Showing exhaustion: ', clue: 'Beads of sweat trickled down', after: ' Ravi’s forehead as he crossed the finish line.' },
          { before: 'Showing relief: ', clue: 'A long sigh escaped', after: ' Mum’s lips when she spotted the lost bag.' },
        ],
        remember: 'Ask: "What would a camera see and hear?" Show hands, eyes, posture, and sounds instead of just naming the feeling!',
      },
    ],
    mistakes: [
      { wrong: 'The food was very nice and smelled very nice and tasted very nice.', right: 'The crispy, golden curry puff smelled spiced and warm, crunching deliciously with every bite.', why: 'Replacing "very nice" with sensory details makes descriptions come alive.' },
      { wrong: 'Siti was very angry. She was very, very mad.', right: 'Siti clenched her fists, her eyebrows knitting together as she bit her lip.', why: 'Repeating "very" still only tells; body clues show the emotion vividly.' },
      { wrong: 'He walked slowly and sadly across the very big room.', right: 'He trudged across the echoing hall with drooping shoulders.', why: 'One strong verb ("trudged") replaces a weak verb + adverb.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-8a',
        question: 'Which sentence best SHOWS that Noah was nervous before his speech?',
        options: [
          'Noah felt very nervous and scared.',
          'Noah’s palms grew sweaty and his fingers tapped nervously against his cue card.',
          'Noah was not calm at all.',
        ],
        answer: 'Noah’s palms grew sweaty and his fingers tapped nervously against his cue card.',
        hint: 'Look for physical body clues you could see on camera.',
        explanation: 'Sweaty palms and tapping fingers show nervousness vividly without simply naming it.',
      },
      {
        id: 'p3-wc-lc-8b',
        question: 'Which strong verb best replaces "ate very hungrily" in: "After football training, the boys ___ their sandwiches."?',
        options: ['touched', 'devoured', 'walked'],
        answer: 'devoured',
        hint: 'Which verb means eating quickly and hungrily?',
        explanation: '"Devoured" packs hunger and speed into a single vivid verb.',
      },
    ],
    summary: [
      'Invite the five senses (sight, sound, smell, taste, touch) to bring places to life.',
      'Choose strong, exact verbs like sprinted, whispered, peered, and devoured.',
      'Show emotions with facial expressions, voice, and body language rather than flat labels.',
    ],
    audioText:
      'Unit Eight: Descriptive Writing. Learn to paint scenes with the five senses, replace plain words with strong verbs, and use Show, Do Not Tell to bring emotions to life.',
  },
  {
    id: 'narrative-writing',
    number: 9,
    phase: 'Part 4 · Composition Mastery',
    title: 'Narrative Writing',
    subtitle: 'Consistent Past Tense & Coherent 100+ Word Story Flow',
    image: './assets/park-lost-puppy-scene.jpg',
    labType: 'narrative-writing',
    intro:
      'Most Primary 3 stories happened in the past ("Last Sunday...", "Yesterday..."). Keeping your past tense consistent and pacing your story to 100+ words makes your narrative smooth from first line to last.',
    definition:
      'Narrative writing tells a connected story in consistent past tense, pacing the Beginning, Middle, and Ending cleanly across ~100 words or more.',
    objectives: [
      'Keep verbs consistently in the past tense throughout a narrative (except inside spoken dialogue).',
      'Spot and fix accidental jumps into present tense mid-story.',
      'Pace a coherent 100+ word composition across Beginning, Middle, and Ending paragraphs.',
    ],
    sections: [
      {
        code: '9.1',
        title: 'Consistent Simple Past Tense in Stories',
        visualId: 'nar-tense',
        concept:
          'When writing a past-tense story, every narration verb must stay in the past tense (walked, saw, hurried, found — NOT walks, sees, hurries). Only words inside speech marks ("I am lost!") can use present tense.',
        howToUse: [
          { name: 'Narration Verbs = Past', desc: 'Regular (-ed: helped, cheered) and irregular (ran, saw, gave, held, bought).' },
          { name: 'Dialogue Exception', desc: 'Inside quotes, characters speak in the moment: "Look, Mum! That puppy is shivering!"' },
          { name: 'Watch "Did" & "Could"', desc: 'After "did not" or "could", use the base verb: "did not notice", "could see".' },
        ],
        examples: [
          { before: 'Consistent past: Last Sunday, Mei ', clue: 'strolled', after: ' into the park and ', clue2: 'spotted', after2: ' a puppy.' },
          { before: 'Irregular past: Afiq ', clue: 'caught', after: ' the runaway hat before it ', clue2: 'fell', after2: ' into the drain.' },
          { before: 'Dialogue exception: ', clue: '“We must find its owner!”', after: ' Ravi ', clue2: 'exclaimed', after2: '.' },
          { before: 'Did-rule check: He ', clue: 'did not hear', after: ' the footsteps behind him.' },
        ],
        remember: 'Lock your story narrator in the PAST tense from start to finish — present tense belongs only inside speech marks!',
      },
      {
        code: '9.2',
        title: 'Writing a Coherent 100+ Word Story Flow',
        visualId: 'nar-flow',
        concept:
          'Singapore Primary 3 compositions expect ~100 words or more of connected storytelling. A great way to hit 100+ words naturally without padding is the 25–55–25 pacing blueprint across 3–4 paragraphs.',
        howToUse: [
          { name: 'Paragraph 1 (~25–30 words)', desc: 'When, Where, Who, and what they were doing before the problem.' },
          { name: 'Paragraphs 2–3 (~55–70 words)', desc: 'The unexpected problem, feelings, actions taken, and 1–2 lines of dialogue.' },
          { name: 'Final Paragraph (~25–30 words)', desc: 'How it ended, character relief/gratitude, and the lesson or closing image.' },
        ],
        examples: [
          { before: 'Opening (~25w): ', clue: 'On a sunny Saturday afternoon,', after: ' Siti and Ethan strolled along the leafy park path, enjoying the cool breeze.' },
          { before: 'Middle (~60w): ', clue: 'Suddenly, a soft whimper caught their ears.', after: ' Tucked under a wooden bench sat a shivering brown puppy with a blue collar tag...' },
          { before: 'Ending (~25w): ', clue: 'Minutes later, the relieved owner hurried over', after: ' and thanked the children warmly for their kindness.' },
          { before: 'Word count check: ', clue: '25 + 60 + 25 = 110 words', after: ' — crisp, focused, and over 100 words!' },
        ],
        remember: 'Never pad with empty lines! Reach 100+ words naturally using actions, sensory details, feelings, and short dialogue.',
      },
    ],
    mistakes: [
      { wrong: 'Yesterday, Ethan walked to the gate. Suddenly he sees a puppy and runs to help it.', right: 'Yesterday, Ethan walked to the gate. Suddenly, he saw a puppy and ran to help it.', why: 'Jumping from past ("walked") to present ("sees", "runs") breaks tense consistency.' },
      { wrong: 'She did not went into the rain without her coat.', right: 'She did not go into the rain without her coat.', why: 'Use the base verb ("go") after "did not".' },
      { wrong: 'Writing a 35-word summary instead of a full narrative.', right: 'Build a 3-to-4 paragraph narrative (~100–130 words) with clear actions and feelings.', why: 'P3 examiners look for developed events, not a two-line summary.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-9a',
        question: 'Fix the tense slip: "Last Friday, Jun Jie opened his umbrella and ___ the elderly lady across the street."',
        options: ['helps', 'helped', 'helping'],
        answer: 'helped',
        hint: '"Last Friday" and "opened" set the story in the past tense.',
        explanation: '"Helped" matches "opened" in consistent simple past tense.',
      },
      {
        id: 'p3-wc-lc-9b',
        question: 'Which plan helps you write a smooth 100+ word P3 narrative without rambling?',
        options: [
          'Repeat the same sentence three times to add words.',
          'Write ~25 words for Beginning, ~55+ words for Middle problem/actions, and ~25 words for Ending.',
          'Put all 100 words into one single sentence.',
        ],
        answer: 'Write ~25 words for Beginning, ~55+ words for Middle problem/actions, and ~25 words for Ending.',
        hint: 'Think of the balanced 25–55–25 story pacing blueprint.',
        explanation: 'Balancing Beginning, Middle, and Ending keeps your 100+ word story focused and engaging.',
      },
    ],
    summary: [
      'Keep every narration verb in the past tense (only spoken words inside quotes may use present tense).',
      'Watch irregular past forms (caught, held, saw, brought) and base verbs after "did not".',
      'Use the ~25 / ~55+ / ~25 word pacing guide to build a coherent 100+ word composition.',
    ],
    audioText:
      'Unit Nine: Narrative Writing. Master consistent past tense from start to finish and pace your stories smoothly past one hundred words.',
  },
  {
    id: 'beginning-middle-ending',
    number: 10,
    phase: 'Part 4 · Composition Mastery',
    title: 'Beginning, Middle & Ending',
    subtitle: 'Hook & Intro → Problem & Climax → Resolution',
    image: './assets/four-frame-picnic-scene.jpg',
    labType: 'beginning-middle-ending',
    intro:
      'Every memorable story climbs a Story Mountain! You hook your reader at the Beginning, build excitement up to the Climax in the Middle, and guide everyone safely down to a clear Ending.',
    definition:
      'Story structure organises a narrative into a captivating Beginning (Hook + Intro), an exciting Middle (Problem rising to Climax), and a satisfying Ending (Resolution).',
    objectives: [
      'Open with an engaging Hook (action, sound, dialogue, or setting) instead of boring formulas.',
      'Build tension from the Problem up to the most exciting turning point (Climax).',
      'Write a clear Resolution that ties up the story and shows character growth.',
    ],
    sections: [
      {
        code: '10.1',
        title: 'Hooks and Setting the Beginning',
        visualId: 'bme-hook',
        concept:
          'Skip tired openings like "One sunny day, I woke up at 7 a.m. and brushed my teeth." Instead, start right near the story moment with an Action Hook, Sound Hook, or Dialogue Hook, then smoothly name Who, Where, and When.',
        howToUse: [
          { name: 'Action Hook', desc: '"Gripping his yellow umbrella tightly, Wei Ming dashed towards the bus shelter."' },
          { name: 'Sound / Weather Hook', desc: '"CRACK! A deafening rumble of thunder shook the windowpanes."' },
          { name: 'Dialogue Hook', desc: '"‘Quick, everyone, grab the picnic basket!’ Mum called out cheerfully."' },
        ],
        examples: [
          { before: 'Sound hook: ', clue: 'Pitter-patter!', after: ' Heavy raindrops tapped loudly against the bus-stop roof.' },
          { before: 'Dialogue hook: ', clue: '“Look under that bench, Ethan!”', after: ' Mei Ling whispered softly.' },
          { before: 'Action hook: ', clue: 'Balancing two bulging bowls of noodles,', after: ' Amir squeezed carefully past the cheering crowd.' },
          { before: 'Setting follow-up: ', clue: 'It was Saturday afternoon,', after: ' and the neighbourhood park was unusually quiet.' },
        ],
        remember: 'Hook the reader in Line 1 with Sound, Dialogue, or Action, then quickly anchor Who, Where, and When.',
      },
      {
        code: '10.2',
        title: 'Building the Problem, Climax and Resolution',
        visualId: 'bme-climax',
        concept:
          'The Middle is the heart of your Story Mountain. First a Problem appears; next the characters try to solve it and reach the Climax (the tense turning point). Finally, the Resolution solves the problem cleanly.',
        howToUse: [
          { name: '1. Problem (Rising Action)', desc: 'Something goes wrong — the rain pours, a wallet falls, or a puppy is lost.' },
          { name: '2. Climax (Mountain Peak)', desc: 'The most tense or exciting moment when the hero makes a big choice or acts bravely.' },
          { name: '3. Resolution (Ending)', desc: 'The outcome of the hero’s choice, warm relief, and a clear lesson or takeaway.' },
        ],
        examples: [
          { before: 'Problem: ', clue: 'Just as they laid out the mat,', after: ' icy raindrops began drenching the grass.' },
          { before: 'Climax: ', clue: 'Heart pounding,', after: ' Ravi sprinted across the wet court to catch the runaway puppy before it reached the road!' },
          { before: 'Resolution: ', clue: 'Safe at last,', after: ' the grateful owner hugged her puppy and praised Ravi’s quick thinking.' },
          { before: 'Takeaway: ', clue: 'That afternoon taught the friends', after: ' that staying calm in a storm helps everyone.' },
        ],
        remember: 'Every Story Mountain needs a real Peak (Climax) before climbing smoothly down to the Resolution.',
      },
    ],
    mistakes: [
      { wrong: 'Starting every composition with "Last week I woke up, brushed my teeth, ate breakfast, and..."', right: 'Start directly at the interesting setting or event with a Hook.', why: 'Morning routines waste words before the real story even starts.' },
      { wrong: 'Writing 60 words on the Beginning and only 15 words on the Problem and Ending.', right: 'Spend the most words on the Middle (Problem → Climax) where the real action happens.', why: 'Readers care most about how the problem builds and gets solved.' },
      { wrong: 'Ending right at the climax without showing how the problem was resolved.', right: 'Add a clear Resolution explaining what happened after the exciting moment.', why: 'Without a resolution, the story feels cut off mid-air.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-10a',
        question: 'Which opening sentence is the strongest HOOK for a rainy-day story?',
        options: [
          'Last Sunday I woke up at seven o’clock and brushed my teeth.',
          'BOOM! A sudden clap of thunder startled everyone waiting at the bus stop.',
          'This story is about rain.',
        ],
        answer: 'BOOM! A sudden clap of thunder startled everyone waiting at the bus stop.',
        hint: 'Look for a sound or action hook that drops the reader straight into the scene.',
        explanation: 'The sound hook "BOOM!" grabs attention immediately and sets the stormy mood.',
      },
      {
        id: 'p3-wc-lc-10b',
        question: 'On a Story Mountain, what is the CLIMAX?',
        options: [
          'The title at the top of the page',
          'The most exciting or tense turning point where the main action happens',
          'The closing sentence thanking the reader',
        ],
        answer: 'The most exciting or tense turning point where the main action happens',
        hint: 'Think of the highest peak of the Story Mountain.',
        explanation: 'The climax is the peak of tension before the story moves into the resolution.',
      },
    ],
    summary: [
      'Begin with a Sound, Action, or Dialogue Hook instead of boring morning-routine openings.',
      'Build the Middle from Problem up to a clear Climax peak.',
      'Close with a neat Resolution showing the outcome, feelings, and lesson learnt.',
    ],
    audioText:
      'Unit Ten: Beginning, Middle and Ending. Climb the Story Mountain with an exciting hook, a tense climax, and a satisfying resolution.',
  },
  {
    id: 'dialogue-writing',
    number: 11,
    phase: 'Part 4 · Composition Mastery',
    title: 'Dialogue Writing',
    subtitle: 'Speech Marks, Commas, Vivid Reporting Verbs & New Lines',
    image: './assets/dialogue-stage-scene.jpg',
    labType: 'dialogue-writing',
    intro:
      'A few lines of well-punctuated dialogue make characters sound alive! In Primary 3 compositions, dialogue reveals feelings quickly — as long as speech marks, commas, and new lines are exact.',
    definition:
      'Dialogue writing records exact spoken words inside speech marks ("...") with accurate commas, capital letters, vivid reporting verbs, and a new line for each speaker.',
    objectives: [
      'Place speech marks, commas, capital letters, and end marks accurately in direct speech.',
      'Start a new line whenever a different character speaks.',
      'Replace overused "said" with vivid reporting verbs like whispered, exclaimed, and pleaded.',
    ],
    sections: [
      {
        code: '11.1',
        title: 'Speech Marks, Commas and New Lines',
        visualId: 'dia-marks',
        concept:
          'Speech marks ("...") hug ONLY the exact words coming out of the speaker’s mouth. Always separate the speaker tag from the speech with a comma (or ? / !), start spoken words with a capital letter, and give every new speaker a fresh line.',
        howToUse: [
          { name: 'Tag First', desc: 'Mum asked, "Did you pack your raincoat?" (Comma before quotes, ? inside closing quotes).' },
          { name: 'Speech First', desc: '"Watch out for that puddle!" warned Afiq. (! inside quotes; "warned" stays lowercase).' },
          { name: 'New Speaker = New Line', desc: 'Every time the speaker changes, press Enter and start on a brand-new line.' },
        ],
        examples: [
          { before: 'Tag first: Siti smiled and said, ', clue: '“Let’s share my umbrella!”', after: '' },
          { before: 'Speech first: ', clue: '“Whose puppy is this?”', after: ' asked Ethan gently.' },
          { before: 'New line 1: ', clue: '“Are you alright, Auntie?”', after: ' asked Wei Ming.' },
          { before: 'New line 2: ', clue: '“Yes, thank you, dear!”', after: ' the elderly lady replied warmly.' },
        ],
        remember: 'Keep punctuation INSIDE the closing speech marks, use a comma before quotes, and give each new speaker a new line!',
      },
      {
        code: '11.2',
        title: 'Vivid Reporting Verbs',
        visualId: 'dia-verbs',
        concept:
          'Saying "said" five times in a row sounds flat. Vivid reporting verbs tell the reader HOW the character spoke — softly, excitedly, urgently, or cheerfully — in a single word!',
        howToUse: [
          { name: 'Quiet / Secretive', desc: 'whispered, murmured, muttered ("Let’s not wake the baby," whispered Mei).' },
          { name: 'Loud / Excited / Surprised', desc: 'exclaimed, cheered, gasped, shouted ("We won the trophy!" cheered the team).' },
          { name: 'Asking / Begging / Answering', desc: 'enquired, pleaded, replied, explained ("Please help me look," pleaded Amir).' },
        ],
        examples: [
          { before: 'Surprise: “A rainbow!” ', clue: 'exclaimed', after: ' Jia Hui, pointing at the sky.' },
          { before: 'Softly: “It is sleeping,” ', clue: 'whispered', after: ' Ethan so he would not startle the kitten.' },
          { before: 'Urgently: “Mind the slippery steps!” ', clue: 'warned', after: ' the bus driver.' },
          { before: 'Happily: “These mango slices are delicious!” ', clue: 'giggled', after: ' little Sara.' },
        ],
        remember: 'Use 1–3 well-placed lines of dialogue with vivid reporting verbs like whispered, exclaimed, or pleaded — don’t turn the whole story into a chat script!',
      },
    ],
    mistakes: [
      { wrong: 'Ravi said “Look at the rainbow”!', right: 'Ravi exclaimed, “Look at the rainbow!”', why: 'Place a comma before opening speech marks and keep “!” inside the closing speech marks.' },
      { wrong: '“Where is the hall?” Asked Siti.', right: '“Where is the hall?” asked Siti.', why: 'The reporting verb "asked" after a question mark stays lowercase (only names start with a capital).' },
      { wrong: '“Are you ready?” asked Ben. “Almost!” replied Maya.', right: 'Put Maya’s reply on a NEW line below Ben’s line.', why: 'Every change of speaker needs a new line so readers never lose track.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-11a',
        question: 'Which dialogue sentence is punctuated 100% accurately?',
        options: [
          '“Let’s shelter under the pavilion”, suggested Dad.',
          '“Let’s shelter under the pavilion,” suggested Dad.',
          '“let’s shelter under the pavilion,” Suggested Dad.',
        ],
        answer: '“Let’s shelter under the pavilion,” suggested Dad.',
        hint: 'Check the comma position and capitalisation of "suggested".',
        explanation: 'The comma sits inside the closing speech marks, and "suggested" starts lowercase.',
      },
      {
        id: 'p3-wc-lc-11b',
        question: 'Choose the best reporting verb: "‘Stay quiet so the bird does not fly away,’ ___ Siti softly."',
        options: ['shouted', 'whispered', 'boasted'],
        answer: 'whispered',
        hint: 'They are trying to stay quiet and speak softly.',
        explanation: '"Whispered" matches speaking softly and quietly.',
      },
    ],
    summary: [
      'Put speech marks around exact spoken words and keep commas, ? and ! inside the closing mark.',
      'Start a new line whenever a different character speaks.',
      'Use vivid reporting verbs like whispered, exclaimed, pleaded, and warned instead of repeating "said".',
    ],
    audioText:
      'Unit Eleven: Dialogue Writing. Punctuate direct speech accurately with speech marks, commas, and new lines, and bring voices alive with vivid reporting verbs.',
  },
  {
    id: 'editing-proofreading',
    number: 12,
    phase: 'Part 4 · Composition Mastery',
    title: 'Editing and Proofreading',
    subtitle: 'Spotting and Fixing Spelling, Punctuation, Tense & Capital Errors',
    image: './assets/proofreading-desk-scene.jpg',
    labType: 'editing-proofreading',
    intro:
      'Great writers are also careful editors! Spending three minutes proofreading your composition at the end catches careless spelling, punctuation, capital letter, and tense slips before you hand it in.',
    definition:
      'Editing and proofreading means reviewing your finished draft systematically to fix Capitals, Understanding/Flow, Punctuation, Spelling, and Tense.',
    objectives: [
      'Use the C.U.P.S. checklist (Capitals, Understanding, Punctuation, Spelling) on any draft.',
      'Spot and correct British English spelling mistakes and tense slips.',
      'Verify that your composition flows smoothly past 100 words with clear paragraphs.',
    ],
    sections: [
      {
        code: '12.1',
        title: 'Checking Spelling, Capitals and Punctuation',
        visualId: 'edit-cups',
        concept:
          'Never try to check everything in one rushed glance! Read your draft once for Capitals and Punctuation, and a second time specifically for British English Spelling (favourite, colour, practise, realised).',
        howToUse: [
          { name: 'C — Capitals', desc: 'Sentence starts, the pronoun "I", names of people/places, and days of the week ("Saturday").' },
          { name: 'P — Punctuation', desc: 'Full stops, commas after connectors ("Suddenly,"), apostrophes ("it’s" vs "its"), and speech marks.' },
          { name: 'S — Spelling (British English)', desc: 'Check common P3 traps: favourite, colour, neighbour, umbrella, suddenly, grateful, realised.' },
        ],
        examples: [
          { before: 'Capital fixed: ', clue: 'On Saturday, I', after: ' visited East Coast Park with ', clue2: 'Aunt Mei', after2: '.' },
          { before: 'Spelling fixed: My ', clue: 'favourite colour', after: ' is emerald green. (British English)' },
          { before: 'Apostrophe fixed: ', clue: 'It’s', after: ' going to rain soon, so grab ', clue2: 'your', after2: ' umbrella!' },
          { before: 'Comma fixed: ', clue: 'After that,', after: ' we wiped the bench dry.' },
        ],
        remember: 'Check Capitals, Punctuation, and British English Spelling one pass at a time!',
      },
      {
        code: '12.2',
        title: 'Checking Tense, Clarity and 100+ Word P3 Flow',
        visualId: 'edit-flow',
        concept:
          'Now read your entire story aloud in your head (or whisper softly). Listen for missing words, accidental jumps from past tense to present tense, repeated words, and check that your BME story reaches ~100+ words naturally.',
        howToUse: [
          { name: 'Tense Check', desc: 'Circle every action verb outside speech marks — make sure all are past tense!' },
          { name: 'Clarity & Repetition Check', desc: 'Swap repeated "then" or "very happy" for connectors and Show-Don’t-Tell phrases.' },
          { name: 'P3 Composition Check', desc: 'Clear Beginning–Middle–Ending? ~100+ words? Vivid vocabulary? Accurate dialogue?' },
        ],
        examples: [
          { before: 'Tense fixed: Yesterday we ', clue: 'saw', after: ' (not "see") a bright rainbow.' },
          { before: 'Missing word fixed: The boy ', clue: 'was', after: ' holding a yellow umbrella.' },
          { before: 'Clarity fixed: Replace "very good day" → ', clue: 'an unforgettable afternoon', after: '.' },
          { before: 'Capstone check: ', clue: '105+ words · 3 paragraphs · 1–2 lines of dialogue', after: ' → Exam-ready!' },
        ],
        remember: 'Read your finished composition slowly sentence by sentence — your ears will catch mistakes your eyes skipped!',
      },
    ],
    mistakes: [
      { wrong: 'on sunday i went to marina bay with my neighbor.', right: 'On Sunday, I went to Marina Bay with my neighbour.', why: 'Capitalise sentence starts, "Sunday", "I", and proper names; use British spelling "neighbour".' },
      { wrong: 'Its raining hard, so we forgot our umberella.', right: 'It’s raining hard, so we forgot our umbrella.', why: '"It’s" means "It is", and "umbrella" has one "m" and double "ll".' },
      { wrong: 'Wei Ming smiled and gives the puppy a biscuit.', right: 'Wei Ming smiled and gave the puppy a biscuit.', why: 'Keep both narration verbs in the same past tense.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-12a',
        question: 'Which sentence has ZERO spelling, capital, or punctuation mistakes?',
        options: [
          'on saturday, i lost my favorite blue umbrella.',
          'On Saturday, I lost my favourite blue umbrella.',
          'On saturday, I lost my favourite blue umberella.',
        ],
        answer: 'On Saturday, I lost my favourite blue umbrella.',
        hint: 'Check capitals ("On", "Saturday", "I") and British spelling ("favourite", "umbrella").',
        explanation: 'All capitals, comma, and British spellings are accurate.',
      },
      {
        id: 'p3-wc-lc-12b',
        question: 'How many errors are in: "Suddenly, the puppy run across the road and barked loud."?',
        options: ['1 error', '2 errors (run → ran; loud → loudly)', '0 errors'],
        answer: '2 errors (run → ran; loud → loudly)',
        hint: 'Check verb tense consistency and the adverb modifying "barked".',
        explanation: '"Run" should be past tense "ran", and "loudly" (adverb) describes how it barked.',
      },
    ],
    summary: [
      'Use C.U.P.S.: Capitals, Understanding/Tense, Punctuation, and British Spelling.',
      'Read your composition sentence by sentence to catch tense slips and missing words.',
      'Confirm your P3 composition has Beginning–Middle–Ending, vivid details, and ~100+ words.',
    ],
    audioText:
      'Unit Twelve: Editing and Proofreading. Use the C-U-P-S checklist to polish capitals, punctuation, British spelling, past tense, and one-hundred-word story flow.',
  },
];
