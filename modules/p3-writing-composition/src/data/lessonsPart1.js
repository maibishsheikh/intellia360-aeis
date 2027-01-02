// Primary 3 English Writing & Composition — Units 1 to 6 (Singapore MOE Syllabus, British English)
export const LESSONS_PART_1 = [
  {
    id: 'sentence-construction',
    number: 1,
    phase: 'Part 1 · Sentence Foundations',
    title: 'Sentence Construction',
    subtitle: 'Subject + Verb + Object, Word-Tile Building & Fixing Fragments',
    image: './assets/classroom-story-scene.jpg',
    labType: 'sentence-construction',
    intro:
      'Every strong composition begins with clear, complete sentences. In this unit, you will build sentences using the Subject + Verb + Object pattern and learn how to spot and fix incomplete fragments.',
    definition:
      'A complete sentence expresses a whole thought with a subject, a main verb, a capital letter at the start, and an end mark.',
    objectives: [
      'Arrange Subject + Verb + Object word tiles into clear, natural sentences.',
      'Tell a complete sentence apart from an incomplete sentence fragment.',
      'Repair sentence fragments and run-on sentences cleanly.',
    ],
    sections: [
      {
        code: '1.1',
        title: 'Subject + Verb + Object (SVO)',
        visualId: 'sc-svo',
        concept:
          'Most English sentences follow a simple, reliable order: Subject (who or what does the action) + Verb (the action) + Object (who or what receives the action). Keeping words in this natural order makes your writing effortless to read.',
        howToUse: [
          { name: 'Subject (Who / What)', desc: 'Names the person, animal, or thing doing the action (Wei Ming, The stray kitten).' },
          { name: 'Verb (Action)', desc: 'Tells what the subject does (carried, chased, painted).' },
          { name: 'Object (Receiver)', desc: 'Receives the action when needed (the heavy basket, a bright butterfly).' },
        ],
        examples: [
          { before: '', clue: 'Mei Ling packed', after: ' her blue school bag.' },
          { before: 'The friendly baker ', clue: 'baked warm buns', after: ' early in the morning.' },
          { before: '', clue: 'Our class planted', after: ' three young herbs in the garden.' },
          { before: 'A sudden gust of wind ', clue: 'blew the umbrella', after: ' across the pavement.' },
        ],
        remember: 'Check every sentence for a clear WHO (Subject) and DID WHAT (Verb), starting with a capital letter and ending with a full stop.',
      },
      {
        code: '1.2',
        title: 'Fixing Fragments and Run-ons',
        visualId: 'sc-fragments',
        concept:
          'A fragment is a broken piece of a sentence — it might miss a subject, miss a main verb, or start with "Because" without finishing the thought. A run-on pushes two complete sentences together without a full stop or conjunction.',
        howToUse: [
          { name: 'Missing Subject', desc: 'Wrong: "Ran to the bus stop." → Fixed: "Afiq ran to the bus stop."' },
          { name: 'Missing Main Verb', desc: 'Wrong: "The girl in the yellow raincoat." → Fixed: "The girl in the yellow raincoat waited patiently."' },
          { name: 'Unfinished "Because" Clause', desc: 'Wrong: "Because the rain poured heavily." → Fixed: "We sheltered inside because the rain poured heavily."' },
          { name: 'Fixing Run-ons', desc: 'Split two ideas with a full stop, or join them with a comma and a connector like "and", "but", or "so".' },
        ],
        examples: [
          { before: 'Fragment fixed: ', clue: 'After the bell rang,', after: ' the pupils lined up neatly.' },
          { before: 'Missing verb fixed: The brown puppy ', clue: 'wagged its tail', after: ' beside the bench.' },
          { before: 'Run-on fixed: We opened our umbrellas', clue: ', and', after: ' we walked carefully across the wet road.' },
          { before: 'Complete thought: ', clue: 'Because he studied hard,', after: ' Ravi improved his composition mark.' },
        ],
        remember: 'Read your sentence aloud! If you feel left hanging ("Wait — what happened?"), it is a fragment.',
      },
    ],
    mistakes: [
      { wrong: 'Holding a bright yellow umbrella in the rain.', right: 'Jun Jie was holding a bright yellow umbrella in the rain.', why: 'An -ing phrase without a subject and helping verb is a fragment.' },
      { wrong: 'Because the puppy looked hungry and cold.', right: 'We fed the puppy because it looked hungry and cold.', why: 'A clause starting with "because" needs a main clause to be complete.' },
      { wrong: 'Siti dropped her coins they rolled under the bench.', right: 'Siti dropped her coins, and they rolled under the bench.', why: 'Two complete thoughts cannot be glued together with nothing between them.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-1a',
        question: 'Which option is a COMPLETE sentence?',
        options: ['Under the shady rain tree in the park.', 'The children rested under the shady rain tree.', 'Resting quietly after a long walk.'],
        answer: 'The children rested under the shady rain tree.',
        hint: 'Look for both a Subject ("The children") and a main Verb ("rested").',
        explanation: '"The children rested under the shady rain tree." has a complete subject and verb.',
      },
      {
        id: 'p3-wc-lc-1b',
        question: 'Put these word tiles in SVO order: [her / Mei / water bottle / dropped]',
        options: ['Dropped Mei her water bottle.', 'Mei dropped her water bottle.', 'Her water bottle Mei dropped.'],
        answer: 'Mei dropped her water bottle.',
        hint: 'Start with Subject → Verb → Object.',
        explanation: '"Mei" (Subject) + "dropped" (Verb) + "her water bottle" (Object).',
      },
    ],
    summary: [
      'Build clear sentences with Subject + Verb + Object order.',
      'Never leave a fragment missing its subject, main verb, or main clause.',
      'Separate or join run-on sentences with a full stop or comma + conjunction.',
    ],
    audioText:
      'Unit One: Sentence Construction. Build strong, clear sentences using Subject, Verb, and Object order, and learn how to spot and repair sentence fragments and run-ons.',
  },
  {
    id: 'expanding-sentences',
    number: 2,
    phase: 'Part 1 · Sentence Foundations',
    title: 'Expanding Simple Sentences',
    subtitle: 'Adding Adjectives, Adverbs & Who, What, Where, When and Why',
    image: './assets/park-lost-puppy-scene.jpg',
    labType: 'expanding-sentences',
    intro:
      'Short sentences like "The boy walked." are correct, but they feel plain. Expanding sentences with vivid adjectives, adverbs, and 5W details helps your reader picture every moment.',
    definition:
      'Sentence expansion adds describing words and Who, What, Where, When, and Why details to turn a bare sentence into a rich story sentence.',
    objectives: [
      'Add accurate adjectives before nouns and adverbs to describe how actions happen.',
      'Expand simple sentences with Where, When, and Why details.',
      'Keep expanded sentences balanced and easy to read without clutter.',
    ],
    sections: [
      {
        code: '2.1',
        title: 'Adding Vivid Adjectives and Adverbs',
        visualId: 'exp-adj-adv',
        concept:
          'Adjectives describe nouns (what kind, size, or colour), while adverbs describe verbs (how an action happens). Choosing one or two precise words paints a sharper picture than piling on five random words.',
        howToUse: [
          { name: 'Upgrade the Noun (Adjective)', desc: '"a dog" → "a shivering brown puppy" or "a cheerful elderly lady".' },
          { name: 'Upgrade the Verb (Adverb)', desc: '"walked" → "walked briskly", "spoke" → "spoke gently", "ran" → "dashed frantically".' },
          { name: 'Rule of Two', desc: 'Use 1–2 well-chosen adjectives per noun so your sentence stays natural.' },
        ],
        examples: [
          { before: 'Simple: The girl opened the box. → Expanded: The ', clue: 'curious little', after: ' girl opened the box ', clue2: 'eagerly', after2: '.' },
          { before: 'Simple: Rain fell. → Expanded: ', clue: 'Heavy', after: ' rain poured ', clue2: 'steadily', after2: ' onto the pavement.' },
          { before: 'Simple: A kitten mewed. → Expanded: A ', clue: 'tiny lost', after: ' kitten mewed ', clue2: 'pitifully', after2: '.' },
          { before: 'Simple: Dad smiled. → Expanded: Dad smiled ', clue: 'warmly', after: ' at my ', clue2: 'colourful', after2: ' drawing.' },
        ],
        remember: 'Pair one vivid adjective with a noun and one clear adverb with a verb to bring plain lines to life.',
      },
      {
        code: '2.2',
        title: 'Expanding with Who, What, Where, When and Why',
        visualId: 'exp-5w',
        concept:
          'When you feel stuck with short sentences, ask the 5W helper questions: Who? What? Where? When? Why? Answering just two or three of them stretches a bare kernel into a complete, informative sentence.',
        howToUse: [
          { name: 'When + Where', desc: '"Yesterday afternoon, Ethan cycled along the park connector."' },
          { name: 'Why (Reason)', desc: 'Use "because", "so that", or "to" ("...to return the wallet to its owner").' },
          { name: 'Smooth Order', desc: 'Put When at the start or end, keep Subject + Verb together, and add Why at the end.' },
        ],
        examples: [
          { before: '', clue: 'Early on Sunday morning,', after: ' Mei Ling watered the orchids ', clue2: 'on the balcony', after2: '.' },
          { before: 'Afiq hurried ', clue: 'towards the bus stop', after: ' ', clue2: 'because dark storm clouds were gathering', after2: '.' },
          { before: '', clue: 'After recess,', after: ' our class gathered ', clue2: 'in the hall to listen to a storytelling talk', after2: '.' },
          { before: 'The kind prefect ', clue: 'helped a Primary One pupil', after: ' ', clue2: 'who had dropped his lunchbox', after2: '.' },
        ],
        remember: 'When + Who + Action + Where + Why is a golden recipe for expanding simple Primary 3 sentences.',
      },
    ],
    mistakes: [
      { wrong: 'The big huge enormous gigantic brown fluffy dog barked loudly noisily.', right: 'The enormous brown dog barked loudly at the gate.', why: 'Overstuffing too many similar adjectives and adverbs makes sentences clumsy.' },
      { wrong: 'The boy ran.', right: 'Yesterday evening, the anxious boy ran home to find his lost key.', why: 'In a composition, bare 3-word sentences miss key When, Where, and Why details.' },
      { wrong: 'She nicely sang in the hall yesterday a sweet song.', right: 'She sang a sweet song gracefully in the hall yesterday.', why: 'Keep the verb and its object ("sang a sweet song") together before placing the adverb.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-2a',
        question: 'Which expanded sentence adds BOTH a vivid adjective and an adverb naturally?',
        options: [
          'The boy went there fastly.',
          'The cheerful boy skipped merrily down the path.',
          'Boy cheerful skipped down path.',
        ],
        answer: 'The cheerful boy skipped merrily down the path.',
        hint: '"Cheerful" describes the boy; "merrily" describes how he skipped.',
        explanation: '"Cheerful" (adjective) and "merrily" (adverb) fit naturally without errors like "fastly".',
      },
      {
        id: 'p3-wc-lc-2b',
        question: 'Which detail answers WHY in: "Siti carried an umbrella to stay dry during her walk home."?',
        options: ['Siti', 'carried an umbrella', 'to stay dry during her walk home'],
        answer: 'to stay dry during her walk home',
        hint: 'Ask: "Why did Siti carry an umbrella?"',
        explanation: '"to stay dry during her walk home" gives the reason (Why).',
      },
    ],
    summary: [
      'Use 1–2 well-chosen adjectives and a clear adverb to sharpen nouns and verbs.',
      'Ask Who, What, Where, When, and Why to stretch short sentences into rich story lines.',
      'Keep Subject + Verb + Object together so expanded sentences stay smooth.',
    ],
    audioText:
      'Unit Two: Expanding Simple Sentences. Learn how to turn plain short sentences into vivid story sentences using adjectives, adverbs, and Who, What, Where, When, and Why details.',
  },
  {
    id: 'meaningful-paragraphs',
    number: 3,
    phase: 'Part 2 · Paragraph & Picture Craft',
    title: 'Writing Meaningful Paragraphs',
    subtitle: 'Topic Sentence, Supporting Details & Closing Sentence',
    image: './assets/proofreading-desk-scene.jpg',
    labType: 'meaningful-paragraphs',
    intro:
      'A good composition is not one giant wall of text. It is built from clear, well-organised paragraphs — each focused on one main idea from start to finish.',
    definition:
      'A meaningful paragraph has a topic sentence introducing the main idea, supporting sentences that explain or describe it, and a closing sentence that wraps it up.',
    objectives: [
      'Write a clear topic sentence that tells the reader what the paragraph is about.',
      'Add 2–3 supporting detail sentences that stay focused on the main idea.',
      'End with a neat closing sentence and start a new paragraph for a new scene or event.',
    ],
    sections: [
      {
        code: '3.1',
        title: 'Topic Sentence and Supporting Details',
        visualId: 'para-structure',
        concept:
          'Think of a paragraph like a Paragraph Burger! The top bun is the Topic Sentence (main idea). The tasty fillings are 2–3 Supporting Details (what happened, sensory clues, feelings). The bottom bun is the Closing Sentence.',
        howToUse: [
          { name: '1. Topic Sentence (Top Bun)', desc: 'Introduces the one big idea of the paragraph ("Recess is my favourite time of the school day.").' },
          { name: '2. Supporting Details (Filling)', desc: 'Give specific examples, actions, or reasons ("First, my friends and I queue at the noodle stall...").' },
          { name: '3. Closing Sentence (Bottom Bun)', desc: 'Sums up the feeling or outcome ("By the time the bell rings, I feel refreshed and ready for class.").' },
        ],
        examples: [
          { before: 'Topic: ', clue: 'Last Saturday morning, our family visited the Botanic Gardens.', after: '' },
          { before: 'Detail 1: ', clue: 'We strolled past towering palm trees', after: ' and admired bright orchids.' },
          { before: 'Detail 2: ', clue: 'At the swan lake, we watched white swans', after: ' glide across the shimmering water.' },
          { before: 'Closing: ', clue: 'It was a peaceful morning that we would remember for a long time.', after: '' },
        ],
        remember: 'One main idea per paragraph: Top Bun (Topic) + Fillings (Details) + Bottom Bun (Closing).',
      },
      {
        code: '3.2',
        title: 'Staying on Topic and Starting New Paragraphs',
        visualId: 'para-unity',
        concept:
          'Every sentence inside a paragraph must belong to the topic sentence. If a sentence jumps to a completely different idea or time, remove it or start a fresh paragraph!',
        howToUse: [
          { name: 'Spot Off-Topic Sentences', desc: 'If the paragraph is about a rainy bus ride, a sentence about eating ice cream last month does not belong.' },
          { name: 'When to Start a New Paragraph', desc: 'Start a new paragraph when the time changes, the place changes, a new event begins, or a new person speaks.' },
          { name: 'Indentation / Line Break', desc: 'Leave a clear line space or indent so each paragraph stands out neatly.' },
        ],
        examples: [
          { before: 'Same topic: ', clue: 'Helping Grandma bake', after: ' → measuring flour, cracking eggs, smelling warm biscuits.' },
          { before: 'New paragraph cue: ', clue: 'Suddenly, a loud crash echoed', after: ' from the kitchen! (New event = new paragraph).' },
          { before: 'New time cue: ', clue: 'The next morning,', after: ' Amir checked on his sprouting bean plant.' },
          { before: 'Closing reflection: ', clue: 'From that day on,', after: ' Siti always checked the weather before cycling.' },
        ],
        remember: 'Start a new paragraph whenever Time, Place, Event, or Speaker changes!',
      },
    ],
    mistakes: [
      { wrong: 'Writing an entire 120-word composition as one single long block without breaks.', right: 'Group ideas into 3–4 clear paragraphs (Beginning, Middle event, Climax, Ending).', why: 'Paragraph breaks help the reader follow your story clearly.' },
      { wrong: 'Topic: My pet hamster. Detail: Last week we went to Sentosa beach.', right: 'Keep every detail about the hamster, such as its wheel, fur, and sunflower seeds.', why: 'Off-topic sentences confuse the reader and weaken paragraph unity.' },
      { wrong: 'Stopping a paragraph abruptly with no closing thought.', right: 'Add a short closing sentence showing how the moment ended or felt.', why: 'A closing sentence gives the paragraph a neat, complete finish.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-3a',
        question: 'Topic Sentence: "Our school Eco-Garden is full of life." Which sentence does NOT belong in this paragraph?',
        options: [
          'Orange butterflies flutter above the blooming hibiscus bushes.',
          'My cousin bought a new pair of blue football boots yesterday.',
          'Rows of bright green basil and mint grow neatly in wooden beds.',
        ],
        answer: 'My cousin bought a new pair of blue football boots yesterday.',
        hint: 'Check which sentence is off-topic and not about the school Eco-Garden.',
        explanation: 'Football boots have nothing to do with the Eco-Garden, so that sentence breaks paragraph unity.',
      },
      {
        id: 'p3-wc-lc-3b',
        question: 'When should you start a NEW paragraph in a story?',
        options: ['After every single sentence', 'When the time, place, or main event changes', 'Only after writing 100 words'],
        answer: 'When the time, place, or main event changes',
        hint: 'Think of the four cues: Time, Place, Event, Speaker.',
        explanation: 'Changing time, place, event, or speaker signals a fresh paragraph.',
      },
    ],
    summary: [
      'Structure each paragraph like a burger: Topic Sentence, Supporting Details, Closing Sentence.',
      'Check that every detail supports the paragraph’s single main idea.',
      'Begin a new paragraph whenever Time, Place, Event, or Speaker changes.',
    ],
    audioText:
      'Unit Three: Writing Meaningful Paragraphs. Build well-organised paragraphs with a topic sentence, focused supporting details, and a neat closing sentence.',
  },
  {
    id: 'picture-description',
    number: 4,
    phase: 'Part 2 · Paragraph & Picture Craft',
    title: 'Picture Description',
    subtitle: 'Observing Setting, Characters, Actions & Emotions',
    image: './assets/rainy-bus-stop-scene.jpg',
    labType: 'picture-description',
    intro:
      'Before writing a great picture composition, you must train your eyes like a detective! Picture description turns what you see in a picture into clear, lively sentences.',
    definition:
      'Picture description means carefully observing the setting, characters, actions, and emotions in an illustration and describing them accurately.',
    objectives: [
      'Identify key clues about the setting (time, weather, place) in an illustration.',
      'Describe characters’ appearances, actions, and body language accurately.',
      'Infer characters’ emotions from facial expressions and posture.',
    ],
    sections: [
      {
        code: '4.1',
        title: 'Observing Setting and Characters',
        visualId: 'pic-setting',
        concept:
          'Scan every picture from background to foreground. First notice WHERE and WHEN the scene takes place (setting and weather). Next zoom in on WHO is in the picture (age, clothes, props they are holding).',
        howToUse: [
          { name: 'Setting Clues', desc: 'Look at the sky, trees, buildings, or furniture: "a rainy afternoon at a covered bus stop".' },
          { name: 'Character Clues', desc: 'Notice uniforms, bags, spectacles, or walking sticks: "an elderly lady carrying two heavy grocery bags".' },
          { name: 'Foreground vs Background', desc: 'Describe the main people in front first, then add background details like an approaching bus.' },
        ],
        examples: [
          { before: 'Setting: ', clue: 'Dark clouds hung low', after: ' as silver raindrops splashed onto the pavement.' },
          { before: 'Character: ', clue: 'A Primary Three boy in a neat school uniform', after: ' stood beside the shelter.' },
          { before: 'Props: ', clue: 'The elderly woman clutched', after: ' two bulging paper bags of vegetables.' },
          { before: 'Background: ', clue: 'Down the glistening road,', after: ' a green public bus rolled steadily towards the stop.' },
        ],
        remember: 'Scan Background (Where/When) → Foreground (Who/Props) so you never miss important visual clues.',
      },
      {
        code: '4.2',
        title: 'Describing Actions and Emotions Clearly',
        visualId: 'pic-emotions',
        concept:
          'Do not just list things like "There is a boy. There is an umbrella." Describe the ACTIONS happening right then and the EMOTIONS shown on characters’ faces and posture.',
        howToUse: [
          { name: 'Exact Action Verbs', desc: 'Use clear actions: sheltered, tilted, crouched, comforted, glanced, hurried.' },
          { name: 'Emotion Clues', desc: 'Wide eyes & open mouth = shocked/worried · Raised eyebrows & smile = relieved/grateful.' },
          { name: 'Link Action to Reason', desc: 'Explain why they feel that way ("...grateful to stay dry out of the downpour").' },
        ],
        examples: [
          { before: 'Action: ', clue: 'Holding a bright yellow umbrella,', after: ' Wei Ming tilted it carefully over the elderly lady.' },
          { before: 'Emotion: ', clue: 'A grateful smile spread across', after: ' the auntie’s tired face.' },
          { before: 'Body language: ', clue: 'The two children crouched gently', after: ' beside the shivering brown puppy.' },
          { before: 'Expression: ', clue: 'Her eyes widened in surprise', after: ' when the first fat raindrops splashed onto the mat.' },
        ],
        remember: 'Combine WHO + EXACT ACTION + EMOTION CLUE to make every picture description vivid and believable.',
      },
    ],
    mistakes: [
      { wrong: 'In the picture I can see a boy. I can see an umbrella. I can see rain.', right: 'In the rain, a thoughtful boy held his bright yellow umbrella over an elderly lady.', why: 'Avoid repeating "I can see..." — blend details into natural action sentences.' },
      { wrong: 'The boy was happy. The lady was happy.', right: 'Wei Ming beamed warmly as the elderly lady thanked him with a relieved smile.', why: 'Use specific emotion words and facial clues instead of repeating "happy".' },
      { wrong: 'Inventing dinosaurs or spaceships that are nowhere in the picture.', right: 'Stick closely to what is in the scene and sensible actions that fit it.', why: 'Picture descriptions must stay faithful to the visual clues provided.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-4a',
        question: 'Which sentence best describes a picture of a rainy bus stop?',
        options: [
          'There is a bus stop and there is a boy and there is rain.',
          'Under the grey sky, a boy in uniform held a yellow umbrella over an elderly lady.',
          'Last year I went to the zoo with my uncle.',
        ],
        answer: 'Under the grey sky, a boy in uniform held a yellow umbrella over an elderly lady.',
        hint: 'Pick the sentence that blends setting, character, prop, and action naturally.',
        explanation: 'It captures weather, character, prop, and action in one smooth sentence without "There is..." repetition.',
      },
      {
        id: 'p3-wc-lc-4b',
        question: 'In a picture, a girl is wiping her eyes and looking at a torn kite on the grass. Which emotion fits best?',
        options: ['thrilled and proud', 'upset and disappointed', 'sleepy and bored'],
        answer: 'upset and disappointed',
        hint: 'Look at the visual clues: wiping her eyes + torn kite.',
        explanation: 'Wiping eyes while looking at a broken toy clearly shows sadness and disappointment.',
      },
    ],
    summary: [
      'Scan pictures for Setting (where/when/weather), Characters, Props, Actions, and Emotions.',
      'Replace repetitive "I can see..." lines with strong action verbs.',
      'Read faces and posture to choose accurate emotion words like relieved, anxious, or grateful.',
    ],
    audioText:
      'Unit Four: Picture Description. Train your eyes to spot setting, character, action, and emotion clues in any illustration and turn them into lively descriptive sentences.',
  },
  {
    id: 'picture-composition',
    number: 5,
    phase: 'Part 2 · Paragraph & Picture Craft',
    title: 'Picture-Based Composition',
    subtitle: 'Singapore P3 4-Picture Sequence & Selected-Picture Format with Word Banks',
    image: './assets/four-frame-picnic-scene.jpg',
    labType: 'picture-composition',
    intro:
      'In Singapore Primary 3 English, you will write compositions from a 4-picture sequence or choose from a set of pictures with helping words. Planning before you write keeps your 100+ word story clear and exciting!',
    definition:
      'Picture-based composition turns visual prompts and a word bank into a well-planned, coherent story with a clear Beginning, Middle, and Ending.',
    objectives: [
      'Plan a Singapore P3 4-picture sequence story smoothly across four linked parts.',
      'Use the selected-picture format flexibly to build one connected storyline.',
      'Weave helping words from a word bank naturally into your composition.',
    ],
    sections: [
      {
        code: '5.1',
        title: '4-Picture Sequence Format (Singapore P3)',
        visualId: 'comp-4pic',
        concept:
          'In the 4-picture sequence format, Pictures 1 to 4 tell a story in order. Do NOT write just one sentence per picture! Expand each picture into rich story actions and link Pictures 1 → 2 → 3 → 4 seamlessly.',
        howToUse: [
          { name: 'Picture 1 (Beginning)', desc: 'Introduce characters, setting, and mood (packing the picnic basket on a sunny morning).' },
          { name: 'Picture 2 (Problem)', desc: 'Show what goes wrong (dark clouds roll in and heavy raindrops spoil the picnic).' },
          { name: 'Picture 3 (Action / Climax)', desc: 'Show how characters respond (hurrying under a wooden pavilion and sharing snacks cheerfully).' },
          { name: 'Picture 4 (Ending)', desc: 'Show the resolution and lesson or feeling (a rainbow appears as they walk home smiling).' },
        ],
        examples: [
          { before: 'Pic 1: ', clue: 'On a breezy Saturday morning,', after: ' Siti and her parents spread a chequered mat on the park lawn.' },
          { before: 'Pic 2: ', clue: 'Suddenly, dark clouds gathered overhead', after: ' and fat raindrops began splashing onto the basket.' },
          { before: 'Pic 3: ', clue: 'Quickly gathering their food,', after: ' the family dashed beneath a nearby wooden pavilion.' },
          { before: 'Pic 4: ', clue: 'When the shower stopped,', after: ' a colourful rainbow arched across the sky as they strolled home happily.' },
        ],
        remember: 'Connect all 4 pictures into one smooth 100+ word story — never label them "Picture 1, Picture 2" in your essay!',
      },
      {
        code: '5.2',
        title: 'Selected-Picture Format and Word Banks',
        visualId: 'comp-wordbank',
        concept:
          'Sometimes you are given a theme (e.g. "A Kind Deed" or "An Unexpected Rain") with pictures and a Word Bank. Pick the picture(s) that inspire your clearest plot, and weave 4–6 helping words naturally into your paragraphs.',
        howToUse: [
          { name: 'Choose a Clear Focus', desc: 'Pick the picture(s) you can describe best with strong verbs and sensory details.' },
          { name: 'Plan with 5W1H', desc: 'Jot down Characters, Setting, Problem, Solution, and Lesson before writing.' },
          { name: 'Use the Word Bank Wisely', desc: 'Check word forms (e.g. "grateful", "drenched", "pavilion", "sheltered") and match your past-tense story.' },
        ],
        examples: [
          { before: 'Word bank: ', clue: 'downpour · shelter · drenched', after: ' → "Caught in the sudden downpour, they sprinted towards the shelter before getting drenched."' },
          { before: 'Word bank: ', clue: 'shivering · collar · relieved', after: ' → "When the owner spotted the puppy’s blue collar, she felt deeply relieved."' },
          { before: 'Word bank: ', clue: 'kind-hearted · grateful', after: ' → "The grateful auntie praised the kind-hearted boy for sharing his umbrella."' },
          { before: 'Planning note: ', clue: '100+ words target', after: ' → ~25 words Beginning + ~55 words Middle + ~25 words Ending.' },
        ],
        remember: 'Plan your story on paper first and weave helping words naturally — never force every word into one cramped sentence.',
      },
    ],
    mistakes: [
      { wrong: 'Writing "In Picture 1, they packed food. In Picture 2, it rained. In Picture 3, they ran."', right: 'Write a continuous story without mentioning "Picture 1" or "Picture 2".', why: 'Readers want to feel immersed in a real story, not a list of captions.' },
      { wrong: 'Ignoring the helping word bank completely or copying words without changing tense.', right: 'Adapt helping words cleanly into past-tense story sentences.', why: 'Word banks give you strong vocabulary and boost language marks.' },
      { wrong: 'Writing only 45 words across all four pictures.', right: 'Expand actions, feelings, and dialogue so your story flows past 100 words.', why: 'Primary 3 compositions in Singapore expect ~100 words or more of coherent storytelling.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-5a',
        question: 'In a Singapore P3 4-picture composition, which sentence is the BEST way to move from Picture 1 to Picture 2?',
        options: [
          'In Picture 2, dark clouds appeared.',
          'Just as the family began unpacking their sandwiches, dark clouds rumbled overhead.',
          'Picture 2 shows rain.',
        ],
        answer: 'Just as the family began unpacking their sandwiches, dark clouds rumbled overhead.',
        hint: 'Connect the scenes smoothly using a time transition instead of saying "Picture 2".',
        explanation: '"Just as..." links the picnic setup directly to the sudden rain like a real storybook.',
      },
      {
        id: 'p3-wc-lc-5b',
        question: 'Word bank: "shivering", "pavilion", "grateful". Which sentence weaves ALL three words naturally?',
        options: [
          'Shivering pavilion grateful boy.',
          'Shivering in the chilly wind, the puppy rested inside the pavilion beside the grateful owner.',
          'The boy was shivering grateful and pavilion.',
        ],
        answer: 'Shivering in the chilly wind, the puppy rested inside the pavilion beside the grateful owner.',
        hint: 'Check that each word fits its grammatical role (participle/adjective, noun, adjective).',
        explanation: 'Every word from the word bank fits smoothly and makes clear sense in context.',
      },
    ],
    summary: [
      'Plan across all 4 pictures (Beginning → Problem → Action/Climax → Ending) without writing "Picture 1".',
      'Use selected-picture prompts and word banks by adapting helping words naturally into your story.',
      'Aim for a coherent ~100+ word composition with rich details and feelings.',
    ],
    audioText:
      'Unit Five: Picture-Based Composition. Plan Singapore Primary Three four-picture and selected-picture compositions with word banks to write vivid, connected stories of over one hundred words.',
  },
  {
    id: 'story-sequencing',
    number: 6,
    phase: 'Part 3 · Storytelling Flow',
    title: 'Story Sequencing',
    subtitle: 'Logical Event Order Using First, Next, Then, After that & Finally',
    image: './assets/rainy-bus-stop-scene.jpg',
    labType: 'story-sequencing',
    intro:
      'Even great ideas feel confusing if events happen out of order! Story sequencing organises actions logically from start to finish using clear sequence connectors.',
    definition:
      'Story sequencing arranges events in true cause-and-effect time order and links them with transition words like First, Next, Then, After that, and Finally.',
    objectives: [
      'Arrange scrambled story events into logical chronological order.',
      'Use sequence connectors (First, Next, Then, After that, Finally) accurately without over-repeating "Then".',
      'Show cause and effect between one event and the next.',
    ],
    sections: [
      {
        code: '6.1',
        title: 'Logical Order of Events',
        visualId: 'seq-order',
        concept:
          'Every action happens for a reason and in a natural order: you cannot dry yourself before getting wet, and you cannot return a lost puppy before finding it! Check cause and effect before writing.',
        howToUse: [
          { name: 'Step 1: Setup / Cause', desc: 'What starts the situation? (Amir spots a tiny brown puppy whining by a bench.)' },
          { name: 'Step 2: Action Steps', desc: 'What do the characters do next? (They check the collar tag and call the phone number.)' },
          { name: 'Step 3: Outcome / Result', desc: 'What happens because of that action? (The relieved owner arrives and thanks them.)' },
        ],
        examples: [
          { before: 'Cause → Effect: ', clue: 'Dark clouds covered the sky,', after: ' so the children hurried indoors.' },
          { before: 'Order check: ', clue: 'Before stepping into the puddle,', after: ' Wei Ming opened his bright yellow umbrella.' },
          { before: 'Logical step: ', clue: 'Once they read the phone number on the tag,', after: ' Dad dialled the owner immediately.' },
          { before: 'Natural end: ', clue: 'After thanking the children warmly,', after: ' Mrs Lim carried her puppy home safely.' },
        ],
        remember: 'Always ask: "What MUST happen before this step?" to keep your plot crystal clear.',
      },
      {
        code: '6.2',
        title: 'Sequence Connectors (First to Finally)',
        visualId: 'seq-connectors',
        concept:
          'Sequence connectors act like signposts showing how time moves forward. Instead of repeating "Then... Then... Then...", vary your connectors with First, Next, After that, Soon, Meanwhile, and Finally.',
        howToUse: [
          { name: 'First / At first', desc: 'Opens the first step in a series of events.' },
          { name: 'Next / Then / After that', desc: 'Moves smoothly through the middle steps (put a comma after them!).' },
          { name: 'Meanwhile / Soon', desc: 'Shows something happening at the same time or shortly afterwards.' },
          { name: 'Finally / In the end', desc: 'Signals the final step or resolution.' },
        ],
        examples: [
          { before: '', clue: 'First,', after: ' Mei Ling washed the ripe mangoes carefully.' },
          { before: '', clue: 'Next,', after: ' she sliced the sweet fruit into small cubes.' },
          { before: '', clue: 'After that,', after: ' she chilled the bowl in the refrigerator for twenty minutes.' },
          { before: '', clue: 'Finally,', after: ' the whole family enjoyed the refreshing dessert together.' },
        ],
        remember: 'Place a comma after opening connectors like First, Next, After that, and Finally — and avoid repeating "Then" every line!',
      },
    ],
    mistakes: [
      { wrong: 'Then we packed our bags. Then we boarded the bus. Then we arrived at the zoo. Then we saw lions.', right: 'First, we packed our bags and boarded the bus. Upon arriving at the zoo, we headed straight for the lion enclosure.', why: 'Repeating "Then" in every sentence makes writing monotonous.' },
      { wrong: 'Finally, we packed the sandwiches. First, we ate them happily at the park.', right: 'First, we packed the sandwiches. Later, we ate them happily at the park.', why: '"First" must introduce an early event and "Finally" the last event.' },
      { wrong: 'Next we went to the counter and paid.', right: 'Next, we went to the counter and paid.', why: 'Opening sequence connectors need a comma right after them.' },
    ],
    quickChecks: [
      {
        id: 'p3-wc-lc-6a',
        question: 'Put these steps in logical order: (1) They called the number on the collar. (2) They spotted a lost puppy. (3) The owner thanked them.',
        options: ['1 → 2 → 3', '2 → 1 → 3', '3 → 2 → 1'],
        answer: '2 → 1 → 3',
        hint: 'You must find the puppy before calling the number on its collar.',
        explanation: 'Spot the puppy (2) → call the collar number (1) → owner arrives and thanks them (3).',
      },
      {
        id: 'p3-wc-lc-6b',
        question: 'Choose the best connector to complete the final step: "___, the rainbow appeared as they walked home smiling."',
        options: ['First,', 'Finally,', 'Before that,'],
        answer: 'Finally,',
        hint: 'Walking home under a rainbow happens at the very end.',
        explanation: '"Finally," signals the last event in a sequence, followed by a comma.',
      },
    ],
    summary: [
      'Order events logically by cause and effect from beginning to end.',
      'Vary sequence connectors: First, Next, Then, After that, Soon, Finally.',
      'Always place a comma after opening connectors like "First," and "After that,".',
    ],
    audioText:
      'Unit Six: Story Sequencing. Arrange events in logical order and link them smoothly with varied connectors from First and Next to After that and Finally.',
  },
];
