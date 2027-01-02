// Beginner-to-full-understanding progressive teaching guides (Units 1–6, 2 subtopics each)
export const SUBTOPIC_GUIDES_1 = {
  'sentence-construction': [
    {
      intro: 'A clear story starts with sentences that make complete sense on their own. The most reliable sentence recipe in English is Subject + Verb + Object (SVO).',
      basic: 'Think of a sentence like a mini-movie: WHO is doing something (Subject), WHAT action happens (Verb), and WHO or WHAT receives that action (Object).',
      howItWorks: 'Place the Subject first, the Verb right after it, and the Object at the end. Always start with a capital letter and finish with a full stop, question mark, or exclamation mark.',
      rules: [
        'Every complete sentence MUST have a Subject (who/what) and a main Verb (action or state).',
        'Keep Subject + Verb + Object in natural order: “Mei Ling packed her bag.”',
        'Start every sentence with a capital letter and finish with a full stop (.), ? or !.',
      ],
      types: [
        { name: 'Subject (Doer)', desc: 'Person, animal, or thing acting.', ex: 'Ethan · The stray kitten · Our class' },
        { name: 'Verb (Action)', desc: 'What the subject does or is.', ex: 'opened · chased · shared' },
        { name: 'Object (Receiver)', desc: 'Receives the verb’s action.', ex: 'her umbrella · the bouncy ball' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: '', clue: 'Ravi carried', after: ' his blue backpack.' },
        { level: 'Easy', before: '', clue: 'The puppy chased', after: ' a yellow leaf.' },
        { level: 'Medium', before: 'At the bus stop, ', clue: 'Mei Ling held', after: ' an umbrella.' },
        { level: 'Medium', before: 'The cheerful prefect ', clue: 'guided', after: ' the Primary One pupils.' },
        { level: 'Challenge', before: 'Quickly reacting to the wind, ', clue: 'Afiq caught', after: ' his fluttering worksheet.' },
      ],
      realLife: [
        { setting: 'In Your Composition', line: '“Siti zipped her pencil case and walked towards the canteen.”' },
        { setting: 'Checking Word Tiles', line: 'Ask: Who did it? (Subject) → What did they do? (Verb) → To what? (Object).' },
      ],
      confusion: {
        title: 'Subject vs Object Mix-up',
        note: '“The ball kicked Ravi” means the ball has feet! Keep the doer first (“Ravi kicked the ball”) so the meaning stays right.',
      },
      visualCaption: 'Subject (who) → Verb (action) → Object (receiver) keeps every sentence crisp and clear.',
    },
    {
      intro: 'When writing quickly during an exam, it is easy to drop part of a sentence (a fragment) or mash two sentences together without punctuation (a run-on).',
      basic: '“Running to the bus stop.” is a fragment because we do not know WHO ran or WHEN. “The bus stopped we got on.” is a run-on because two whole sentences collided.',
      howItWorks: 'Test each sentence by reading it alone. If it starts with “Because” or “After” or uses an -ing word without was/were, attach a main clause. If two full sentences sit together, add a full stop or comma + conjunction.',
      rules: [
        'Fix a missing-subject fragment by adding who did the action (“Afiq ran…”).',
        'Fix an -ing fragment by adding is/was/were (“Wei Ming was holding an umbrella.”).',
        'Never leave “Because…” or “When…” alone — connect it to a complete main clause.',
        'Fix run-on sentences with a full stop (.) or a comma + connector (, and / , but / , so).',
      ],
      types: [
        { name: 'Missing Subject/Verb', desc: 'A phrase pretending to be a sentence.', ex: 'Under the bench. → A puppy hid under the bench.' },
        { name: 'Dangling “Because”', desc: 'A dependent clause left unfinished.', ex: 'Because it rained, we stayed indoors.' },
        { name: 'Run-on Collision', desc: 'Two complete thoughts with no break.', ex: 'It rained, so we opened our umbrellas.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Fixed: ', clue: 'The children rested', after: ' under the tall rain tree.' },
        { level: 'Easy', before: 'Fixed: ', clue: 'Ethan was holding', after: ' a bright torchlight.' },
        { level: 'Medium', before: 'Fixed: ', clue: 'Because the puppy shivered,', after: ' Siti wrapped it in her towel.' },
        { level: 'Medium', before: 'Fixed run-on: The bell rang', clue: ', and', after: ' everyone lined up neatly.' },
        { level: 'Challenge', before: 'Fixed: ', clue: 'After the downpour stopped,', after: ' a bright rainbow appeared.' },
      ],
      realLife: [
        { setting: 'Proofreading Check', line: 'Read each sentence from capital letter to full stop by itself to catch fragments.' },
        { setting: 'Fixing Run-ons', line: 'Never glue two whole sentences together with only a comma — add “and”, “but”, or “so”, or use a full stop.' },
      ],
      confusion: {
        title: 'Why “Because it rained.” is wrong',
        note: 'Even though it has a subject (“it”) and verb (“rained”), starting with “Because” turns it into a half-thought that MUST attach to a main sentence.',
      },
      visualCaption: 'Compare broken fragments on the left with repaired, complete sentences on the right.',
    },
  ],

  'expanding-sentences': [
    {
      intro: 'Plain sentences like “A dog barked.” tell the basic fact, but they do not help the reader see or hear the scene. Vivid adjectives and adverbs turn plain lines into lively writing.',
      basic: 'Adjectives describe nouns (“a tiny brown puppy”). Adverbs describe verbs (“barked loudly”, “spoke gently”).',
      howItWorks: 'Spot a plain noun or plain verb in your draft and upgrade it with 1–2 exact adjectives or a clear adverb — without overstuffing.',
      rules: [
        'Use 1–2 carefully chosen adjectives before a noun (Rule of Two).',
        'Pair verbs with clear adverbs showing how the action happened (gently, eagerly, anxiously).',
        'Avoid non-standard words like “fastly” or piling five similar words in a row.',
      ],
      types: [
        { name: 'Adjective (Noun Helper)', desc: 'Describes size, colour, age, or feeling.', ex: 'a frail elderly lady · a yellow umbrella' },
        { name: 'Adverb (Verb Helper)', desc: 'Describes how an action happens.', ex: 'crouched gently · whimpered pitifully' },
        { name: 'Strong Replacement', desc: 'Upgrade both verb and adverb together.', ex: 'trudged wearily · beamed warmly' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'A ', clue: 'tiny brown', after: ' puppy barked ', clue2: 'softly', after2: '.' },
        { level: 'Easy', before: 'The ', clue: 'kind', after: ' prefect smiled ', clue2: 'cheerfully', after2: '.' },
        { level: 'Medium', before: 'Heavy rain splashed ', clue: 'noisily', after: ' onto the ', clue2: 'wet', after2: ' pavement.' },
        { level: 'Medium', before: 'Ethan knelt ', clue: 'carefully', after: ' beside the ', clue2: 'frightened', after2: ' kitten.' },
        { level: 'Challenge', before: 'The ', clue: 'grateful elderly', after: ' lady thanked Wei Ming ', clue2: 'warmly', after2: '.' },
      ],
      realLife: [
        { setting: 'Picture Composition', line: 'Instead of “a lady with a bag”, write “an elderly lady with two heavy grocery bags”.' },
        { setting: 'Action Scenes', line: 'Instead of “ran fast”, write “dashed swiftly” or “sprinted urgently”.' },
      ],
      confusion: {
        title: 'More words ≠ better writing',
        note: '“A big giant huge enormous dog” sounds clumsy. One strong phrase like “an enormous shaggy dog” is far better!',
      },
      visualCaption: 'Climb the Sentence Ladder: Base Sentence → +Adjective → +Adverb → Complete vivid line.',
    },
    {
      intro: 'Once your adjectives and adverbs are crisp, use the 5W helper questions — Who, What, Where, When, Why — to stretch short sentences into complete composition sentences.',
      basic: 'Start with “Mei Ling waited.” Ask When? (“After school”), Where? (“at the bus stop”), Why? (“because it was raining”). Result: “After school, Mei Ling waited at the bus stop because it was raining.”',
      howItWorks: 'You do not need all five Ws in every sentence. Adding 2 or 3 details (such as When + Where + Why) gives your story rich clarity.',
      rules: [
        'Use When words at the front or end (“Yesterday afternoon,” / “early on Sunday”).',
        'Add Where phrases (“beneath the wooden bench”, “along the park path”).',
        'Add Why details using “because”, “so that”, or “to + verb” (“to find its owner”).',
      ],
      types: [
        { name: 'WHEN (Time)', desc: 'Sets the moment in the day.', ex: 'Early on Saturday morning, / Moments later,' },
        { name: 'WHERE (Place)', desc: 'Shows the exact spot.', ex: 'near the park bench / inside the pavilion' },
        { name: 'WHY (Reason)', desc: 'Explains why characters acted.', ex: 'to stay dry / because storm clouds rolled in' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: '', clue: 'On Sunday morning,', after: ' Siti watered the plants.' },
        { level: 'Easy', before: 'Afiq waited ', clue: 'at the sheltered bus stop', after: '.' },
        { level: 'Medium', before: '', clue: 'Yesterday afternoon,', after: ' the friends cycled ', clue2: 'along the park connector', after2: '.' },
        { level: 'Medium', before: 'Ethan knelt beside the bench ', clue: 'to read the puppy’s collar tag', after: '.' },
        { level: 'Challenge', before: '', clue: 'Just before sunset,', after: ' Ravi hurried home ', clue2: 'because thunder rumbled overhead', after2: '.' },
      ],
      realLife: [
        { setting: 'Fixing Short Drafts', line: 'If your draft is under 100 words, ask “Where?” and “Why?” on 3 plain sentences!' },
        { setting: 'Smooth Opening Lines', line: 'Combine When + Who + Where in Paragraph 1 to orient the reader immediately.' },
      ],
      confusion: {
        title: 'Do not split Verb and Object!',
        note: 'Put “Yesterday” or “happily” before the verb or after the object — never write “She ate yesterday her sandwich.”',
      },
      visualCaption: 'Use the 5W Helper Wheel (Who, What, Where, When, Why) to expand bare sentences naturally.',
    },
  ],

  'meaningful-paragraphs': [
    {
      intro: 'A composition becomes much easier to read when you group related sentences into clear paragraphs. Every meaningful paragraph works like a tasty burger!',
      basic: 'Top Bun = Topic Sentence (the main idea). Fillings = 2–3 Supporting Details. Bottom Bun = Closing Sentence (wraps it up).',
      howItWorks: 'Decide the ONE main idea for your paragraph first. Write a clear Topic Sentence, follow with 2–3 vivid detail sentences, and close with a short summary or feeling sentence.',
      rules: [
        'Write one Topic Sentence near the start so the reader knows the paragraph’s focus.',
        'Add 2–3 Supporting Details with specific actions, sensory clues, or examples.',
        'Finish with a Closing Sentence that shows the outcome or character’s feeling.',
      ],
      types: [
        { name: 'Topic Sentence', desc: 'Introduces the paragraph’s one main idea.', ex: 'Recess is my favourite part of school.' },
        { name: 'Supporting Details', desc: 'Actions, facts, and sensory clues.', ex: 'My friends and I chat over warm noodles…' },
        { name: 'Closing Sentence', desc: 'Sums up the feeling or result.', ex: 'Soon we head back to class refreshed.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Topic: ', clue: 'Our school Eco-Garden is peaceful and green.', after: '' },
        { level: 'Easy', before: 'Detail: ', clue: 'Bright yellow butterflies flutter', after: ' above the hibiscus bushes.' },
        { level: 'Medium', before: 'Detail: ', clue: 'Pupils take turns watering the herbs', after: ' every morning before assembly.' },
        { level: 'Medium', before: 'Closing: ', clue: 'Spending five minutes there', after: ' always makes me feel calm.' },
        { level: 'Challenge', before: 'Full flow: ', clue: 'Topic → 2–3 on-topic details → Closing sentence', after: ' forms one strong paragraph.' },
      ],
      realLife: [
        { setting: 'Planning P3 Essays', line: 'Plan 3–4 paragraphs: Beginning, Middle Problem, Climax/Action, and Ending.' },
        { setting: 'Checking Paragraph Size', line: 'Aim for 3–5 well-crafted sentences per paragraph rather than one huge block.' },
      ],
      confusion: {
        title: 'One-sentence paragraphs vs Giant blocks',
        note: 'Do not hit Enter after every single sentence (except dialogue!), and do not write 120 words in one block. Group 3–5 related sentences together.',
      },
      visualCaption: 'The Paragraph Burger stacks Topic Sentence (Top Bun), Details (Fillings), and Closing Sentence (Bottom Bun).',
    },
    {
      intro: 'Even a well-written sentence fails if it sits inside the wrong paragraph! Paragraph unity means every single sentence supports the Topic Sentence.',
      basic: 'If your paragraph is about “Feeding a stray puppy”, a sentence about “My cousin’s new bicycle” does not belong there.',
      howItWorks: 'Check each sentence against your Topic Sentence. Remove off-topic lines, and start a brand-new paragraph whenever Time, Place, Event, or Speaker changes.',
      rules: [
        'Keep every detail sentence strictly connected to the paragraph’s Topic Sentence.',
        'Start a NEW paragraph when Time jumps (“Ten minutes later,”).',
        'Start a NEW paragraph when Place shifts, a major Event begins, or a new Speaker talks.',
      ],
      types: [
        { name: 'Time Shift', desc: 'Story moves to a later moment.', ex: 'The next morning, / Half an hour later,' },
        { name: 'Place / Event Shift', desc: 'Characters move or trouble strikes.', ex: 'Suddenly, dark clouds rolled across the sky!' },
        { name: 'Speaker Shift', desc: 'A new person speaks in dialogue.', ex: '“Look over there!” whispered Ethan.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'On-topic: ', clue: 'We packed sandwiches and apples', after: ' for the park picnic.' },
        { level: 'Easy', before: 'Off-topic (cut!): ', clue: 'My brother likes maths.', after: ' (Unrelated to picnic!)' },
        { level: 'Medium', before: 'New paragraph cue: ', clue: 'Suddenly, heavy raindrops splashed', after: ' onto the grass.' },
        { level: 'Medium', before: 'New time cue: ', clue: 'Twenty minutes later,', after: ' the storm cleared into a rainbow.' },
        { level: 'Challenge', before: 'Closing unity: ', clue: 'Even with the surprise shower,', after: ' the picnic became our happiest Saturday.' },
      ],
      realLife: [
        { setting: 'TiPToP Memory Trick', line: 'Start a new paragraph for Time, Place, Topic, or Person speaking!' },
        { setting: 'Editing Drafts', line: 'Cross out any sentence that drifts away from the paragraph’s main idea.' },
      ],
      confusion: {
        title: 'Should I leave a blank line between paragraphs?',
        note: 'Yes! Either indent the first line or leave a clean blank line so readers can spot each paragraph immediately.',
      },
      visualCaption: 'Spot and weed out the off-topic sentence so every line matches the Topic Sentence.',
    },
  ],

  'picture-description': [
    {
      intro: 'Picture description trains you to notice every important clue in an illustration before you start writing a story.',
      basic: 'Do not write “I can see a boy. I can see rain.” Instead, look at Setting (where/when/weather), Characters (who), and Props (what they hold).',
      howItWorks: 'Scan the picture from background to foreground. Describe the sky, setting, and background details first, then zoom in on the characters’ appearances and objects.',
      rules: [
        'Describe the Setting (place, time of day, weather) vividly.',
        'Name specific Characters and Props (“an elderly auntie carrying two heavy grocery bags”).',
        'Avoid repeating “In the picture I can see…” or “There is…”.',
      ],
      types: [
        { name: 'Setting & Weather', desc: 'Place, lighting, sky, ground.', ex: 'dark storm clouds · glistening puddles' },
        { name: 'Characters', desc: 'Age, clothing, expressions.', ex: 'a Primary 3 boy in neat school uniform' },
        { name: 'Props & Background', desc: 'Objects & distant clues.', ex: 'yellow umbrella · approaching green bus' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Setting: ', clue: 'Grey clouds hung low', after: ' over the wet bus stop.' },
        { level: 'Easy', before: 'Prop: ', clue: 'The boy held', after: ' a bright yellow umbrella.' },
        { level: 'Medium', before: 'Character: ', clue: 'An elderly lady gripped', after: ' two bulging paper grocery bags.' },
        { level: 'Medium', before: 'Background: ', clue: 'Further down the wet street,', after: ' a green bus rolled towards them.' },
        { level: 'Challenge', before: 'Combined: ', clue: 'Braving the steady downpour,', after: ' Wei Ming waited beside the shelter with his umbrella ready.' },
      ],
      realLife: [
        { setting: 'P3 Picture Prompts', line: 'Spend 30 seconds circling Setting, Characters, Props, and Background clues before writing.' },
        { setting: 'Replacing “There is”', line: 'Turn “There is a bus coming” into “A green bus rolled steadily down the glistening road.”' },
      ],
      confusion: {
        title: 'Inventing things NOT in the picture',
        note: 'Add sensible story details (names, thoughts, feelings), but never invent random objects that contradict the picture!',
      },
      visualCaption: 'The 4-Quadrant Picture Checklist: Setting, Characters, Actions, and Emotions.',
    },
    {
      intro: 'Once you know WHO is in the picture and WHERE they are, describe the ACTIONS happening and the EMOTIONS visible on their faces.',
      basic: 'Faces, eyes, eyebrows, and hands tell a silent story. Raised eyebrows and a warm smile show relief; hunched shoulders and wide eyes show worry.',
      howItWorks: 'Pair each character with an exact action verb (“tilted”, “crouched”, “sheltered”) and explain the feeling shown by their face or posture.',
      rules: [
        'Use exact action verbs instead of plain “was” or “did”.',
        'Read facial expressions and posture to infer accurate emotions (relieved, anxious, grateful, startled).',
        'Link the action directly to the emotion (“…smiling gratefully to stay dry”).',
      ],
      types: [
        { name: 'Action Verbs', desc: 'Show clear movement.', ex: 'tilted · crouched · dashed · comforted' },
        { name: 'Facial Clues', desc: 'Eyes, brows, mouth.', ex: 'wide eyes · warm smile · furrowed brow' },
        { name: 'Body Language', desc: 'Hands and posture.', ex: 'clutched bags tightly · knelt gently' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Action: ', clue: 'Mei Ling knelt', after: ' beside the park bench.' },
        { level: 'Easy', before: 'Emotion: ', clue: 'The elderly lady smiled', after: ' with relief.' },
        { level: 'Medium', before: 'Body clue: ', clue: 'Cupping her hands gently,', after: ' Siti stroked the trembling puppy.' },
        { level: 'Medium', before: 'Face clue: ', clue: 'His eyes widened in surprise', after: ' as thunder rumbled above.' },
        { level: 'Challenge', before: 'Blended: ', clue: 'Tilting his umbrella carefully,', after: ' Wei Ming shielded the grateful auntie from the rain.' },
      ],
      realLife: [
        { setting: 'Emotion Vocabulary', line: 'Swap “happy/sad” for grateful, relieved, anxious, startled, thrilled, or disappointed.' },
        { setting: 'Action + Reason', line: 'Ask: “Why is the character making that face?” and include that reason in your sentence.' },
      ],
      confusion: {
        title: 'Describing vs Storytelling',
        note: 'Picture description zooms in accurately on what is happening right in the frame — preparing you to connect all frames into a story!',
      },
      visualCaption: 'Pair every visible Action with a Facial or Body Clue to express emotion clearly.',
    },
  ],

  'picture-composition': [
    {
      intro: 'In Singapore Primary 3 English, picture compositions often show a 4-picture sequence (Pictures 1, 2, 3, and 4) telling one connected story.',
      basic: 'Picture 1 sets the scene; Picture 2 introduces a problem; Picture 3 shows how characters respond; Picture 4 wraps up the ending.',
      howItWorks: 'Treat the four pictures like four chapters of ONE movie. Never write “In Picture 1…” — instead, expand each frame with actions, feelings, and smooth time transitions to reach 100+ words.',
      rules: [
        'Write a continuous story — NEVER write “Picture 1”, “Picture 2”, “Picture 3”, or “Picture 4” in your essay.',
        'Develop every picture with 2–4 detailed sentences (actions, senses, feelings, and dialogue).',
        'Connect frames with smooth transitions (“Just then,”, “Quickly grabbing…”, “Soon after,”).',
      ],
      types: [
        { name: 'Pic 1 · Beginning', desc: 'Characters, setting, happy start.', ex: 'Packing picnic basket on Saturday morning' },
        { name: 'Pic 2 · Problem', desc: 'What unexpected trouble strikes?', ex: 'Dark storm clouds & sudden downpour' },
        { name: 'Pic 3 · Action / Climax', desc: 'How do characters handle it?', ex: 'Dashing under a pavilion & sharing food' },
        { name: 'Pic 4 · Ending', desc: 'Outcome, rainbow & feeling.', ex: 'Walking home smiling under a rainbow' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Pic 1: ', clue: 'On a sunny Saturday,', after: ' Amir’s family laid out a picnic mat at the park.' },
        { level: 'Medium', before: 'Pic 2: ', clue: 'Suddenly, dark clouds gathered', after: ' and fat raindrops splashed onto the sandwiches.' },
        { level: 'Medium', before: 'Pic 3: ', clue: 'Dashing beneath a wooden pavilion,', after: ' they stayed dry and cheered one another up.' },
        { level: 'Challenge', before: 'Pic 4: ', clue: 'When the rain eased,', after: ' a bright rainbow arched overhead as they walked home happily.' },
      ],
      realLife: [
        { setting: 'P3 Word Count Goal', line: 'Writing 25–35 words per picture naturally carries your story cleanly past 100 words!' },
        { setting: 'Checking Continuity', line: 'Make sure the characters’ names and outfits stay consistent from Picture 1 to Picture 4.' },
      ],
      confusion: {
        title: 'Do not turn 4 pictures into 4 disconnected captions!',
        note: 'Add what happened BETWEEN pictures (running from the lawn to the pavilion) so your story reads seamlessly.',
      },
      visualCaption: 'The Singapore P3 4-Picture Sequence Flow connects Beginning → Problem → Action → Ending into 100+ words.',
    },
    {
      intro: 'Some Primary 3 composition tasks give you a theme (e.g. “A Kind Deed”) with several pictures to select from plus a Word Bank of helping words.',
      basic: 'Pick the picture(s) that match the theme best, map out a 5W1H + BME plan, and weave 4–6 helping words naturally into your sentences.',
      howItWorks: 'Look at the Word Bank words first and check their meanings and tenses. Plan your Beginning, Middle, and Ending in 2 minutes before writing so you stay right on theme.',
      rules: [
        'Choose the picture(s) you can describe most vividly and keep them central to your plot.',
        'Jot a quick 5W1H / BME plan before writing Paragraph 1.',
        'Adapt helping words into the right tense and grammar (e.g. “grateful”, “sheltered”, “drenched”).',
      ],
      types: [
        { name: 'Theme Anchor', desc: 'Tie every paragraph to the given theme.', ex: 'Theme: A Kind Deed → helping an elderly lady' },
        { name: '5W1H Quick Plan', desc: 'Note Who, Where, When, Problem, Solution.', ex: 'Wei Ming · bus stop · rain · umbrella · grateful' },
        { name: 'Word Bank Craft', desc: 'Use helping words accurately in past tense.', ex: 'drenched · pavilion · relieved · downpour' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Word: ', clue: 'downpour', after: ' → “They waited under the roof during the heavy downpour.”' },
        { level: 'Medium', before: 'Word: ', clue: 'drenched', after: ' → “Without an umbrella, Auntie May would have been drenched.”' },
        { level: 'Medium', before: 'Word: ', clue: 'grateful', after: ' → “With a grateful smile, she thanked the thoughtful boy.”' },
        { level: 'Challenge', before: 'Plan check: ', clue: '25w Beginning + 60w Middle + 25w Ending', after: ' = 110-word P3 composition!' },
      ],
      realLife: [
        { setting: 'Exam Strategy', line: 'Tick each helping word lightly on your question paper as you weave it cleanly into your story.' },
        { setting: 'Avoid Forced Words', line: 'Only use a word-bank word if you know its true meaning and it fits your plot naturally.' },
      ],
      confusion: {
        title: 'Do I have to use EVERY single picture in Selected-Picture format?',
        note: 'Follow your prompt instructions carefully: in Selected-Picture format, choose at least one picture (or combine two) that fits your cohesive story best.',
      },
      visualCaption: 'Plan your Selected-Picture composition around the theme and weave Word Bank vocabulary naturally.',
    },
  ],

  'story-sequencing': [
    {
      intro: 'Readers understand a story best when events unfold in clear time order with sensible cause and effect.',
      basic: 'You must find a wallet BEFORE you return it, and dark clouds must gather BEFORE rain pours down!',
      howItWorks: 'Check the timeline of your plot from start to finish. Ask after every sentence: “Could this happen right after the previous action?”',
      rules: [
        'Keep events in true chronological (time) order from Beginning to Ending.',
        'Show clear cause and effect between steps (“Because the wind blew strongly, the kite tangled.”).',
        'Do not jump backwards randomly without a clear time cue.',
      ],
      types: [
        { name: 'Setup / Cause', desc: 'What triggers the situation.', ex: 'Dark clouds rolled across the sky.' },
        { name: 'Action Response', desc: 'What characters do next.', ex: 'They packed the mat and dashed to shelter.' },
        { name: 'Result / Effect', desc: 'What happens as an outcome.', ex: 'Everyone stayed dry and safe inside.' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: 'Step 1: ', clue: 'Ethan spotted a lost puppy', after: ' hiding beneath a bench.' },
        { level: 'Easy', before: 'Step 2: ', clue: 'He checked its collar tag', after: ' for a phone number.' },
        { level: 'Medium', before: 'Step 3: ', clue: 'Dad called the owner immediately', after: ' while Mei kept the pup calm.' },
        { level: 'Challenge', before: 'Step 4: ', clue: 'Minutes later, the relieved owner arrived', after: ' and thanked them warmly.' },
      ],
      realLife: [
        { setting: 'Ordering Pictures', line: 'Number your events 1 → 2 → 3 → 4 during planning so nothing happens out of order.' },
        { setting: 'Cause & Effect', line: 'Words like “so”, “therefore”, and “as a result” highlight clear cause and effect.' },
      ],
      confusion: {
        title: 'Skipping the “How” step',
        note: 'Do not jump straight from “We found a puppy” to “The owner hugged us”! Include the middle step (reading the collar and calling the owner).',
      },
      visualCaption: 'Cause → Action → Effect keeps your story timeline logical and easy to follow.',
    },
    {
      intro: 'Sequence connectors act like road signs guiding the reader smoothly from one step to the next without repeating “Then… Then… Then…”.',
      basic: 'Start with “First,”, move through the middle with “Next,”, “Then”, and “After that,”, and finish with “Finally,”.',
      howItWorks: 'Vary your sequence connectors across paragraphs and always place a comma right after opening connectors like “First,”, “Next,”, “After that,”, and “Finally,”.',
      rules: [
        'Use “First,” or “At first,” near the beginning of a sequence.',
        'Vary middle connectors: “Next,”, “After that,”, “Soon,”, “Meanwhile,”.',
        'Close with “Finally,” or “In the end,”.',
        'Put a comma right after an opening connector (“After that, we wiped the bench.”).',
      ],
      types: [
        { name: 'Start', desc: 'Opens step one.', ex: 'First, / At first,' },
        { name: 'Middle', desc: 'Moves events forward.', ex: 'Next, / After that, / Soon, / Meanwhile,' },
        { name: 'End', desc: 'Signals the final step.', ex: 'Finally, / In the end,' },
      ],
      progressiveExamples: [
        { level: 'Easy', before: '', clue: 'First,', after: ' Mei washed the fresh mangoes.' },
        { level: 'Easy', before: '', clue: 'Next,', after: ' she sliced them neatly onto a plate.' },
        { level: 'Medium', before: '', clue: 'Meanwhile,', after: ' Ethan set the spoons and bowls on the table.' },
        { level: 'Medium', before: '', clue: 'After that,', after: ' they poured chilled juice into four glasses.' },
        { level: 'Challenge', before: '', clue: 'Finally,', after: ' the whole family enjoyed the picnic together.' },
      ],
      realLife: [
        { setting: 'Fixing “Then” Overload', line: 'Limit yourself to ONE “Then” per page — swap extras for “Next,”, “Soon,”, or “Moments later,”!' },
        { setting: 'Simultaneous Action', line: 'Use “Meanwhile,” when two characters do helpful things at the same time.' },
      ],
      confusion: {
        title: 'Forgetting the comma after “After that”',
        note: 'Write “After that, he…” (comma after the whole two-word phrase, never “After, that”).',
      },
      visualCaption: 'Cross the Sequence Bridge cleanly using First → Next → Then → After that → Finally.',
    },
  ],
};
