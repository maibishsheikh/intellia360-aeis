// 24 bespoke Primary 3 Writing & Composition SVG visual diagrams (2 per unit × 12 units)
export function SubtopicVisual({ id }) {
  const card = (x, w, title, sub, ex, bg, stroke) => (
    <g key={title} transform={`translate(${x},12)`}>
      <rect width={w} height="92" rx="14" fill={bg} stroke={stroke} strokeWidth="2.4" />
      <text x={w / 2} y="32" textAnchor="middle" fill={stroke} fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">{title}</text>
      <text x={w / 2} y="54" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="11.5" fontWeight="700">{sub}</text>
      <text x={w / 2} y="76" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11">{ex}</text>
    </g>
  );

  switch (id) {
    /* 1. SENTENCE CONSTRUCTION */
    case 'sc-svo':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Subject + Verb + Object blocks" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'SUBJECT (Who)', 'Doer of action', 'Mei Ling · The boy', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'VERB (Action)', 'What happens', 'packed · tilted', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'OBJECT (What)', 'Receives action', 'her bag · umbrella', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'sc-fragments':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Broken fragments versus complete sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Fragment (Broken ✗)', 'Missing Subject / Verb / Main Clause', 'Because it rained. / Under the tree.', '#FEF2F2', '#DC2626')}
          {card(312, 276, 'Complete Sentence ✓', 'Full thought + Capital + Full stop', 'We ran inside because it rained.', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 2. EXPANDING SIMPLE SENTENCES */
    case 'exp-adj-adv':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Expanding nouns with adjectives and verbs with adverbs" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Base Line', 'Subject + Verb', 'A puppy barked.', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, '+ Adjectives', 'Describe the noun', 'shivering brown puppy', '#F5F3FF', '#6D28D9')}
          {card(410, 180, '+ Adverb', 'How it happened', 'barked pitifully', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'exp-5w':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="5W sentence expansion: Who, What, Where, When, Why" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'WHEN', 'Time clue', 'Yesterday evening,', '#FFFBEB', '#B45309')}
          {card(156, 138, 'WHO + WHAT', 'Doer & action', 'Ethan knelt gently', '#EFF6FF', '#1D4ED8')}
          {card(304, 138, 'WHERE', 'Exact spot', 'beside the bench', '#F0FDFA', '#0F766E')}
          {card(452, 140, 'WHY', 'Reason / purpose', 'to check its collar.', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 3. WRITING MEANINGFUL PARAGRAPHS */
    case 'para-structure':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Paragraph Burger: Topic sentence, Supporting details, Closing sentence" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, '1. Topic Sentence', 'Top Bun · Main idea', 'Our garden is lively.', '#FFFBEB', '#B45309')}
          {card(210, 180, '2. Details (2–3)', 'Fillings · Facts & senses', 'Butterflies & green herbs', '#E8F8EE', '#15803D')}
          {card(410, 180, '3. Closing Line', 'Bottom Bun · Wrap-up', 'We felt proud caring for it.', '#F5F3FF', '#6D28D9')}
        </svg>
      );
    case 'para-unity':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Paragraph unity and TiPToP paragraph breaks" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Stay on Topic ✓', 'Every sentence fits the Topic Sentence', 'Cut off-topic distractions!', '#E8F8EE', '#15803D')}
          {card(312, 276, 'New Paragraph (TiPToP)', 'Start fresh when these change:', 'Time · Place · Topic/Event · Person', '#EFF6FF', '#1D4ED8')}
        </svg>
      );

    /* 4. PICTURE DESCRIPTION */
    case 'pic-setting':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Observing setting, characters, and props" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Setting', 'Where · When · Weather', 'Rainy bus-stop shelter', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Characters', 'Who & clothes', 'Boy in uniform & auntie', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Props & Back', 'Objects & clues', 'Umbrella · bags · bus', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'pic-emotions':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Describing actions and facial emotions" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Exact Action Verbs', 'Drop dull “I can see…”', 'tilted · crouched · comforted', '#EEF2FF', '#4F46E5')}
          {card(312, 276, 'Face & Body Emotions', 'Read eyes, smiles & posture', 'relieved · grateful · startled', '#FFFBEB', '#B45309')}
        </svg>
      );

    /* 5. PICTURE-BASED COMPOSITION */
    case 'comp-4pic':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="4-picture Singapore P3 composition flow" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'Pic 1 · Intro', 'Calm start (~25w)', 'Packing picnic food', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, 'Pic 2 · Problem', 'Trouble hits (~25w)', 'Sudden storm rain', '#FFFBEB', '#B45309')}
          {card(304, 138, 'Pic 3 · Action', 'Solve it (~35w)', 'Dashing to pavilion', '#F5F3FF', '#6D28D9')}
          {card(452, 140, 'Pic 4 · Ending', 'Resolution (~25w)', 'Rainbow & smiles', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'comp-wordbank':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Selected-picture format and word bank strategy" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Selected-Picture Plan', 'Pick picture(s) + 5W1H + BME', 'Stay anchored to the theme!', '#F0FDFA', '#0F766E')}
          {card(312, 276, 'Word Bank Craft', 'Weave words in past tense', 'downpour · pavilion · grateful', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 6. STORY SEQUENCING */
    case 'seq-order':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Cause, middle action, and logical result" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, '1. Cause / Problem', 'What starts it', 'Spotted lost puppy', '#FFFBEB', '#B45309')}
          {card(210, 180, '2. Middle Step', 'Never skip “How”!', 'Checked tag & called', '#EFF6FF', '#1D4ED8')}
          {card(410, 180, '3. Outcome', 'Logical result', 'Owner thanked them', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'seq-connectors':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Sequence connectors from First to Finally" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'First,', 'Opens step 1', 'Comma after!', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, 'Next, / Then', 'Moves forward', 'Vary “Then”!', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'After that,', 'Next stage', 'Or Meanwhile,', '#F5F3FF', '#6D28D9')}
          {card(452, 140, 'Finally,', 'Last step', 'In the end,', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 7. CREATIVE STORY WRITING */
    case 'cre-plot':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="What if plot spark and 2-3 characters" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, '“What If…?” Spark', 'Twist an ordinary setting', 'Old map inside library book', '#F5F3FF', '#6D28D9')}
          {card(312, 276, '2–3 Clear Characters', 'Show traits through action', 'Honest · brave · resourceful', '#EFF6FF', '#1D4ED8')}
        </svg>
      );
    case 'cre-endings':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Lesson learnt, warm relief, and circle-back endings" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Lesson Learnt', 'Wisdom gained', 'Kindness helps everyone.', '#E8F8EE', '#15803D')}
          {card(210, 180, 'Warm Relief', 'Earned happy feeling', 'Glowing with pride', '#FFFBEB', '#B45309')}
          {card(410, 180, 'Circle-Back', 'Links back to start', 'Echoes opening wish', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 8. DESCRIPTIVE WRITING */
    case 'desc-senses':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Five senses and strong verbs" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Sight & Sound', 'Colours & noises', 'crimson lanterns · sizzling', '#FDF2F8', '#BE185D')}
          {card(210, 180, 'Smell, Taste, Touch', 'Rich details', 'fragrant · sweet · icy', '#FFFBEB', '#B45309')}
          {card(410, 180, 'Strong Verbs', 'Drop weak + “very”', 'sprinted · devoured · peered', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'desc-show':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Telling versus Showing emotions" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'TELLING (Flat ✗)', 'Simply names emotion', 'Amir was scared / happy.', '#FEF2F2', '#DC2626')}
          {card(312, 276, 'SHOWING (Vivid ✓)', 'Body, face & sound clues', 'Knees trembled · eyes sparkled', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 9. NARRATIVE WRITING */
    case 'nar-tense':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Consistent past tense in narration with dialogue exception" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Narration = PAST ✓', 'Every story verb locked in past', 'walked · saw · caught · gave', '#EFF6FF', '#1D4ED8')}
          {card(312, 276, 'Inside Quotes = Present OK', 'Spoken words in the moment', '“It is shivering!” whispered Mei.', '#F5F3FF', '#6D28D9')}
        </svg>
      );
    case 'nar-flow':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="100+ word narrative pacing blueprint" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Beginning (~25w)', 'Who, Where, When', 'Calm start / Hook', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Middle (~60w)', 'Problem + Actions', 'Feelings & dialogue', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Ending (~25w)', 'Resolution', 'Total: 110+ words!', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 10. BEGINNING, MIDDLE & ENDING */
    case 'bme-hook':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Three winning opening hooks: Sound, Dialogue, Action" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Sound Hook', 'Ear-catching noise', 'BOOM! / Pitter-patter!', '#FFFBEB', '#B45309')}
          {card(210, 180, 'Dialogue Hook', 'Urgent opening line', '“Quick, grab the basket!”', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Action Hook', 'Launch into motion', 'Gripping his umbrella, he ran.', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'bme-climax':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Story Mountain stages: Beginning, Problem, Climax, Resolution" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, '1. Beginning', 'Hook & Intro', 'Base of mountain', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, '2. Problem', 'Trouble rises', 'Climbing up', '#FFFBEB', '#B45309')}
          {card(304, 138, '3. Climax', 'Tense peak!', 'Brave rescue / fix', '#FDF2F8', '#BE185D')}
          {card(452, 140, '4. Resolution', 'Safe ending', 'Outcome & lesson', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 11. DIALOGUE WRITING */
    case 'dia-marks':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Dialogue punctuation rules: speech marks, commas, new lines" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Comma Before', 'Tag first pattern', 'Mum asked, “Ready?”', '#EFF6FF', '#1D4ED8')}
          {card(210, 180, 'Marks INSIDE', 'Keep , ? ! inside “ ”', '“Let’s go!” cheered Ben.', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'New Speaker', 'Always new line!', '1 speaker per line', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'dia-verbs':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Vivid reporting verbs replacing said" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Quiet / Soft', 'Careful or secret', 'whispered · murmured', '#F0FDFA', '#0F766E')}
          {card(210, 180, 'Excited / Shocked', 'High energy', 'exclaimed · gasped', '#FFFBEB', '#B45309')}
          {card(410, 180, 'Urgent / Asking', 'Pleas & warnings', 'pleaded · warned', '#F5F3FF', '#6D28D9')}
        </svg>
      );

    /* 12. EDITING AND PROOFREADING */
    case 'edit-cups':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="CUPS proofreading checklist" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'C · Capitals', 'Starts · I · Names', 'On Saturday, I…', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, 'U · Flow & Tense', 'Past tense locked', 'ran (not run)', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'P · Punctuation', 'Marks & apostrophes', 'it’s · “Hello!”', '#F5F3FF', '#6D28D9')}
          {card(452, 140, 'S · British Spell', 'UK/MOE spellings', 'favourite · colour', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'edit-flow':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Tense audit and 100+ word composition check" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Finger-Point Read', 'Catch missing words & tense slips', 'smiled and gave (not gives)', '#FFFBEB', '#B45309')}
          {card(312, 276, 'P3 Capstone Check', 'BME + Dialogue + 100+ Words', 'Neat, vivid & proofread ✓', '#E8F8EE', '#15803D')}
        </svg>
      );

    default:
      return null;
  }
}
