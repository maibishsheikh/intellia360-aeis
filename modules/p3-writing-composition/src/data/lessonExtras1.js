// Units 1–6: Comparison tables, 2 Try-It-Yourself Qs per subtopic, and 5 Final Assessment Qs per unit
export const LESSON_EXTRAS_1 = {
  'sentence-construction': {
    comparisons: [
      {
        title: 'Subject + Verb + Object Building Blocks',
        headers: ['Part', 'Job in Sentence', 'Example'],
        rows: [
          ['Subject', 'Who or what does the action', 'The kind prefect / Mei Ling'],
          ['Verb', 'The action or state', 'helped / packed'],
          ['Object', 'Who or what receives the action', 'the lost child / her blue bag'],
        ],
      },
      {
        title: 'Fragment vs Complete Sentence',
        headers: ['Type', 'What Is Happening?', 'Example'],
        rows: [
          ['Fragment', 'Missing subject, verb, or main clause', 'Running across the wet court. / Because it rained.'],
          ['Complete Sentence', 'Full thought + capital + end mark', 'Wei Ming ran across the wet court.'],
          ['Run-on (Fix it!)', 'Two sentences pushed together', 'Wrong: It rained we stayed. → Right: It rained, so we stayed.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'sc-s1-1',
          type: 'Word-Tile Order',
          question: 'Arrange in Subject + Verb + Object order: [an umbrella / carried / Auntie May]',
          options: ['Carried Auntie May an umbrella.', 'Auntie May carried an umbrella.', 'An umbrella Auntie May carried.'],
          answer: 'Auntie May carried an umbrella.',
          hint: 'Place the doer (Subject) first, then the action (Verb), then the receiver (Object).',
          explanation: '“Auntie May” (Subject) + “carried” (Verb) + “an umbrella” (Object).',
        },
        {
          id: 'sc-s1-2',
          type: 'Spot the Object',
          question: 'In “The cheerful boy held a bright yellow umbrella.”, what is the OBJECT?',
          options: ['The cheerful boy', 'held', 'a bright yellow umbrella'],
          answer: 'a bright yellow umbrella',
          hint: 'Ask: “held WHAT?”',
          explanation: '“a bright yellow umbrella” receives the action of holding.',
        },
      ],
      [
        {
          id: 'sc-s2-1',
          type: 'Spot the Fragment',
          question: 'Which line is an INCOMPLETE sentence fragment?',
          options: ['Siti packed her snacks neatly.', 'Because the storm clouds grew darker.', 'The bus arrived on time.'],
          answer: 'Because the storm clouds grew darker.',
          hint: 'A clause starting with “Because” cannot stand alone without a main clause.',
          explanation: '“Because the storm clouds grew darker.” leaves the reader waiting for what happened next.',
        },
        {
          id: 'sc-s2-2',
          type: 'Fix the Run-on',
          question: 'Choose the BEST fix for: “The bell rang the pupils lined up quietly.”',
          options: [
            'The bell rang the pupils lined up quietly.',
            'The bell rang, and the pupils lined up quietly.',
            'The bell rang pupils lined up quietly.',
          ],
          answer: 'The bell rang, and the pupils lined up quietly.',
          hint: 'Join two complete thoughts with a comma + “and” (or split with a full stop).',
          explanation: 'Adding “, and” cleanly separates and connects the two complete clauses.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'sca-1', subtopic: '1.1', type: 'SVO Order', question: 'Which arrangement forms a natural SVO sentence?', options: ['Baked warm buns the friendly baker.', 'The friendly baker baked warm buns.', 'Warm buns the friendly baker baked.'], answer: 'The friendly baker baked warm buns.', explanation: 'Subject (The friendly baker) + Verb (baked) + Object (warm buns).' },
      { id: 'sca-2', subtopic: '1.1', type: 'Missing Part', question: 'What is missing in: “The tiny brown puppy under the wooden bench.”?', options: ['A subject', 'A main verb', 'A capital letter'], answer: 'A main verb', explanation: 'We have a noun phrase (“The tiny brown puppy”) and a place, but no action verb.' },
      { id: 'sca-3', subtopic: '1.2', type: 'Identify Complete Sentence', question: 'Which of these is a COMPLETE sentence?', options: ['Walking quickly to the shelter.', 'Although the wind blew strongly.', 'Ravi shared his umbrella with a friend.'], answer: 'Ravi shared his umbrella with a friend.', explanation: 'It has a subject (“Ravi”), a main verb (“shared”), and expresses a complete thought.' },
      { id: 'sca-4', subtopic: '1.2', type: 'Repair Fragment', question: 'How can you fix the fragment: “After we finished our homework.”?', options: ['Remove the capital letter.', 'Add a main clause: “After we finished our homework, we played chess.”', 'Change “After” to “Because”.'], answer: 'Add a main clause: “After we finished our homework, we played chess.”', explanation: 'A time clause starting with “After” needs a main clause to complete the thought.' },
      { id: 'sca-5', subtopic: '1.2', type: 'Fix Run-on', question: 'Pick the properly punctuated sentence.', options: ['Maya dropped her pencil case Ethan picked it up.', 'Maya dropped her pencil case, so Ethan picked it up.', 'Maya dropped her pencil case so Ethan picked it up'], answer: 'Maya dropped her pencil case, so Ethan picked it up.', explanation: 'Use a comma + “so” and end with a full stop.' },
    ],
  },

  'expanding-sentences': {
    comparisons: [
      {
        title: 'Plain Sentence vs Expanded Sentence',
        headers: ['Step', 'What You Add', 'Example'],
        rows: [
          ['Base Sentence', 'Subject + Verb', 'A puppy barked.'],
          ['+ Adjective & Adverb', 'Describing noun & verb', 'A tiny brown puppy barked loudly.'],
          ['+ Where / When / Why', '5W details', 'Yesterday evening, a tiny brown puppy barked loudly beside the gate to find its owner.'],
        ],
      },
      {
        title: 'The 5W Expansion Questions',
        headers: ['Question', 'What It Adds', 'Example Phrase'],
        rows: [
          ['Who / What?', 'Specific nouns & traits', 'a thoughtful Primary 3 prefect'],
          ['Where?', 'Setting / place', 'at the sheltered bus stop'],
          ['When?', 'Time / sequence', 'early on Saturday morning'],
          ['Why?', 'Reason or purpose', 'because dark clouds were gathering'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'exp-s1-1',
          type: 'Choose Vivid Words',
          question: 'Which expanded sentence improves “The boy walked home.” BEST?',
          options: [
            'The boy walked fastly home.',
            'The tired boy trudged slowly home.',
            'Boy tired walked home.',
          ],
          answer: 'The tired boy trudged slowly home.',
          hint: 'Avoid made-up adverbs like “fastly” and check for a strong verb.',
          explanation: '“Tired” (adjective), “trudged” (strong verb), and “slowly” (adverb) create a clear picture.',
        },
        {
          id: 'exp-s1-2',
          type: 'Avoid Overstuffing',
          question: 'Which noun phrase is natural and NOT overstuffed?',
          options: [
            'a big huge giant enormous red crimson umbrella',
            'a sturdy yellow umbrella',
            'umbrella yellow sturdy big',
          ],
          answer: 'a sturdy yellow umbrella',
          hint: 'Follow the Rule of Two: 1–2 well-chosen adjectives in natural order.',
          explanation: '“a sturdy yellow umbrella” is vivid, natural, and uncluttered.',
        },
      ],
      [
        {
          id: 'exp-s2-1',
          type: 'Spot the 5W Detail',
          question: 'In “On Sunday morning, Ethan cycled along the park path.”, which part tells WHEN?',
          options: ['Ethan', 'On Sunday morning', 'along the park path'],
          answer: 'On Sunday morning',
          hint: 'Look for the time phrase.',
          explanation: '“On Sunday morning” answers WHEN Ethan cycled.',
        },
        {
          id: 'exp-s2-2',
          type: 'Add WHY Detail',
          question: 'Which ending best adds a WHY detail to: “Mei Ling hurried indoors ___”?',
          options: [
            'blue and yellow',
            'because heavy rain began pouring down',
            'quickly slowly',
          ],
          answer: 'because heavy rain began pouring down',
          hint: 'WHY details often start with “because”, “so that”, or “to”.',
          explanation: '“because heavy rain began pouring down” clearly explains the reason.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'expa-1', subtopic: '2.1', type: 'Adverb Choice', question: 'Choose the best adverb to expand: “The lost kitten mewed ___ behind the bush.”', options: ['pitifully', 'brightly', 'red'], answer: 'pitifully', explanation: '“Pitifully” shows the helpless, sad sound of a lost kitten.' },
      { id: 'expa-2', subtopic: '2.1', type: 'Adjective Choice', question: 'Which adjective best describes an elderly woman carrying heavy bags?', options: ['frail', 'purple', 'square'], answer: 'frail', explanation: '“Frail” naturally describes an elderly person needing a helping hand.' },
      { id: 'expa-3', subtopic: '2.2', type: '5W Details', question: 'Which sentence includes WHO, WHEN, WHERE, and WHY?', options: ['Ravi ran yesterday.', 'Yesterday afternoon, Ravi sprinted to the bus stop to catch the last bus.', 'Yesterday afternoon, Ravi sprinted.'], answer: 'Yesterday afternoon, Ravi sprinted to the bus stop to catch the last bus.', explanation: 'When (Yesterday afternoon), Who (Ravi), Where (to the bus stop), Why (to catch the last bus).' },
      { id: 'expa-4', subtopic: '2.2', type: 'Natural Order', question: 'Pick the smoothest expanded sentence.', options: ['She opened carefully yesterday her birthday present.', 'Yesterday, she carefully opened her colourful birthday present.', 'She yesterday opened her present birthday colourful.'], answer: 'Yesterday, she carefully opened her colourful birthday present.', explanation: 'Time at front, adverb before verb, and adjective before noun keeps flow natural.' },
      { id: 'expa-5', subtopic: '2.2', type: 'Purpose', question: 'Complete with a WHY phrase: “Amir checked the collar tag ___.”', options: ['to find the puppy’s owner', 'under the park bench', 'on Saturday afternoon'], answer: 'to find the puppy’s owner', explanation: '“to find the puppy’s owner” explains the purpose (WHY).' },
    ],
  },

  'meaningful-paragraphs': {
    comparisons: [
      {
        title: 'The Paragraph Burger Model',
        headers: ['Layer', 'Purpose', 'Example'],
        rows: [
          ['Top Bun · Topic Sentence', 'States the one main idea', 'Recess is the liveliest part of our school day.'],
          ['Fillings · 2–3 Details', 'Gives actions, senses & reasons', 'Pupils chat cheerfully at the canteen and play tag in the courtyard.'],
          ['Bottom Bun · Closing Sentence', 'Wraps up the idea or feeling', 'Everyone returns to class refreshed and smiling.'],
        ],
      },
      {
        title: 'When to Start a New Paragraph',
        headers: ['Cue', 'Example Transition', 'Why New Paragraph?'],
        rows: [
          ['Time changes', 'Ten minutes later,… / The next morning,…', 'Moves the story to a new moment.'],
          ['Place changes', 'When they reached the pavilion,…', 'Shifts the camera to a new setting.'],
          ['Event / Speaker changes', 'Suddenly, a loud bark echoed! / “Wait!” cried Ben.', 'Separates major events or speakers.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'mp-s1-1',
          type: 'Topic Sentence',
          question: 'Details: “First, we spread out our mat. Next, Dad unpacked sandwiches and fresh mangoes.” Which is the BEST topic sentence?',
          options: [
            'I do not like doing Mathematics homework.',
            'On Saturday morning, our family enjoyed a cheerful picnic at East Coast Park.',
            'Mangoes are yellow.',
          ],
          answer: 'On Saturday morning, our family enjoyed a cheerful picnic at East Coast Park.',
          hint: 'Pick the sentence that introduces the big idea covering both the mat and food.',
          explanation: 'It introduces the family picnic that both supporting sentences describe.',
        },
        {
          id: 'mp-s1-2',
          type: 'Closing Sentence',
          question: 'Which sentence works best as a CLOSING sentence for a paragraph about helping at home?',
          options: [
            'First, I swept the living room floor.',
            'Seeing Mum’s proud smile made all my hard work worthwhile.',
            'What colour is your broom?',
          ],
          answer: 'Seeing Mum’s proud smile made all my hard work worthwhile.',
          hint: 'A closing sentence wraps up the outcome or feeling.',
          explanation: 'It neatly concludes the paragraph with a warm outcome.',
        },
      ],
      [
        {
          id: 'mp-s2-1',
          type: 'Spot Off-Topic Line',
          question: 'Topic: “Baking chocolate cupcakes with Grandma.” Which sentence does NOT belong?',
          options: [
            'We sifted the flour and cocoa powder into a large bowl.',
            'The sweet aroma of chocolate soon filled the kitchen.',
            'My bicycle tyre went flat last Tuesday near the library.',
          ],
          answer: 'My bicycle tyre went flat last Tuesday near the library.',
          hint: 'Find the sentence that jumps to a completely unrelated event.',
          explanation: 'A flat bicycle tyre has nothing to do with baking cupcakes with Grandma.',
        },
        {
          id: 'mp-s2-2',
          type: 'Paragraph Break',
          question: 'Which sentence signals it is time to start a NEW paragraph?',
          options: [
            'The puppy also had soft floppy ears.',
            'Suddenly, a loud clap of thunder startled everyone in the park!',
            'Its fur was warm and light brown.',
          ],
          answer: 'Suddenly, a loud clap of thunder startled everyone in the park!',
          hint: 'Look for a big shift in event or action.',
          explanation: 'A sudden clap of thunder marks a major new event in the story.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'mpa-1', subtopic: '3.1', type: 'Paragraph Structure', question: 'What is the job of a TOPIC SENTENCE?', options: ['To introduce the main idea of the paragraph', 'To end the whole composition', 'To list random unrelated facts'], answer: 'To introduce the main idea of the paragraph', explanation: 'The topic sentence tells readers what the paragraph will focus on.' },
      { id: 'mpa-2', subtopic: '3.1', type: 'Supporting Detail', question: 'Topic: “The school library is a wonderful place to read.” Pick the BEST supporting detail.', options: ['Cosy beanbags sit beside shelves packed with colourful adventure books.', 'I ate chicken rice for dinner yesterday.', 'Libraries have doors.'], answer: 'Cosy beanbags sit beside shelves packed with colourful adventure books.', explanation: 'It explains specifically why the library is a wonderful place to read.' },
      { id: 'mpa-3', subtopic: '3.2', type: 'Paragraph Unity', question: 'Topic: “A rainy walk home.” Which detail breaks paragraph unity?', options: ['Silver puddles splashed around my boots.', 'Last month, our class won the football trophy.', 'Wind rattled the leaves overhead.'], answer: 'Last month, our class won the football trophy.', explanation: 'Football last month is unrelated to walking home in the rain.' },
      { id: 'mpa-4', subtopic: '3.2', type: 'New Paragraph', question: 'How many main ideas should ONE paragraph focus on?', options: ['One clear main idea', 'Five unrelated ideas', 'Zero ideas'], answer: 'One clear main idea', explanation: 'One paragraph = one clear focus so the composition stays organised.' },
      { id: 'mpa-5', subtopic: '3.2', type: 'Closing Sentence', question: 'Why do we write a closing sentence at the end of a paragraph?', options: ['To wrap up the main idea or feeling neatly', 'To start a spelling test', 'To repeat the first word ten times'], answer: 'To wrap up the main idea or feeling neatly', explanation: 'A closing sentence gives each paragraph a satisfying finish.' },
    ],
  },

  'picture-description': {
    comparisons: [
      {
        title: '4 Picture Clues to Observe',
        headers: ['Clue Type', 'Questions to Ask', 'Example Observation'],
        rows: [
          ['Setting', 'Where? When? What weather?', 'On a rainy afternoon at a sheltered bus stop…'],
          ['Characters & Props', 'Who is there? What are they holding?', 'A boy in uniform holding a bright yellow umbrella…'],
          ['Actions', 'What exact movement is happening?', 'He tilted the umbrella gently over the elderly lady.'],
          ['Emotions', 'What do faces and posture show?', 'She beamed with a relieved, grateful smile.'],
        ],
      },
      {
        title: 'Weak Listing vs Vivid Description',
        headers: ['Weak ("I can see...")', 'Vivid Picture Description'],
        rows: [
          ['I can see a dog. It is near a bench.', 'A small brown puppy crouched beside the wooden bench.'],
          ['I can see rain and a bus.', 'Fat raindrops splashed along the road as a green bus approached.'],
          ['The lady is happy.', 'A warm smile of relief spread across the lady’s face.'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'pd-s1-1',
          type: 'Setting Observation',
          question: 'Which phrase gives the clearest SETTING clue for a rainy bus-stop picture?',
          options: [
            'Something happened somewhere.',
            'Dark grey clouds hung overhead as rain splashed onto the wet road.',
            'I like buses.',
          ],
          answer: 'Dark grey clouds hung overhead as rain splashed onto the wet road.',
          hint: 'Look for weather and place details.',
          explanation: 'It paints the weather and place clearly using visual clues.',
        },
        {
          id: 'pd-s1-2',
          type: 'Prop Observation',
          question: 'Which sentence notices a helpful PROP clue in the picture?',
          options: [
            'The elderly auntie struggled to balance two heavy grocery bags.',
            'There are people.',
            'The sky is nice.',
          ],
          answer: 'The elderly auntie struggled to balance two heavy grocery bags.',
          hint: 'Look for objects characters are holding.',
          explanation: 'Noticing the two heavy grocery bags explains why she needed help.',
        },
      ],
      [
        {
          id: 'pd-s2-1',
          type: 'Action Description',
          question: 'Replace “I can see two children and a puppy.” with a vivid ACTION sentence.',
          options: [
            'There is a puppy and two children.',
            'The two children knelt gently beside the bench to comfort the frightened puppy.',
            'Children puppy bench.',
          ],
          answer: 'The two children knelt gently beside the bench to comfort the frightened puppy.',
          hint: 'Describe what the children are DOING.',
          explanation: '“knelt gently… to comfort” turns static objects into meaningful action.',
        },
        {
          id: 'pd-s2-2',
          type: 'Emotion Clue',
          question: 'In a picture, a boy’s shoulders droop and he stares down at a spilled ice cream cone. How does he feel?',
          options: ['disappointed and upset', 'excited to race', 'sleepy in bed'],
          answer: 'disappointed and upset',
          hint: 'Read his drooping shoulders and downward gaze.',
          explanation: 'Drooping shoulders and staring at a spilled treat show disappointment.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'pda-1', subtopic: '4.1', type: 'Avoid Repetition', question: 'Which sentence avoids dull “I can see…” listing?', options: ['I can see a red lantern. I can see noodles.', 'Glowing red lanterns swayed above steaming bowls of noodles.', 'There is a lantern and there is a bowl.'], answer: 'Glowing red lanterns swayed above steaming bowls of noodles.', explanation: 'Blending objects with vivid adjectives and verbs reads naturally.' },
      { id: 'pda-2', subtopic: '4.1', type: 'Background Clue', question: 'Why should we look at the BACKGROUND of a picture too?', options: ['It gives helpful setting and approaching-action clues.', 'So we can ignore the main characters.', 'To count every leaf on every tree.'], answer: 'It gives helpful setting and approaching-action clues.', explanation: 'Background clues like an approaching bus or dark storm clouds explain what happens next.' },
      { id: 'pda-3', subtopic: '4.2', type: 'Action Verb', question: 'Which verb best describes holding an umbrella over someone else in the wind?', options: ['tilted', 'slept', 'tasted'], answer: 'tilted', explanation: '“Tilted” accurately shows angling the umbrella to shelter another person.' },
      { id: 'pda-4', subtopic: '4.2', type: 'Infer Emotion', question: 'A girl clutches her chest with wide eyes as rain pours onto her picnic mat. She feels ___.', options: ['shocked and dismayed', 'bored and tired', 'proud and calm'], answer: 'shocked and dismayed', explanation: 'Wide eyes and clutching her chest show sudden shock and dismay.' },
      { id: 'pda-5', subtopic: '4.2', type: 'Accuracy', question: 'What should a good picture description stick to?', options: ['Visual clues shown in the picture and logical details that fit it', 'Unrelated superheroes from another cartoon', 'Only one-word labels'], answer: 'Visual clues shown in the picture and logical details that fit it', explanation: 'Stay faithful to the scene while bringing actions and emotions to life.' },
    ],
  },

  'picture-composition': {
    comparisons: [
      {
        title: 'Singapore P3 4-Picture Sequence Blueprint',
        headers: ['Picture', 'Story Stage', 'What to Write'],
        rows: [
          ['Picture 1', 'Beginning (~25 words)', 'Setting, characters, and normal activity before trouble.'],
          ['Picture 2', 'Problem (~25–30 words)', 'What unexpected problem or accident happens?'],
          ['Picture 3', 'Action / Climax (~30+ words)', 'How characters solve it, plus feelings & dialogue.'],
          ['Picture 4', 'Ending (~25 words)', 'Outcome, emotion, and lesson or reflection.'],
        ],
      },
      {
        title: 'Selected-Picture Format & Word Bank Tips',
        headers: ['Step', 'Do This ✓', 'Avoid This ✗'],
        rows: [
          ['Planning', 'Map 5W1H + BME before writing', 'Writing blindly with no ending planned'],
          ['Word Bank', 'Adapt words cleanly into past tense', 'Forcing all words into one weird sentence'],
          ['Flow', 'Link scenes smoothly across 100+ words', 'Writing “In Picture 1… In Picture 2…”'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'pc-s1-1',
          type: '4-Picture Flow',
          question: 'Which sentence transitions smoothly into Picture 3 (running to a pavilion during rain)?',
          options: [
            'Picture 3 shows a pavilion.',
            'Grabbing their picnic basket, the family dashed towards a nearby wooden pavilion for shelter.',
            'In Picture 3, they ran.',
          ],
          answer: 'Grabbing their picnic basket, the family dashed towards a nearby wooden pavilion for shelter.',
          hint: 'Never write “Picture 3” inside your composition.',
          explanation: 'It connects the rain problem directly to sheltering inside the pavilion.',
        },
        {
          id: 'pc-s1-2',
          type: 'Word Count Pacing',
          question: 'To reach the Primary 3 expectation of ~100+ words cleanly, how should you develop each picture?',
          options: [
            'Write just 5 words per picture.',
            'Include actions, sensory details, character feelings, and a line of dialogue.',
            'Copy the title ten times.',
          ],
          answer: 'Include actions, sensory details, character feelings, and a line of dialogue.',
          hint: 'Rich storytelling details naturally reach 100+ words.',
          explanation: 'Actions, feelings, and dialogue create a lively, well-paced 100+ word story.',
        },
      ],
      [
        {
          id: 'pc-s2-1',
          type: 'Word Bank Usage',
          question: 'Word bank: “drenched”, “sheltered”, “grateful”. Pick the sentence using “drenched” accurately.',
          options: [
            'The sunny sky was very drenched.',
            'Without an umbrella, Ethan was soon drenched from head to toe.',
            'We ate a drenched sandwich.',
          ],
          answer: 'Without an umbrella, Ethan was soon drenched from head to toe.',
          hint: '“Drenched” means completely soaked by water or rain.',
          explanation: '“Drenched” describes being soaked through by rain.',
        },
        {
          id: 'pc-s2-2',
          type: 'Selected-Picture Planning',
          question: 'In the Selected-Picture format, what is the FIRST smart step before writing?',
          options: [
            'Choose the picture(s) that inspire your best storyline and plan Beginning, Middle, Ending.',
            'Write the ending before reading the prompt.',
            'Ignore the theme completely.',
          ],
          answer: 'Choose the picture(s) that inspire your best storyline and plan Beginning, Middle, Ending.',
          hint: 'Good planning keeps your story connected to the theme.',
          explanation: 'Picking clear picture focus + planning BME guarantees a cohesive composition.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'pca-1', subtopic: '5.1', type: 'No Picture Labels', question: 'Which phrasing should you NEVER write inside a P3 picture composition?', options: ['“In Picture 2, it started to rain.”', '“Suddenly, dark clouds gathered overhead.”', '“Moments later, a rainbow appeared.”'], answer: '“In Picture 2, it started to rain.”', explanation: 'Write a continuous story instead of referring to “Picture 1” or “Picture 2”.' },
      { id: 'pca-2', subtopic: '5.1', type: 'Picture Sequence', question: 'In a 4-picture picnic story, which event belongs in Picture 2 (Problem)?', options: ['Packing sandwiches happily at home', 'Sudden heavy rain spoiling the open-air picnic', 'Walking home beneath a bright rainbow'], answer: 'Sudden heavy rain spoiling the open-air picnic', explanation: 'Picture 2 introduces the problem after the calm setup in Picture 1.' },
      { id: 'pca-3', subtopic: '5.2', type: 'Word Bank', question: 'Word bank: “pavilion”, “downpour”. Complete: “They sheltered inside the wooden ___ until the ___ stopped.”', options: ['downpour / pavilion', 'pavilion / downpour', 'basket / rainbow'], answer: 'pavilion / downpour', explanation: 'A pavilion is a shelter; a downpour is heavy rain.' },
      { id: 'pca-4', subtopic: '5.2', type: 'Planning', question: 'Why should you jot a quick 5W1H / BME plan before writing?', options: ['So your story stays logical, stays on theme, and avoids rushing the ending', 'So you write fewer than 30 words', 'To skip using punctuation'], answer: 'So your story stays logical, stays on theme, and avoids rushing the ending', explanation: 'A 2-minute plan prevents plot holes and rushed endings.' },
      { id: 'pca-5', subtopic: '5.2', type: 'Word Target', question: 'What is the typical Singapore P3 composition length target?', options: ['Around 20 words', 'Around 100 words or more of coherent storytelling', 'Exactly 12 words'], answer: 'Around 100 words or more of coherent storytelling', explanation: 'P3 students aim for ~100+ words with clear Beginning, Middle, and Ending.' },
    ],
  },

  'story-sequencing': {
    comparisons: [
      {
        title: 'Useful Sequence Connectors',
        headers: ['Story Stage', 'Connectors to Use', 'Punctuation Tip'],
        rows: [
          ['Start', 'First, / At first, / To begin with,', 'Comma after opening connector'],
          ['Middle Steps', 'Next, / Then / After that, / Meanwhile, / Soon,', 'Vary them — do not repeat “Then”'],
          ['End', 'Finally, / In the end, / At last,', 'Comma after opening connector'],
        ],
      },
      {
        title: 'Cause & Effect Time Logic',
        headers: ['Earlier Action (Cause)', 'Later Action (Effect)'],
        rows: [
          ['Storm clouds gathered', '→ Heavy rain began to fall'],
          ['They called the number on the collar', '→ The owner hurried to the park'],
          ['Wei Ming shared his umbrella', '→ The elderly lady stayed dry and smiled'],
        ],
      },
    ],
    subtopicChecks: [
      [
        {
          id: 'ss-s1-1',
          type: 'Logical Order',
          question: 'Which order makes logical sense? (A) They wiped the wet bench. (B) Rain stopped. (C) They sat down to eat.',
          options: ['C → B → A', 'B → A → C', 'A → C → B'],
          answer: 'B → A → C',
          hint: 'Think: Can you wipe the bench dry BEFORE the rain stops?',
          explanation: 'First the rain stops (B), then they wipe the bench (A), then they sit down (C).',
        },
        {
          id: 'ss-s1-2',
          type: 'Cause & Effect',
          question: 'What is the most logical NEXT event after: “Amir spotted a wallet lying beside the canteen stall.”?',
          options: [
            'He handed the wallet to the teacher on duty.',
            'He forgot to wake up in the morning.',
            'He planted a mango tree.',
          ],
          answer: 'He handed the wallet to the teacher on duty.',
          hint: 'Ask what a responsible pupil logically does right after finding a lost wallet.',
          explanation: 'Handing it to the teacher directly follows finding the wallet.',
        },
      ],
      [
        {
          id: 'ss-s2-1',
          type: 'Choose Connector',
          question: 'Complete the middle step: “First, Mei opened her notebook. ___, she wrote down four key words.”',
          options: ['Finally,', 'Next,', 'At the end,'],
          answer: 'Next,',
          hint: 'This is the second step right after “First,”.',
          explanation: '“Next,” smoothly introduces the step following “First,”.',
        },
        {
          id: 'ss-s2-2',
          type: 'Avoid Repeating “Then”',
          question: 'Which pair of lines flows MORE smoothly?',
          options: [
            'Then we washed the fruit. Then we sliced it. Then we served it.',
            'First, we washed the fruit. After that, we sliced it neatly and served it.',
          ],
          answer: 'First, we washed the fruit. After that, we sliced it neatly and served it.',
          hint: 'Avoid repeating “Then” at the start of every single sentence.',
          explanation: 'Varying “First,” and “After that,” makes writing sound much smoother.',
        },
      ],
    ],
    finalAssessment: [
      { id: 'ssa-1', subtopic: '6.1', type: 'Sequence Logic', question: 'Order these events: (1) The rainbow faded. (2) Dark clouds rolled in. (3) They dashed under the shelter.', options: ['2 → 3 → 1', '1 → 2 → 3', '3 → 1 → 2'], answer: '2 → 3 → 1', explanation: 'Storm clouds (2) → dashing to shelter (3) → rainbow fading afterwards (1).' },
      { id: 'ssa-2', subtopic: '6.1', type: 'Cause & Effect', question: 'Why must events appear in time order in a P3 story?', options: ['So the reader can follow cause and effect clearly', 'So the story has no ending', 'To confuse the characters'], answer: 'So the reader can follow cause and effect clearly', explanation: 'Logical time order helps readers understand why each action happens.' },
      { id: 'ssa-3', subtopic: '6.2', type: 'Connector Choice', question: 'Which connector signals the VERY LAST step of a story?', options: ['First,', 'Finally,', 'Meanwhile,'], answer: 'Finally,', explanation: '“Finally,” introduces the concluding step.' },
      { id: 'ssa-4', subtopic: '6.2', type: 'Same Time', question: 'Which connector shows TWO actions happening at the SAME time?', options: ['Meanwhile,', 'Finally,', 'Before that,'], answer: 'Meanwhile,', explanation: '“Meanwhile,” connects two events occurring together.' },
      { id: 'ssa-5', subtopic: '6.2', type: 'Punctuation', question: 'Choose the correctly punctuated connector sentence.', options: ['After that we dried our shoes.', 'After that, we dried our shoes.', 'After, that we dried our shoes.'], answer: 'After that, we dried our shoes.', explanation: 'Place a comma directly after the whole connector phrase “After that,”.' },
    ],
  },
};
