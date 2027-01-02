/**
 * Unique Story-Connected Interactive Participation Tasks (Phase 2, Right Column)
 * for ALL 12 Primary 3 English Module E lessons.
 *
 * Every lesson gets a bespoke interactive activity directly connected to its own story
 * (no generic repeated task!), with clear instructions, Reset support, and instant feedback.
 */
export const STORY_INTERACTIONS = {
  'lesson-01': {
    title: 'Pack Mrs Tan’s Surprise Box!',
    instruction: 'Help Leo finish packing! Drag the gift items that belong inside the blue birthday box.',
    type: 'drag-drop',
    items: [
      { id: 'mug', label: 'Lavender Mug', emoji: '☕' },
      { id: 'bookmark', label: 'Owl Bookmark', emoji: '🦉' },
      { id: 'ball', label: 'Sports Cone', emoji: '🚧' },
    ],
    zones: [
      { id: 'slot1', label: 'Gift Item 1' },
      { id: 'slot2', label: 'Gift Item 2' },
    ],
    correctMapping: { slot1: 'mug', slot2: 'bookmark' },
    allowAnyOrderIds: ['mug', 'bookmark'],
    feedback: 'Hooray! Mrs Tan received a lavender mug and a cute owl bookmark!',
  },
  'lesson-02': {
    title: 'Complete Aisha’s Zoo Note!',
    instruction: 'Drag each key zoo detail from Mr Lim’s announcement into the matching clue box.',
    type: 'drag-drop',
    items: [
      { id: 't10', label: '10:00 AM', emoji: '🕙' },
      { id: 'n12', label: '12 Penguins', emoji: '🐧' },
      { id: 'pav', label: 'Red Pavilion', emoji: '🏛️' },
    ],
    zones: [
      { id: 'time', label: 'Penguin Time' },
      { id: 'count', label: 'How Many Penguins?' },
      { id: 'lunch', label: 'Lunch Place (12:30)' },
    ],
    correctMapping: { time: 't10', count: 'n12', lunch: 'pav' },
    feedback: 'Super Detail Detective! You recorded the time, count, and lunch pavilion!',
  },
  'lesson-03': {
    title: 'Put Kai’s Paper Boat Steps in Order!',
    instruction: 'Arrange the exact classroom folding directions in order so the boat floats properly.',
    type: 'arrange-order',
    items: [
      { id: 'b1', label: 'Fold the blue paper in half neatly', emoji: '📄' },
      { id: 'b2', label: 'Fold the top corners inward carefully', emoji: '📐' },
      { id: 'b3', label: 'Place the boat on the water tray with a flag', emoji: '⛵' },
    ],
    expectedOrder: ['b1', 'b2', 'b3'],
    feedback: 'Smooth sailing! Following every step in order made Kai’s boat float!',
  },
  'lesson-04': {
    title: 'Link Cause to Story Event!',
    instruction: 'Match each part of “The Rainy-Day Kite Rescue” to what happened because of it.',
    type: 'match-pairs',
    leftItems: [
      { id: 'gust', label: 'Strong gust of wind', emoji: '💨' },
      { id: 'broom', label: 'Uncle Sam’s broom', emoji: '🧹' },
      { id: 'rain', label: 'Light raindrops fell', emoji: '🌧️' },
    ],
    rightItems: [
      { id: 'r-home', label: 'Nora & Ravi went home for Milo' },
      { id: 'r-tree', label: 'Kite got stuck in the mango tree' },
      { id: 'r-safe', label: 'Kite came down safely untorn' },
    ],
    correctPairs: { gust: 'r-tree', broom: 'r-safe', rain: 'r-home' },
    feedback: 'Awesome cause-and-effect thinking! Every story link fits cleanly.',
  },
  'lesson-05': {
    title: 'Fill the Radio Quiz Fact Sheet!',
    instruction: 'Drag the right answer into the blank radio card from the rooftop garden passage.',
    type: 'drag-drop',
    items: [
      { id: 'sat', label: 'Saturday Morning', emoji: '📅' },
      { id: 'barrels', label: 'Green Rain Barrels', emoji: '🛢️' },
      { id: 'monday', label: 'Midnight Monday', emoji: '🌙' },
    ],
    zones: [
      { id: 'when', label: 'WHEN do they water?' },
      { id: 'how', label: 'HOW do they save water?' },
    ],
    correctMapping: { when: 'sat', how: 'barrels' },
    feedback: 'Ding ding ding! You solved both WHEN and HOW just like Tara and Owen!',
  },
  'lesson-06': {
    title: 'Sort Zara’s Clear Sound Words!',
    instruction: 'Match each tricky sound from Zara’s reading stage to the word she practised aloud.',
    type: 'match-pairs',
    leftItems: [
      { id: 'sh', label: 'Soft /sh/', emoji: '🐚' },
      { id: 'th', label: 'Clear /th/', emoji: '3️⃣' },
      { id: 'end', label: 'Crisp ending /t/', emoji: '✨' },
    ],
    rightItems: [
      { id: 'w-bright', label: 'Bright' },
      { id: 'w-shell', label: 'Shells' },
      { id: 'w-three', label: 'Three' },
    ],
    correctPairs: { sh: 'w-shell', th: 'w-three', end: 'w-bright' },
    feedback: 'Pronunciation Champion! Zara sounded crystal clear on stage!',
  },
  'lesson-07': {
    title: 'Match Noah’s Voice Mood!',
    instruction: 'Which feeling fits each punctuation sign on Chloe’s puppet stage?',
    type: 'match-pairs',
    leftItems: [
      { id: 'dot', label: 'Full Stop ( . )', emoji: '🔴' },
      { id: 'comma', label: 'Comma ( , )', emoji: '🟡' },
      { id: 'bang', label: 'Exclamation ( ! )', emoji: '❗' },
    ],
    rightItems: [
      { id: 'r-exc', label: 'Add excited energy!' },
      { id: 'r-stop', label: 'Stop and rest gently' },
      { id: 'r-breath', label: 'Take a tiny breath' },
    ],
    correctPairs: { dot: 'r-stop', comma: 'r-breath', bang: 'r-exc' },
    feedback: 'Bravo! Punctuation road signs brought the frog puppet to life!',
  },
  'lesson-08': {
    title: 'Spot the Clues in Lina’s Album!',
    instruction: 'Pick the sentence that accurately describes a detail Jay noticed in Scene 2.',
    type: 'choice',
    options: [
      { id: 'a', label: 'The puppy wears a blue bandana and runs after a bubble!' },
      { id: 'b', label: 'A giant purple spaceship landed in the duck pond!' },
      { id: 'c', label: 'Everyone is wearing winter ski coats in the snow!' },
    ],
    correctId: 'a',
    feedback: 'Eagle eyes! You spotted the exact blue bandana and bubble action clue!',
  },
  'lesson-09': {
    title: 'Match Clues to Madam Devi!',
    instruction: 'Drag ONLY the clues from Madam Devi’s postcard onto Toby’s Detective Board.',
    type: 'drag-drop',
    items: [
      { id: 'hat', label: 'Straw Sun Hat', emoji: '👒' },
      { id: 'orchids', label: 'Purple Orchids', emoji: '🌺' },
      { id: 'helmet', label: 'Red Helmet', emoji: '⛑️' },
    ],
    zones: [
      { id: 'wear', label: 'What she wears' },
      { id: 'grow', label: 'What she grows' },
    ],
    correctMapping: { wear: 'hat', grow: 'orchids' },
    feedback: 'Spot on! Those rich describing clues led Toby right to Madam Devi!',
  },
  'lesson-10': {
    title: 'Build a Respectful Voting Note!',
    instruction: 'Arrange the tiles to show how Sophie shared her opinion politely in Scene 2.',
    type: 'arrange-order',
    items: [
      { id: 's1', label: 'I prefer the Butterfly Sanctuary', emoji: '🦋' },
      { id: 's2', label: 'because I want to watch', emoji: '🔗' },
      { id: 's3', label: 'caterpillars turn into butterflies.', emoji: '✨' },
    ],
    expectedOrder: ['s1', 's2', 's3'],
    feedback: 'Respectful Opinion Leader! Opinion + “because” + reason = clear teamwork!',
  },
  'lesson-11': {
    title: 'Upgrade Daniel’s One-Word Reply!',
    instruction: 'Meera asked: “What vegetable are you planting?” Pick the BEST complete sentence reply.',
    type: 'choice',
    options: [
      { id: 'full', label: '“I am planting sweet orange carrots in this sunny bed.”' },
      { id: 'one', label: '“Carrots.”' },
      { id: 'two', label: '“Orange.”' },
    ],
    correctId: 'full',
    feedback: 'Front-page worthy! Borrowing words from the question made Daniel’s answer shine!',
  },
  'lesson-12': {
    title: 'Order Lucas’s Polite Canteen Chat!',
    instruction: 'Put the three polite lines from Scene 2 in the exact right order.',
    type: 'arrange-order',
    items: [
      { id: 'c1', label: '“Excuse me, may I please have chicken noodles?”', emoji: '🙏' },
      { id: 'c2', label: '“Of course! Enjoy your noodles!”', emoji: '🍜' },
      { id: 'c3', label: '“Thank you very much, Aunty Mei!”', emoji: '😊' },
    ],
    expectedOrder: ['c1', 'c2', 'c3'],
    feedback: 'Conversation Hero! Polite words make every everyday chat warm and easy!',
  },
};
