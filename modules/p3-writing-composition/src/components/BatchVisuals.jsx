// Bespoke Labelled 2D SVG Educational Illustrations for Module D (Writing & Composition, Units 1–12)
export function BatchVisual({ id }) {
  switch (id) {
    /* ===== UNIT 1: SENTENCE CONSTRUCTION ===== */
    case 'wd-svo-train':
      return (
        <svg viewBox="0 0 600 128" role="img" aria-label="Subject Verb Object sentence train" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="166" height="100" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
          <text x="95" y="48" textAnchor="middle" fontSize="28">👧</text>
          <text x="95" y="76" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">SUBJECT (Who)</text>
          <text x="95" y="98" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">Mei Ling</text>
          <line x1="184" y1="64" x2="210" y2="64" stroke="#6D28D9" strokeWidth="3.5" />
          <polygon points="210,57 222,64 210,71" fill="#6D28D9" />
          <rect x="226" y="14" width="148" height="100" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.5" />
          <text x="300" y="48" textAnchor="middle" fontSize="28">✋</text>
          <text x="300" y="76" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">VERB (Action)</text>
          <text x="300" y="98" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">packed</text>
          <line x1="380" y1="64" x2="406" y2="64" stroke="#15803D" strokeWidth="3.5" />
          <polygon points="406,57 418,64 406,71" fill="#15803D" />
          <rect x="422" y="14" width="166" height="100" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.5" />
          <text x="505" y="48" textAnchor="middle" fontSize="28">🎒</text>
          <text x="505" y="76" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">OBJECT (What)</text>
          <text x="505" y="98" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">her purple bag.</text>
        </svg>
      );

    case 'wd-fragment-fix':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="Broken fragment repaired into a complete sentence" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="12" width="268" height="100" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.4" />
          <text x="146" y="38" textAnchor="middle" fill="#DC2626" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">✗ FRAGMENT (Incomplete)</text>
          <text x="146" y="66" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">“Because it rained heavily.”</text>
          <text x="146" y="90" textAnchor="middle" fill="#7F1D1D" fontFamily="Andika,sans-serif" fontSize="11.5">Leaves the reader waiting!</text>
          <line x1="284" y1="62" x2="310" y2="62" stroke="#15803D" strokeWidth="3.5" />
          <polygon points="310,55 322,62 310,69" fill="#15803D" />
          <rect x="326" y="12" width="262" height="100" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.4" />
          <text x="457" y="38" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">✓ COMPLETE SENTENCE</text>
          <text x="457" y="66" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">“We stayed inside because it</text>
          <text x="457" y="86" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">rained heavily.”</text>
        </svg>
      );

    /* ===== UNIT 2: EXPANDING SIMPLE SENTENCES ===== */
    case 'wd-expand-ladder':
      return (
        <svg viewBox="0 0 600 132" role="img" aria-label="Sentence expansion ladder from plain to vivid" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { y: 8, lbl: 'BASE', txt: 'A puppy barked.', bg: '#EFF6FF', bd: '#1D4ED8' },
            { y: 48, lbl: '+ ADJECTIVES', txt: 'A shivering brown puppy barked.', bg: '#F5F3FF', bd: '#6D28D9' },
            { y: 88, lbl: '+ ADVERB', txt: 'A shivering brown puppy barked pitifully.', bg: '#E8F8EE', bd: '#15803D' },
          ].map((r) => (
            <g key={r.lbl}>
              <rect x="10" y={r.y} width="580" height="34" rx="10" fill={r.bg} stroke={r.bd} strokeWidth="2" />
              <text x="24" y={r.y + 22} fill={r.bd} fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">{r.lbl}</text>
              <text x="148" y={r.y + 22} fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">{r.txt}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-5w1h-wheel':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="5W expansion cards: Who, What, Where, When, Why" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, w: 112, t: 'WHEN', ex: 'At dusk,', bg: '#FFFBEB', bd: '#B45309' },
            { x: 125, w: 112, t: 'WHO', ex: 'Ethan', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 244, w: 112, t: 'WHAT', ex: 'checked tags', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 363, w: 112, t: 'WHERE', ex: 'at the park', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 482, w: 112, t: 'WHY', ex: 'to help pup.', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},12)`}>
              <rect width={c.w} height="98" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.3" />
              <text x={c.w / 2} y="42" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">{c.t}</text>
              <text x={c.w / 2} y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    /* ===== UNIT 3: MEANINGFUL PARAGRAPHS ===== */
    case 'wd-para-burger':
      return (
        <svg viewBox="0 0 600 134" role="img" aria-label="Paragraph Burger showing Topic Sentence, Details, and Closing Sentence" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="70" y="8" width="460" height="34" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.4" />
          <text x="300" y="30" textAnchor="middle" fill="#92400E" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">🍔 TOP BUN · TOPIC SENTENCE (One main idea)</text>
          <rect x="52" y="48" width="496" height="38" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.4" />
          <text x="300" y="72" textAnchor="middle" fill="#14532D" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">🥬 FILLINGS · 2–3 SUPPORTING DETAILS (Actions &amp; senses)</text>
          <rect x="70" y="92" width="460" height="34" rx="14" fill="#FDE68A" stroke="#B45309" strokeWidth="2.4" />
          <text x="300" y="114" textAnchor="middle" fill="#78350F" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">🍞 BOTTOM BUN · CLOSING SENTENCE (Feeling / outcome)</text>
        </svg>
      );

    case 'wd-para-detective':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="Keeping sentences on topic and cutting off-topic sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="10" y="10" width="580" height="32" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="300" y="31" textAnchor="middle" fill="#1E3A8A" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">Topic: Baking chocolate cupcakes with Grandma</text>
          <rect x="10" y="48" width="580" height="30" rx="10" fill="#E8F8EE" stroke="#15803D" strokeWidth="2" />
          <text x="300" y="68" textAnchor="middle" fill="#14532D" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">✓ We sifted cocoa powder and cracked fresh eggs into a bowl.</text>
          <rect x="10" y="84" width="580" height="30" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
          <text x="300" y="104" textAnchor="middle" fill="#991B1B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">✗ My bicycle tyre went flat last Tuesday.  (OFF-TOPIC — Cut!)</text>
        </svg>
      );

    /* ===== UNIT 4: PICTURE DESCRIPTION ===== */
    case 'wd-pic-4quad':
      return (
        <svg viewBox="0 0 600 128" role="img" aria-label="4-quadrant picture description checklist" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, icon: '🌧️', t: 'SETTING', sub: 'Where & weather', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 155, icon: '🧒👵', t: 'CHARACTERS', sub: 'Who & props', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 304, icon: '☂️', t: 'ACTIONS', sub: 'Exact verbs', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 453, icon: '😊', t: 'EMOTIONS', sub: 'Faces & posture', bg: '#FFFBEB', bd: '#B45309' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},10)`}>
              <rect width="140" height="106" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.3" />
              <text x="70" y="42" textAnchor="middle" fontSize="28">{c.icon}</text>
              <text x="70" y="70" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">{c.t}</text>
              <text x="70" y="90" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">{c.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-action-emotion':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Pairing action verbs with facial emotion clues" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="268" height="92" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
          <text x="146" y="42" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">ACTION VERB</text>
          <text x="146" y="68" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="14" fontWeight="700">tilted his yellow umbrella</text>
          <text x="146" y="90" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">crouched · shielded · guided</text>
          <text x="300" y="66" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="24" fontWeight="800">+</text>
          <rect x="320" y="14" width="268" height="92" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.4" />
          <text x="454" y="42" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">EMOTION CLUE</text>
          <text x="454" y="68" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="14" fontWeight="700">a warm, relieved smile</text>
          <text x="454" y="90" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">grateful · anxious · startled</text>
        </svg>
      );

    /* ===== UNIT 5: PICTURE-BASED COMPOSITION ===== */
    case 'wd-4pic-grid':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="4-picture Singapore P3 flow from Beginning to Ending" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, n: 'Pic 1', t: 'Beginning', ex: 'Packing basket', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 155, n: 'Pic 2', t: 'Problem', ex: 'Sudden rain', bg: '#FFFBEB', bd: '#B45309' },
            { x: 304, n: 'Pic 3', t: 'Action', ex: 'Pavilion shelter', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 453, n: 'Pic 4', t: 'Ending', ex: 'Rainbow home', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.n} transform={`translate(${c.x},10)`}>
              <rect width="140" height="102" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.3" />
              <text x="70" y="34" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">{c.n}</text>
              <text x="70" y="60" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">{c.t}</text>
              <text x="70" y="84" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-selected-pic':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="Selected-Picture plan with Theme and Word Bank" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="174" height="96" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="2.4" />
          <text x="99" y="44" textAnchor="middle" fill="#0F766E" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">1. PICK PICTURE(S)</text>
          <text x="99" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Match the theme!</text>
          <rect x="213" y="14" width="174" height="96" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
          <text x="300" y="44" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">2. PLAN 5W1H + BME</text>
          <text x="300" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Beginning · Mid · End</text>
          <rect x="414" y="14" width="174" height="96" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.4" />
          <text x="501" y="44" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">3. WORD BANK</text>
          <text x="501" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Weave naturally ✓</text>
        </svg>
      );

    /* ===== UNIT 6: STORY SEQUENCING ===== */
    case 'wd-seq-train':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Cause leads to middle step then outcome" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="16" width="168" height="84" rx="14" fill="#FFFBEB" stroke="#B45309" strokeWidth="2.4" />
          <text x="96" y="48" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">1. CAUSE</text>
          <text x="96" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Kite tangled in tree</text>
          <text x="198" y="64" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">→</text>
          <rect x="216" y="16" width="168" height="84" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="300" y="48" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">2. MIDDLE STEP</text>
          <text x="300" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Fetched pole &amp; freed</text>
          <text x="402" y="64" textAnchor="middle" fill="#64748B" fontSize="22" fontWeight="800">→</text>
          <rect x="420" y="16" width="168" height="84" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.4" />
          <text x="504" y="48" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">3. OUTCOME</text>
          <text x="504" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Floated safely down</text>
        </svg>
      );

    case 'wd-connectors-5':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Five sequence connectors: First, Next, Then, After that, Finally" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, w: 112, t: 'First,', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 125, w: 112, t: 'Next,', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 244, w: 112, t: 'Then', bg: '#FFFBEB', bd: '#B45309' },
            { x: 363, w: 112, t: 'After that,', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 482, w: 112, t: 'Finally,', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},20)`}>
              <rect width={c.w} height="76" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x={c.w / 2} y="46" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">{c.t}</text>
            </g>
          ))}
        </svg>
      );

    /* ===== UNIT 7: CREATIVE STORY WRITING ===== */
    case 'wd-plot-spark':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Character plus Setting plus What if Problem equals Plot Spark" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="16" width="168" height="84" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="96" y="48" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">CHARACTER</text>
          <text x="96" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Curious Jia Hui</text>
          <text x="198" y="64" textAnchor="middle" fill="#6D28D9" fontSize="22" fontWeight="800">+</text>
          <rect x="216" y="16" width="168" height="84" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.4" />
          <text x="300" y="48" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">WHAT IF…?</text>
          <text x="300" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Old map in book!</text>
          <text x="402" y="64" textAnchor="middle" fill="#15803D" fontSize="22" fontWeight="800">=</text>
          <rect x="420" y="16" width="168" height="84" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.4" />
          <text x="504" y="48" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">GREAT PLOT</text>
          <text x="504" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">Time-capsule hunt!</text>
        </svg>
      );

    case 'wd-ending-types':
      return (
        <svg viewBox="0 0 600 118" role="img" aria-label="Three creative endings: Lesson Learnt, Warm Relief, Circle-Back" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, t: 'Lesson Learnt', ex: 'Kindness always returns.', bg: '#E8F8EE', bd: '#15803D' },
            { x: 210, t: 'Warm Relief', ex: 'Beaming with quiet pride', bg: '#FFFBEB', bd: '#B45309' },
            { x: 410, t: 'Circle-Back', ex: 'Echoes opening wish', bg: '#F5F3FF', bd: '#6D28D9' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},10)`}>
              <rect width="180" height="96" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="90" y="44" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="15" fontWeight="800">{c.t}</text>
              <text x="90" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    /* ===== UNIT 8: DESCRIPTIVE WRITING ===== */
    case 'wd-five-senses':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="The Five Senses: Sight, Sound, Smell, Taste, Touch" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, icon: '👀', t: 'SIGHT', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 125, icon: '👂', t: 'SOUND', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 244, icon: '👃', t: 'SMELL', bg: '#FFFBEB', bd: '#B45309' },
            { x: 363, icon: '👅', t: 'TASTE', bg: '#FDF2F8', bd: '#BE185D' },
            { x: 482, icon: '✋', t: 'TOUCH', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},12)`}>
              <rect width="112" height="96" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.3" />
              <text x="56" y="48" textAnchor="middle" fontSize="30">{c.icon}</text>
              <text x="56" y="80" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">{c.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-show-dont-tell':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Telling versus Showing emotion" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="268" height="92" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.4" />
          <text x="146" y="44" textAnchor="middle" fill="#DC2626" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">TELL (Flat ✗)</text>
          <text x="146" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="14" fontWeight="700">“Amir was scared.”</text>
          <text x="300" y="66" textAnchor="middle" fill="#15803D" fontSize="24" fontWeight="800">→</text>
          <rect x="320" y="14" width="268" height="92" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.4" />
          <text x="454" y="44" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">SHOW (Vivid ✓)</text>
          <text x="454" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">“His knees trembled and his</text>
          <text x="454" y="90" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">heart hammered loudly.”</text>
        </svg>
      );

    /* ===== UNIT 9: NARRATIVE WRITING ===== */
    case 'wd-tense-lock':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Narration locked in past tense while dialogue can use present" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="14" width="280" height="92" rx="14" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="152" y="42" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">🔒 NARRATION = PAST TENSE</text>
          <text x="152" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">Ethan knelt and checked the tag.</text>
          <text x="152" y="92" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">(Not “kneels” or “checks”)</text>
          <rect x="308" y="14" width="280" height="92" rx="14" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.4" />
          <text x="448" y="42" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">💬 SPEECH = PRESENT OK</text>
          <text x="448" y="70" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13.5" fontWeight="700">“It is shivering!” cried Mei.</text>
          <text x="448" y="92" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">Reporting verb “cried” stays past!</text>
        </svg>
      );

    case 'wd-100word-map':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="100+ Word composition pacing bar" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="14" y="22" width="136" height="72" rx="12" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.4" />
          <text x="82" y="50" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">BEGINNING</text>
          <text x="82" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">~25–30 words</text>
          <rect x="160" y="22" width="280" height="72" rx="12" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="2.4" />
          <text x="300" y="50" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">MIDDLE (Problem + Climax + Dialogue)</text>
          <text x="300" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">~55–65 words</text>
          <rect x="450" y="22" width="136" height="72" rx="12" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.4" />
          <text x="518" y="50" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">ENDING</text>
          <text x="518" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="13" fontWeight="700">~25–30 words</text>
        </svg>
      );

    /* ===== UNIT 10: BEGINNING, MIDDLE & ENDING ===== */
    case 'wd-hooks-3':
      return (
        <svg viewBox="0 0 600 118" role="img" aria-label="Three engaging hooks: Sound, Dialogue, Action" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 10, t: 'SOUND HOOK', ex: '“SPLASH!” / “BOOM!”', bg: '#FFFBEB', bd: '#B45309' },
            { x: 210, t: 'DIALOGUE HOOK', ex: '“Quick, grab the mat!”', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 410, t: 'ACTION HOOK', ex: 'Gripping his umbrella…', bg: '#F0FDFA', bd: '#0F766E' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},10)`}>
              <rect width="180" height="96" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="90" y="44" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">{c.t}</text>
              <text x="90" y="72" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-story-mountain':
      return (
        <svg viewBox="0 0 600 144" role="img" aria-label="Story Mountain from Beginning Hook up to Climax Peak and down to Resolution" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <polygon points="40,126 300,20 560,126" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="92" cy="105" r="7" fill="#1D4ED8" />
          <text x="92" y="138" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">1. Hook &amp; Intro</text>
          <circle cx="195" cy="63" r="7" fill="#B45309" />
          <text x="150" y="54" textAnchor="middle" fill="#B45309" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">2. Problem</text>
          <circle cx="300" cy="20" r="8" fill="#BE185D" />
          <text x="300" y="14" textAnchor="middle" fill="#BE185D" fontFamily="Nunito,sans-serif" fontSize="12.5" fontWeight="800">3. CLIMAX PEAK</text>
          <circle cx="465" cy="87" r="7" fill="#15803D" />
          <text x="488" y="138" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="12" fontWeight="800">4. Resolution</text>
        </svg>
      );

    /* ===== UNIT 11: DIALOGUE WRITING ===== */
    case 'wd-dialogue-anatomy':
      return (
        <svg viewBox="0 0 600 124" role="img" aria-label="Dialogue punctuation anatomy" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="14" y="12" width="572" height="100" rx="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.2" />
          <text x="300" y="52" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="19" fontWeight="800">
            Wei Ming asked, “Are you alright, Auntie?”
          </text>
          <rect x="34" y="72" width="166" height="28" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="117" y="90" textAnchor="middle" fill="#1D4ED8" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">Comma before quotes</text>
          <rect x="216" y="72" width="168" height="28" rx="8" fill="#F5F3FF" stroke="#6D28D9" strokeWidth="1.6" />
          <text x="300" y="90" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">Capital inside “ ”</text>
          <rect x="400" y="72" width="166" height="28" rx="8" fill="#E8F8EE" stroke="#15803D" strokeWidth="1.6" />
          <text x="483" y="90" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="11.5" fontWeight="800">? / ! / , INSIDE quotes</text>
        </svg>
      );

    case 'wd-said-is-dead':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="Replacing said with whispered, exclaimed, pleaded, warned" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, w: 140, t: 'whispered', s: 'quietly', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 155, w: 140, t: 'exclaimed', s: 'excitedly', bg: '#FFFBEB', bd: '#B45309' },
            { x: 304, w: 140, t: 'pleaded', s: 'begging', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 453, w: 140, t: 'warned', s: 'cautioning', bg: '#EFF6FF', bd: '#1D4ED8' },
          ].map((c) => (
            <g key={c.t} transform={`translate(${c.x},14)`}>
              <rect width={c.w} height="90" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.3" />
              <text x={c.w / 2} y="46" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="16" fontWeight="800">{c.t}</text>
              <text x={c.w / 2} y="72" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="12">{c.s}</text>
            </g>
          ))}
        </svg>
      );

    /* ===== UNIT 12: EDITING & PROOFREADING ===== */
    case 'wd-cups-check':
      return (
        <svg viewBox="0 0 600 120" role="img" aria-label="CUPS Editing Checklist: Capitals, Understanding, Punctuation, Spelling" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {[
            { x: 6, ch: 'C', t: 'Capitals', bg: '#EFF6FF', bd: '#1D4ED8' },
            { x: 155, ch: 'U', t: 'Tense & Flow', bg: '#F0FDFA', bd: '#0F766E' },
            { x: 304, ch: 'P', t: 'Punctuation', bg: '#F5F3FF', bd: '#6D28D9' },
            { x: 453, ch: 'S', t: 'UK Spelling', bg: '#E8F8EE', bd: '#15803D' },
          ].map((c) => (
            <g key={c.ch} transform={`translate(${c.x},12)`}>
              <rect width="140" height="96" rx="14" fill={c.bg} stroke={c.bd} strokeWidth="2.4" />
              <text x="70" y="48" textAnchor="middle" fill={c.bd} fontFamily="Nunito,sans-serif" fontSize="28" fontWeight="800">{c.ch}</text>
              <text x="70" y="78" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">{c.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'wd-edit-before-after':
      return (
        <svg viewBox="0 0 600 126" role="img" aria-label="Rough draft before proofreading versus polished draft after proofreading" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="12" y="12" width="268" height="102" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2.3" />
          <text x="146" y="38" textAnchor="middle" fill="#DC2626" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">✗ BEFORE PROOFREADING</text>
          <text x="146" y="64" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5">on sunday i see my favorite</text>
          <text x="146" y="84" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5">neighbor at the park</text>
          <text x="300" y="68" textAnchor="middle" fill="#15803D" fontSize="24" fontWeight="800">→</text>
          <rect x="320" y="12" width="268" height="102" rx="14" fill="#E8F8EE" stroke="#15803D" strokeWidth="2.3" />
          <text x="454" y="38" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="13.5" fontWeight="800">✓ AFTER C.U.P.S. EDIT</text>
          <text x="454" y="64" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">On Sunday, I saw my favourite</text>
          <text x="454" y="84" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12.5" fontWeight="700">neighbour at the park.</text>
        </svg>
      );

    default:
      return null;
  }
}
