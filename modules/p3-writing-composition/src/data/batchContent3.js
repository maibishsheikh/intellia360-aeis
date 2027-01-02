// P3 ENGLISH WRITING & COMPOSITION – BATCH 3 (Units 9–12)
// Progressive screen-by-screen learning decks (Beginner → Complete Understanding)

export const BATCH_CONTENT_3 = {
  'narrative-writing': {
    objective:
      'Students will maintain consistent simple past tense across narration and structure a coherent 100+ word composition.',
    subtopics: [
      {
        code: '9.1',
        title: 'Consistent Simple Past Tense in Stories',
        screens: [
          {
            title: 'Screen 1 – Locking Your Story in Past Tense',
            visualId: 'wd-tense-lock',
            visualCaption: 'Keep narration verbs in Past Tense from start to finish; present tense belongs only inside speech marks.',
            paragraphs: [
              'Most Primary 3 stories happened in the past (“Last Saturday…”, “Yesterday…”).',
              'Every narration verb outside speech marks must stay in the past tense — never slip into present tense mid-story!',
            ],
            examples: [
              'Wrong ✗: Last Sunday, Mei walked to the park and sees a puppy.',
              'Right ✓: Last Sunday, Mei walked to the park and saw a puppy.',
              'Dialogue exception ✓: “Look! That puppy is shivering!” whispered Ethan.',
            ],
          },
          {
            title: 'Screen 2 – Irregular Past Verbs & the “Did” Rule',
            table: {
              headers: ['Present (Avoid in Narration)', 'Past Tense ✓', 'After “did not” / “could”'],
              rows: [
                ['see / catch', 'saw / caught', 'did not see / could catch'],
                ['hold / give', 'held / gave', 'did not hold / could give'],
                ['bring / think', 'brought / thought', 'did not bring / could think'],
                ['run / fall', 'ran / fell', 'did not run / could fall'],
              ],
            },
            remember: 'After “did not” or “could”, ALWAYS switch back to the base verb (“did not notice”, never “did not noticed”).',
          },
          {
            title: 'Screen 3 – Tense Consistency Check',
            interactive: [
              {
                id: 'b3-nw-1',
                question: 'Fix the tense slip: “Yesterday, Afiq opened his umbrella and ___ the auntie.”',
                options: ['sheltered', 'shelters'],
                answer: 'sheltered',
                why: '“Yesterday” and “opened” require past tense “sheltered”.',
              },
              {
                id: 'b3-nw-2',
                question: 'Pick the sentence following the “did not” rule:',
                options: [
                  'She did not hear the footsteps behind her.',
                  'She did not heard the footsteps behind her.',
                ],
                answer: 'She did not hear the footsteps behind her.',
                why: 'Always use the base verb (“hear”) after “did not”.',
              },
            ],
          },
        ],
      },
      {
        code: '9.2',
        title: 'Writing a Coherent 100+ Word Story Flow',
        screens: [
          {
            title: 'Screen 1 – The 100+ Word Blueprint',
            visualId: 'wd-100word-map',
            visualCaption: '25–30w Beginning + 55–65w Middle + 25–30w Ending = Coherent 100+ word P3 composition.',
            paragraphs: [
              'Singapore Primary 3 compositions aim for around 100 words or more of smooth, connected storytelling.',
              'You do NOT reach 100 words by repeating words — you reach it by showing clear actions, character feelings, sensory details, and a short line of dialogue.',
            ],
          },
          {
            title: 'Screen 2 – Model 112-Word P3 Narrative',
            paragraphs: [
              'Read how 3 neat sections flow smoothly past 100 words:',
              'Beginning (28w): Last Saturday evening, Mei Ling and her brother Ethan strolled along the breezy park path, admiring the golden sky as families cycled happily past.',
              'Middle (59w): Suddenly, a soft whimper echoed from beneath a wooden bench. Peering underneath, Mei Ling spotted a shivering brown puppy tangled in its long blue leash. “Poor little fellow!” Ethan whispered gently, freeing the knot before reading the phone number printed on its shiny collar tag.',
              'Ending (25w): Minutes later, a relieved lady hurried over, hugged her pet tightly, and thanked the two siblings warmly for their quick kindness.',
            ],
            remember: '28 + 59 + 25 = 112 crisp words — focused, vivid, and consistent past tense!',
          },
          {
            title: 'Screen 3 – Pacing Check',
            interactive: [
              {
                id: 'b3-nw-3',
                question: 'Your story draft is only 55 words. What is the BEST way to reach 100+ words?',
                options: [
                  'Add vivid feelings, two clear action steps, and a short line of dialogue in the Middle.',
                  'Write “very, very, very” in every sentence.',
                ],
                answer: 'Add vivid feelings, two clear action steps, and a short line of dialogue in the Middle.',
                why: 'Developing the Middle makes the story richer and naturally longer.',
              },
              {
                id: 'b3-nw-4',
                question: 'Which part of a 110-word story should have the MOST words?',
                options: ['The Middle (Problem and Action/Climax)', 'Waking up in bed'],
                answer: 'The Middle (Problem and Action/Climax)',
                why: 'The Middle holds the main conflict, actions, and character reactions.',
              },
            ],
          },
        ],
      },
    ],
  },

  'beginning-middle-ending': {
    objective:
      'Students will open stories with engaging Hooks and structure Beginning, Middle (Problem/Climax), and Ending (Resolution) along a Story Mountain.',
    subtopics: [
      {
        code: '10.1',
        title: 'Hook and Setting the Beginning',
        screens: [
          {
            title: 'Screen 1 – Ditching Boring Openings for 3 Hooks',
            visualId: 'wd-hooks-3',
            visualCaption: 'Start with a Sound Hook, Dialogue Hook, or Action Hook instead of morning-routine fluff.',
            paragraphs: [
              'Skip tired openings like “Last Sunday I woke up at 7 a.m. and brushed my teeth.”',
              'Grab your reader on Line 1 with Sound, Dialogue, or Action, then quickly anchor Who, Where, and When.',
            ],
            examples: [
              'Sound Hook: BOOM! Thunder rattled the bus-stop shelter.',
              'Dialogue Hook: “Oh no, the basket is blowing away!” gasped Siti.',
              'Action Hook: Clutching his yellow umbrella, Wei Ming dashed forward.',
            ],
          },
          {
            title: 'Screen 2 – Anchoring Who, Where, When',
            paragraphs: [
              'Right after your 1-line Hook, spend 1–2 sentences answering Who is there, Where they are, and When it happened.',
              'That way your reader feels excited AND knows exactly what is going on.',
            ],
            remember: 'Line 1 Hook + Lines 2–3 Who/Where/When = A confident Primary 3 Beginning!',
          },
          {
            title: 'Screen 3 – Hook Practice',
            interactive: [
              {
                id: 'b3-bme-1',
                question: 'Which opening line is the strongest HOOK?',
                options: [
                  'Pitter-patter! Icy raindrops splashed onto Siti’s nose just as she opened the basket.',
                  'One day I woke up, ate toast, and put on my shoes.',
                ],
                answer: 'Pitter-patter! Icy raindrops splashed onto Siti’s nose just as she opened the basket.',
                why: 'The sound hook drops the reader directly into the picnic problem.',
              },
              {
                id: 'b3-bme-2',
                question: 'What must follow right after a 1-line Sound or Dialogue Hook?',
                options: [
                  '1–2 sentences anchoring Who, Where, and When.',
                  'The final sentence of the whole story.',
                ],
                answer: '1–2 sentences anchoring Who, Where, and When.',
                why: 'Readers need to know who is speaking or acting and where they are.',
              },
            ],
          },
        ],
      },
      {
        code: '10.2',
        title: 'Building the Problem, Climax and Resolution',
        screens: [
          {
            title: 'Screen 1 – Climbing the Story Mountain',
            visualId: 'wd-story-mountain',
            visualCaption: 'Hook/Intro → Rising Problem → Climax Peak → Resolution.',
            paragraphs: [
              'Think of your composition as climbing a Story Mountain:',
              'Beginning (base) → Problem (climbing up) → Climax (the exciting peak!) → Resolution (walking safely down to the Ending).',
            ],
          },
          {
            title: 'Screen 2 – What Happens at Each Mountain Stage?',
            rules: [
              {
                title: 'Problem (Rising Action)',
                items: ['Something goes wrong — sudden rain, a lost pet, a dropped wallet.'],
              },
              {
                title: 'Climax (Mountain Peak)',
                items: ['The most tense turning point where the hero acts bravely or quickly!'],
              },
              {
                title: 'Resolution (Ending)',
                items: ['The problem is resolved cleanly, showing relief and a clear takeaway.'],
              },
            ],
          },
          {
            title: 'Screen 3 – Story Mountain Check',
            interactive: [
              {
                id: 'b3-bme-3',
                question: 'Which event is the CLIMAX of a lost-wallet story?',
                options: [
                  'Heart racing, Amir sprinted after the uncle just before he boarded the departing bus.',
                  'Amir walked out of the school gate at two o’clock.',
                ],
                answer: 'Heart racing, Amir sprinted after the uncle just before he boarded the departing bus.',
                why: 'Chasing the owner before the bus departs is the peak moment of tension.',
              },
              {
                id: 'b3-bme-4',
                question: 'What happens in the RESOLUTION stage?',
                options: [
                  'The problem is settled and we see the characters’ relief or lesson learnt.',
                  'Three brand-new problems start.',
                ],
                answer: 'The problem is settled and we see the characters’ relief or lesson learnt.',
                why: 'The resolution wraps up the climax cleanly.',
              },
            ],
          },
        ],
      },
    ],
  },

  'dialogue-writing': {
    objective:
      'Students will punctuate direct speech accurately with speech marks, commas, and new lines, and replace "said" with vivid reporting verbs.',
    subtopics: [
      {
        code: '11.1',
        title: 'Speech Marks, Commas and New Lines',
        screens: [
          {
            title: 'Screen 1 – Five Rules of Dialogue Anatomy',
            visualId: 'wd-dialogue-anatomy',
            visualCaption: 'Check: Comma, Opening Quotes, Capital Letter, End Mark Inside, and New Line per speaker.',
            paragraphs: [
              'Speech marks (“…”) wrap ONLY the exact words spoken aloud.',
              'Keep commas, full stops, question marks, and exclamation marks tucked INSIDE the closing speech marks!',
            ],
          },
          {
            title: 'Screen 2 – Tag First vs Speech First + New Line Rule',
            table: {
              headers: ['Pattern', 'Accurate Punctuation'],
              rows: [
                ['Tag first', 'Mum asked, “Did you pack your raincoat?”'],
                ['Speech first (.)', '“Let’s shelter inside,” suggested Dad.'],
                ['Speech first (? / !)', '“Look at the rainbow!” exclaimed Siti.'],
                ['New speaker', 'Start a brand-new line whenever another person speaks!'],
              ],
            },
            remember: 'After “?” or “!” inside quotes, the reporting verb (“exclaimed”, “asked”) stays lowercase!',
          },
          {
            title: 'Screen 3 – Dialogue Punctuation Check',
            interactive: [
              {
                id: 'b3-dia-1',
                question: 'Choose the accurately punctuated dialogue sentence:',
                options: [
                  '“Are you hurt?” asked Wei Ming.',
                  '“Are you hurt”? Asked Wei Ming.',
                ],
                answer: '“Are you hurt?” asked Wei Ming.',
                why: '“?” sits inside the quotes, and “asked” stays lowercase.',
              },
              {
                id: 'b3-dia-2',
                question: 'When a second character replies in your story, you MUST:',
                options: [
                  'start a new line for the new speaker.',
                  'remove all speech marks.',
                ],
                answer: 'start a new line for the new speaker.',
                why: 'New speaker = New line keeps dialogue crystal clear.',
              },
            ],
          },
        ],
      },
      {
        code: '11.2',
        title: 'Vivid Reporting Verbs',
        screens: [
          {
            title: 'Screen 1 – Retiring Overused “Said”',
            visualId: 'wd-said-is-dead',
            visualCaption: 'Replace plain “said” with vivid reporting verbs like whispered, exclaimed, pleaded, and warned.',
            paragraphs: [
              'Using “said” in every speech tag hides how your characters feel!',
              'Pick a reporting verb that matches their voice volume and emotion.',
            ],
          },
          {
            title: 'Screen 2 – Reporting Verb Menu',
            table: {
              headers: ['Mood / Volume', 'Vivid Verbs', 'Example'],
              rows: [
                ['Quiet / Careful', 'whispered, murmured', '“Don’t wake the pup,” whispered Mei.'],
                ['Excited / Shocked', 'exclaimed, gasped, cheered', '“A rainbow!” exclaimed little Sara.'],
                ['Urgent / Asking', 'pleaded, warned, enquired', '“Mind the puddle!” warned the driver.'],
              ],
            },
            remember: 'Use only actual speaking verbs — write “replied with a smile”, never “smiled ‘Hello!’”.',
          },
          {
            title: 'Screen 3 – Reporting Verb Practice',
            interactive: [
              {
                id: 'b3-dia-3',
                question: '“Please help me find my dog,” ___ the worried boy.',
                options: ['pleaded', 'boasted'],
                answer: 'pleaded',
                why: '“Pleaded” shows an earnest, worried request for help.',
              },
              {
                id: 'b3-dia-4',
                question: '“Stay very quiet so the sparrow doesn’t fly off,” ___ Ethan.',
                options: ['whispered', 'yelled'],
                answer: 'whispered',
                why: '“Whispered” fits speaking softly so as not to startle a bird.',
              },
            ],
          },
        ],
      },
    ],
  },

  'editing-proofreading': {
    objective:
      'Students will proofread drafts using the C.U.P.S. checklist to fix capitals, British spelling, punctuation, tense slips, and 100+ word flow.',
    subtopics: [
      {
        code: '12.1',
        title: 'Checking Spelling, Capitals and Punctuation',
        screens: [
          {
            title: 'Screen 1 – The C.U.P.S. Editing Checklist',
            visualId: 'wd-cups-check',
            visualCaption: 'C = Capitals · U = Understanding & Tense · P = Punctuation · S = Spelling (British).',
            paragraphs: [
              'Save the final 3 minutes of every writing task to run the C.U.P.S. check!',
              'Checking one category at a time catches mistakes fast.',
            ],
            bullets: [
              'C — Sentence starts, “I”, names of people/places, days (“Saturday”).',
              'U — Past tense locked? Missing words? Smooth flow?',
              'P — Full stops, commas (“Suddenly,”), “it’s” vs “its”, speech marks.',
              'S — British English spellings: favourite, colour, neighbour, realised, practise.',
            ],
          },
          {
            title: 'Screen 2 – British English Spelling Watchlist',
            table: {
              headers: ['Avoid (Slip / US)', 'British English ✓'],
              rows: [
                ['favorite / color / neighbor', 'favourite / colour / neighbour'],
                ['realized / practiced (verb)', 'realised / practise (verb)'],
                ['umberella / gratefull / sudenly', 'umbrella / grateful / suddenly'],
              ],
            },
            remember: 'Consistently use British English spelling across your entire composition!',
          },
          {
            title: 'Screen 3 – C.U.P.S. Practice',
            interactive: [
              {
                id: 'b3-ep-1',
                question: 'Choose the sentence with ZERO errors:',
                options: [
                  'On Saturday, I packed my favourite blue umbrella.',
                  'on saturday, i packed my favorite blue umberella.',
                ],
                answer: 'On Saturday, I packed my favourite blue umbrella.',
                why: 'Capitals (“On”, “Saturday”, “I”), British spelling (“favourite”), and “umbrella” are all right.',
              },
              {
                id: 'b3-ep-2',
                question: 'Pick the right word: “The puppy wagged ___ tail happily.”',
                options: ['its', 'it’s'],
                answer: 'its',
                why: '“its” shows belonging; “it’s” means “it is”.',
              },
            ],
          },
        ],
      },
      {
        code: '12.2',
        title: 'Checking Tense, Clarity and 100+ Words',
        screens: [
          {
            title: 'Screen 1 – Before & After Proofreading',
            visualId: 'wd-edit-before-after',
            visualCaption: 'Compare a rough draft with a polished, past-tense, British-English paragraph.',
            paragraphs: [
              'Read your whole composition slowly word by word, touching each line with your pencil.',
              'Check that all narration verbs stay in the past tense and no words were accidentally skipped.',
            ],
          },
          {
            title: 'Screen 2 – Final P3 Composition Readiness Check',
            rules: [
              {
                title: '1. Structure & Length',
                items: ['3–4 neat paragraphs · Beginning–Middle–Ending · ~100+ words'],
              },
              {
                title: '2. Language & Craft',
                items: ['Consistent past tense · Varied connectors · Sensory clues & Show, Don’t Tell'],
              },
              {
                title: '3. Accuracy (C.U.P.S.)',
                items: ['Spotless capitals, speech marks, commas, and British English spelling'],
              },
            ],
          },
          {
            title: 'Screen 3 – Final Proofreading Check',
            interactive: [
              {
                id: 'b3-ep-3',
                question: 'Spot the tense slip in: “Mei Ling smiled and gives the puppy a biscuit.”',
                options: ['gives → gave', 'smiled → smile'],
                answer: 'gives → gave',
                why: 'Both verbs must match in the simple past tense: “smiled and gave”.',
              },
              {
                id: 'b3-ep-4',
                question: 'Why does pointing under each word while reading silently help during proofreading?',
                options: [
                  'It helps you catch missing words and tense jumps your brain normally skips over.',
                  'It makes your pencil shorter.',
                ],
                answer: 'It helps you catch missing words and tense jumps your brain normally skips over.',
                why: 'Slowing down lets your eyes see every letter and word accurately.',
              },
            ],
          },
        ],
      },
    ],
  },
};
