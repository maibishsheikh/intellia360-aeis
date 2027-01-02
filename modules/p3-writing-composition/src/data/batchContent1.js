// P3 ENGLISH WRITING & COMPOSITION – BATCH 1 (Units 1–4)
// Progressive screen-by-screen learning decks (Beginner → Complete Understanding)

export const BATCH_CONTENT_1 = {
  'sentence-construction': {
    objective:
      'Students will build complete sentences using Subject + Verb + Object order and repair fragments and run-on sentences.',
    subtopics: [
      {
        code: '1.1',
        title: 'Subject + Verb + Object (SVO)',
        screens: [
          {
            title: 'Screen 1 – What Makes a Complete Sentence?',
            paragraphs: [
              'Every composition is built one sentence at a time!',
              'A complete sentence expresses one whole thought. It tells WHO is acting (Subject) and WHAT they do (Verb).',
              'Most action sentences add a receiver at the end (Object).',
            ],
            bullets: [
              'Starts with a capital letter',
              'Has a Subject + main Verb',
              'Ends with a full stop (.), ? or !',
            ],
          },
          {
            title: 'Screen 2 – The SVO Sentence Train',
            visualId: 'wd-svo-train',
            visualCaption: 'Subject (Who) → Verb (Action) → Object (Receiver) keeps words in natural order.',
            paragraphs: ['Follow the Subject → Verb → Object train whenever you arrange word tiles.'],
            examples: [
              'Mei Ling (Subject) + packed (Verb) + her purple bag (Object).',
              'The kind boy (Subject) + tilted (Verb) + his yellow umbrella (Object).',
              'A stray puppy (Subject) + chewed (Verb) + its blue collar (Object).',
            ],
            remember: 'Put the doer first, the action second, and the receiver third!',
          },
          {
            title: 'Screen 3 – Word-Tile Builder Rules',
            rules: [
              {
                title: 'Rule 1: Find the Action Verb first',
                items: ['Spot the doing word (packed, carried, chased, shared).'],
              },
              {
                title: 'Rule 2: Ask “WHO did it?”',
                items: ['Place that Subject right in front of the Verb.'],
              },
              {
                title: 'Rule 3: Ask “WHAT received it?”',
                items: ['Place the Object right after the Verb, then finish with a full stop.'],
              },
            ],
          },
          {
            title: 'Screen 4 – Try Building SVO Sentences',
            interactive: [
              {
                id: 'b1-sc-1',
                question: 'Arrange: [warm buns / baked / The friendly baker]',
                options: ['The friendly baker baked warm buns.', 'Baked warm buns the friendly baker.'],
                answer: 'The friendly baker baked warm buns.',
                why: 'Subject (“The friendly baker”) + Verb (“baked”) + Object (“warm buns”).',
              },
              {
                id: 'b1-sc-2',
                question: 'Which word is the OBJECT in: “Ethan caught the fluttering worksheet.”?',
                options: ['Ethan', 'the fluttering worksheet'],
                answer: 'the fluttering worksheet',
                why: '“the fluttering worksheet” receives the action of catching.',
              },
            ],
          },
        ],
      },
      {
        code: '1.2',
        title: 'Fixing Fragments and Run-ons',
        screens: [
          {
            title: 'Screen 1 – Spotting Broken Sentences',
            visualId: 'wd-fragment-fix',
            visualCaption: 'A fragment leaves the reader hanging; a complete sentence finishes the thought.',
            paragraphs: [
              'A fragment looks like a sentence because it has a capital letter and full stop, yet part of the thought is missing!',
              'A run-on pushes two whole sentences together without a full stop or connector.',
            ],
            bullets: [
              'Missing Subject: “Ran towards the shelter.”',
              'Missing Helping Verb: “Holding a bright umbrella.”',
              'Unfinished Clause: “Because it started raining.”',
            ],
          },
          {
            title: 'Screen 2 – How to Repair Fragments & Run-ons',
            table: {
              headers: ['Problem Draft', 'How to Fix It', 'Repaired Sentence'],
              rows: [
                ['Under the wooden bench.', 'Add Subject + Verb', 'A tiny puppy hid under the wooden bench.'],
                ['Because rain poured down.', 'Attach a main clause', 'We stayed indoors because rain poured down.'],
                ['Siti smiled she waved.', 'Add comma + connector (or .)', 'Siti smiled, and she waved cheerfully.'],
              ],
            },
            remember: 'Read each sentence aloud from capital letter to full stop — if it feels unfinished, repair it!',
          },
          {
            title: 'Screen 3 – Practice Repairing Sentences',
            interactive: [
              {
                id: 'b1-sc-3',
                question: 'Which option fixes the fragment “Walking quickly to the bus stop.”?',
                options: [
                  'Walking quickly to the bus stop!',
                  'Jun Jie was walking quickly to the bus stop.',
                ],
                answer: 'Jun Jie was walking quickly to the bus stop.',
                why: 'Adding Subject (“Jun Jie”) and helping verb (“was”) makes it complete.',
              },
              {
                id: 'b1-sc-4',
                question: 'Choose the proper fix for the run-on: “The bell rang everyone lined up.”',
                options: [
                  'The bell rang, so everyone lined up.',
                  'The bell rang everyone, lined up.',
                ],
                answer: 'The bell rang, so everyone lined up.',
                why: 'Use a comma + connector (“so”) or split into two sentences with a full stop.',
              },
            ],
          },
        ],
      },
    ],
  },

  'expanding-sentences': {
    objective:
      'Students will expand plain simple sentences with vivid adjectives, adverbs, and Who, What, Where, When, and Why details.',
    subtopics: [
      {
        code: '2.1',
        title: 'Adding Vivid Adjectives and Adverbs',
        screens: [
          {
            title: 'Screen 1 – Climbing the Sentence Ladder',
            visualId: 'wd-expand-ladder',
            visualCaption: 'Upgrade a bare sentence step by step with one vivid adjective and one clear adverb.',
            paragraphs: [
              '“A puppy barked.” is grammatically complete, yet it feels bare and dull.',
              'Adding a clear adjective before the noun and an adverb beside the verb lets your reader see and hear the moment!',
            ],
            examples: [
              'Base: A puppy barked.',
              '+ Adjective: A shivering brown puppy barked.',
              '+ Adverb: A shivering brown puppy barked pitifully.',
            ],
          },
          {
            title: 'Screen 2 – The Rule of Two (No Overstuffing)',
            rules: [
              {
                title: 'Choose 1–2 Exact Adjectives',
                items: [
                  'Good ✓: “a frail elderly lady” / “two bulging paper bags”',
                  'Clumsy ✗: “a nice old frail kind small elderly lady”',
                ],
              },
              {
                title: 'Choose Standard Adverbs (Avoid “fastly”)',
                items: [
                  'Good ✓: gently, anxiously, briskly, warmly, pitifully',
                  'Wrong ✗: fastly, goodly, loudlier',
                ],
              },
            ],
            remember: 'Quality beats quantity — two crisp describing words beat five crowded ones!',
          },
          {
            title: 'Screen 3 – Practise Upgrading Words',
            interactive: [
              {
                id: 'b1-exp-1',
                question: 'Which sentence upgrades “The girl opened the box.” best?',
                options: [
                  'The curious girl opened the colourful box eagerly.',
                  'The girl opened fastly the box.',
                ],
                answer: 'The curious girl opened the colourful box eagerly.',
                why: '“Curious”, “colourful”, and “eagerly” paint a vivid, accurate picture.',
              },
              {
                id: 'b1-exp-2',
                question: 'Pick the natural adjective pair:',
                options: [
                  'a sturdy yellow umbrella',
                  'an umbrella yellow big giant huge',
                ],
                answer: 'a sturdy yellow umbrella',
                why: 'Two clean adjectives in natural order keep the noun phrase crisp.',
              },
            ],
          },
        ],
      },
      {
        code: '2.2',
        title: 'Expanding with Who, What, Where, When and Why',
        screens: [
          {
            title: 'Screen 1 – The 5W Helper Wheel',
            visualId: 'wd-5w1h-wheel',
            visualCaption: 'Answer Who, What, Where, When, and Why to turn short lines into story-rich sentences.',
            paragraphs: [
              'Whenever a sentence feels too short, ask the 5W Helper Questions: Who? What? Where? When? Why?',
              'Adding just two or three answers transforms a plain note into a vivid composition line.',
            ],
            table: {
              headers: ['5W Question', 'Adds…', 'Example'],
              rows: [
                ['WHEN?', 'Time of day / week', 'Late yesterday afternoon,'],
                ['WHO + WHAT?', 'Characters & action', 'Ethan knelt beside the frightened pup'],
                ['WHERE?', 'Exact spot / setting', 'underneath a wooden park bench'],
                ['WHY?', 'Purpose or reason', 'to check its shiny blue collar tag.'],
              ],
            },
          },
          {
            title: 'Screen 2 – Keeping Word Order Smooth',
            paragraphs: [
              'Keep the Subject, Verb, and Object together in the middle of the sentence.',
              'Put WHEN at the start or end, WHERE after the action, and WHY at the end using “because” or “to”.',
            ],
            examples: [
              'Yesterday afternoon (When), Siti held her umbrella (Who + What) at the bus stop (Where) to stay dry (Why).',
              'Before sunset (When), the friends sprinted home (Who + What + Where) because storm clouds rumbled overhead (Why).',
            ],
          },
          {
            title: 'Screen 3 – 5W Expansion Check',
            interactive: [
              {
                id: 'b1-exp-3',
                question: 'Which detail answers WHY in: “Mei Ling ran to the pavilion because heavy rain began pouring.”?',
                options: ['Mei Ling ran', 'because heavy rain began pouring'],
                answer: 'because heavy rain began pouring',
                why: '“Because…” gives the reason why Mei Ling ran.',
              },
              {
                id: 'b1-exp-4',
                question: 'Pick the sentence with smooth 5W word order:',
                options: [
                  'Early on Sunday morning, Amir watered the orchids on the balcony.',
                  'Amir watered early on Sunday morning on the balcony the orchids.',
                ],
                answer: 'Early on Sunday morning, Amir watered the orchids on the balcony.',
                why: 'Keep Verb + Object (“watered the orchids”) together before adding Where.',
              },
            ],
          },
        ],
      },
    ],
  },

  'meaningful-paragraphs': {
    objective:
      'Students will structure paragraphs with a Topic Sentence, focused Supporting Details, and a Closing Sentence, and know when to start a new paragraph.',
    subtopics: [
      {
        code: '3.1',
        title: 'Topic Sentence and Supporting Details',
        screens: [
          {
            title: 'Screen 1 – Meet the Paragraph Burger!',
            visualId: 'wd-para-burger',
            visualCaption: 'Top Bun (Topic Sentence) + Fillings (Details) + Bottom Bun (Closing Sentence).',
            paragraphs: [
              'A paragraph is a team of 3–5 sentences working together on ONE main idea.',
              'Imagine a Paragraph Burger: every layer has an important job!',
            ],
            bullets: [
              'Top Bun: Topic Sentence introduces the main idea.',
              'Fillings: 2–3 Supporting Details give actions, examples, and sensory clues.',
              'Bottom Bun: Closing Sentence wraps up the feeling or outcome.',
            ],
          },
          {
            title: 'Screen 2 – Inside a Well-Built Paragraph',
            examples: [
              'Topic: Last Saturday, our class enjoyed a lively morning at the school Eco-Garden.',
              'Detail 1: Bright orange butterflies fluttered above rows of blooming red hibiscus.',
              'Detail 2: We sketched leafy ferns and measured how tall our green bean plants had grown.',
              'Closing: Returning to class, everyone felt proud of caring for our garden.',
            ],
            remember: 'Every sentence inside the burger must belong to that one Topic Sentence!',
          },
          {
            title: 'Screen 3 – Build the Burger',
            interactive: [
              {
                id: 'b1-mp-1',
                question: 'Details: “First, we packed sandwiches. Next, we spread our mat under a shady tree.” Pick the best Topic Sentence.',
                options: [
                  'Last Sunday, our family enjoyed a cheerful picnic at East Coast Park.',
                  'I lost my blue eraser in Mathematics class.',
                ],
                answer: 'Last Sunday, our family enjoyed a cheerful picnic at East Coast Park.',
                why: 'The topic sentence must introduce the picnic that the details describe.',
              },
              {
                id: 'b1-mp-2',
                question: 'Which sentence makes the best CLOSING sentence for a paragraph about helping at home?',
                options: [
                  'First, I swept the dusty corridor.',
                  'Seeing Mum’s grateful smile made all my effort worthwhile.',
                ],
                answer: 'Seeing Mum’s grateful smile made all my effort worthwhile.',
                why: 'A closing sentence wraps up the outcome or emotion neatly.',
              },
            ],
          },
        ],
      },
      {
        code: '3.2',
        title: 'Staying on Topic and Starting New Paragraphs',
        screens: [
          {
            title: 'Screen 1 – The Paragraph Detective',
            visualId: 'wd-para-detective',
            visualCaption: 'Spot and remove any off-topic sentence that breaks paragraph unity.',
            paragraphs: [
              'Even a great sentence becomes a mistake if it jumps to an unrelated topic!',
              'Read every detail and ask: “Does this match my Topic Sentence?”',
            ],
          },
          {
            title: 'Screen 2 – TiPToP: When to Start a New Paragraph',
            table: {
              headers: ['TiPToP Cue', 'Meaning', 'Story Example'],
              rows: [
                ['Ti · Time', 'Time moves forward', 'Twenty minutes later, the rain eased.'],
                ['P · Place', 'Characters move elsewhere', 'Inside the wooden pavilion, they shook dry.'],
                ['To · Topic / Event', 'A new problem or action starts', 'Suddenly, a loud bark echoed nearby!'],
                ['P · Person Speaking', 'A different character talks', '“Are you hurt?” asked Wei Ming.'],
              ],
            },
            remember: 'Leave a clear line break or indent whenever Time, Place, Event, or Speaker changes.',
          },
          {
            title: 'Screen 3 – Paragraph Unity Check',
            interactive: [
              {
                id: 'b1-mp-3',
                question: 'Topic: “Baking muffins with Grandma.” Which sentence is OFF-TOPIC?',
                options: [
                  'We whisked the eggs and poured golden batter into paper cups.',
                  'My friend Ethan won a swimming medal last Friday.',
                ],
                answer: 'My friend Ethan won a swimming medal last Friday.',
                why: 'Swimming medals do not belong in a paragraph about baking muffins.',
              },
              {
                id: 'b1-mp-4',
                question: 'Which line signals a NEW paragraph should start?',
                options: [
                  'Ten minutes later, dark storm clouds rolled across the sky.',
                  'The muffins also smelled sweet and buttery.',
                ],
                answer: 'Ten minutes later, dark storm clouds rolled across the sky.',
                why: 'Both time and the main event shift here, so start a fresh paragraph.',
              },
            ],
          },
        ],
      },
    ],
  },

  'picture-description': {
    objective:
      'Students will observe setting, characters, actions, and emotions in pictures and describe them clearly without repetitive "I can see..." phrasing.',
    subtopics: [
      {
        code: '4.1',
        title: 'Observing Setting and Characters',
        screens: [
          {
            title: 'Screen 1 – The 4-Quadrant Picture Checklist',
            visualId: 'wd-pic-4quad',
            visualCaption: 'Scan every picture for Setting, Characters & Props, Actions, and Emotions.',
            paragraphs: [
              'Before writing, inspect the illustration like a detective!',
              'Scan from the sky and background down to the people and objects in front.',
            ],
            bullets: [
              'Setting: Place, time of day, weather (grey clouds, puddles, sunny park).',
              'Characters: Age, clothing, uniforms, hairstyles.',
              'Props: Umbrella, grocery bags, collar tag, picnic basket.',
            ],
          },
          {
            title: 'Screen 2 – Upgrading “I Can See…” Sentences',
            table: {
              headers: ['Dull Listing ✗', 'Vivid Picture Observation ✓'],
              rows: [
                ['I can see dark clouds and rain.', 'Dark storm clouds loomed above as silver raindrops splashed onto the road.'],
                ['I can see an old lady with bags.', 'An elderly lady gripped two bulging paper grocery bags tightly.'],
                ['There is a green bus behind.', 'Down the glistening street, a green bus rolled towards the stop.'],
              ],
            },
            remember: 'Blend setting, character, and props into natural sentences — drop “I can see…”.',
          },
          {
            title: 'Screen 3 – Observation Practice',
            interactive: [
              {
                id: 'b1-pd-1',
                question: 'Which sentence describes a rainy bus stop WITHOUT dull repetition?',
                options: [
                  'Dark clouds hung low as rain splashed beside the sheltered bus stop.',
                  'I can see rain. I can see a bus stop. I can see clouds.',
                ],
                answer: 'Dark clouds hung low as rain splashed beside the sheltered bus stop.',
                why: 'It combines weather and setting smoothly with vivid verbs.',
              },
              {
                id: 'b1-pd-2',
                question: 'Which detail is a helpful PROP clue in a lost-puppy park picture?',
                options: [
                  'a shiny blue collar with a silver phone tag',
                  'an imaginary spaceship',
                ],
                answer: 'a shiny blue collar with a silver phone tag',
                why: 'Always stick to realistic clues visible in the scene.',
              },
            ],
          },
        ],
      },
      {
        code: '4.2',
        title: 'Describing Actions and Emotions Clearly',
        screens: [
          {
            title: 'Screen 1 – Reading Actions & Faces',
            visualId: 'wd-action-emotion',
            visualCaption: 'Combine exact Action Verbs with Facial & Body clues to show true emotions.',
            paragraphs: [
              'Pictures freeze characters mid-action. Look closely at what their hands, eyes, eyebrows, and shoulders are doing!',
              'Strong action verbs + emotion clues turn flat observations into lively writing.',
            ],
          },
          {
            title: 'Screen 2 – Matching Visual Clues to Emotion Words',
            table: {
              headers: ['What You See in the Picture', 'Accurate Emotion Word', 'Example Line'],
              rows: [
                ['Warm smile, relaxed shoulders', 'relieved / grateful', 'A grateful smile spread across Auntie May’s face.'],
                ['Wide eyes, open mouth, hands raised', 'startled / shocked', 'Siti gasped in shock as rain hit the mat.'],
                ['Crouching gently, soft gaze', 'caring / gentle', 'Ethan crouched gently to calm the frightened pup.'],
              ],
            },
            remember: 'Ask: “What is the character DOING, and what does their FACE tell me they feel?”',
          },
          {
            title: 'Screen 3 – Action & Emotion Check',
            interactive: [
              {
                id: 'b1-pd-3',
                question: 'In a picture, a boy angles his yellow umbrella carefully over an elderly lady. Pick the sharpest verb:',
                options: ['tilted', 'slept'],
                answer: 'tilted',
                why: '“Tilted” accurately shows angling the umbrella to shield someone.',
              },
              {
                id: 'b1-pd-4',
                question: 'A girl wipes a tear while staring at her dropped ice cream. Which emotion fits best?',
                options: ['upset and disappointed', 'thrilled and proud'],
                answer: 'upset and disappointed',
                why: 'Wiping tears over a dropped treat clearly signals disappointment.',
              },
            ],
          },
        ],
      },
    ],
  },
};
