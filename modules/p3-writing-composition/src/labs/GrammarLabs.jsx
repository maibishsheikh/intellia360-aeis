import { useState } from 'react';
import { SceneImage } from '../components/SceneImage';
import { COMPOSITION_MODEL } from '../data/assessmentData';

/* Reusable interactive solver helper for mini-labs (immediate hint/validation without spoiling answers) */
function InteractiveLab({ prompt, items }) {
  const [idx, setIdx] = useState(0);
  const [picks, setPicks] = useState({});
  const item = items[idx];
  const pick = picks[item.id];
  const isOk = pick === item.answer;

  return (
    <div>
      <p className="small-label">{prompt}</p>
      <div className="lab-pill-row">
        {items.map((it, i) => (
          <button
            key={it.id}
            type="button"
            className={`lab-chip ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {picks[it.id] === it.answer ? '✓ ' : ''}{it.tab}
          </button>
        ))}
      </div>

      <div className="lab-sentence" style={{ fontSize: 16.5 }}>
        {item.stem}
      </div>

      <div className="lab-pill-row">
        {item.options.map((opt) => {
          const chosen = pick === opt;
          const cls = chosen ? (isOk ? 'is-active' : '') : '';
          return (
            <button
              key={opt}
              type="button"
              className={`lab-chip ${cls}`}
              style={
                chosen && !isOk
                  ? { background: '#fef3e2', borderColor: '#b45309', color: '#7c2d12' }
                  : undefined
              }
              onClick={() => setPicks((p) => ({ ...p, [item.id]: opt }))}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {pick ? (
        <div
          className="small-label"
          style={{
            marginTop: 8,
            color: isOk ? 'var(--color-success)' : '#b45309',
          }}
        >
          {isOk ? `✓ Correct! ${item.explain}` : `Hint: ${item.hint}`}
        </div>
      ) : null}
    </div>
  );
}

/* 1. SENTENCE BUILDER LAB: Word-Tile Builder + Fragment Fixer */
function SentenceBuilderLab() {
  const puzzles = [
    {
      id: 'sb-1',
      label: 'SVO Tiles 1',
      words: ['her', 'packed', 'Mei Ling', 'purple bag.'],
      target: ['Mei Ling', 'packed', 'her', 'purple bag.'],
      hint: 'Start with Subject (“Mei Ling”) + Verb (“packed”) + Object.',
    },
    {
      id: 'sb-2',
      label: 'SVO Tiles 2',
      words: ['the elderly lady.', 'shielded', 'Wei Ming', 'carefully'],
      target: ['Wei Ming', 'carefully', 'shielded', 'the elderly lady.'],
      hint: 'Put Subject (“Wei Ming”), adverb + verb (“carefully shielded”), then Object.',
    },
    {
      id: 'sb-3',
      label: 'Fix Fragment',
      words: ['ran', 'Because', 'under', 'it rained,', 'the pavilion.', 'we'],
      target: ['Because', 'it rained,', 'we', 'ran', 'under', 'the pavilion.'],
      hint: 'Start with “Because it rained,” then add the main clause “we ran under the pavilion.”',
    },
  ];
  const [idx, setIdx] = useState(0);
  const [built, setBuilt] = useState([]);
  const p = puzzles[idx];
  const displayBuilt = built.map((tok) => tok.split(':')[1]).join(' ');
  const isDone = displayBuilt === p.target.join(' ');

  const tapWord = (w, i) => {
    const key = `${i}:${w}`;
    if (built.includes(key)) return;
    setBuilt((prev) => [...prev, key]);
  };

  return (
    <div>
      <p className="small-label">
        <strong>Sentence Builder:</strong> Tap word tiles in order to build complete Subject + Verb + Object sentences and repair a fragment!
      </p>
      <div className="lab-pill-row">
        {puzzles.map((pz, i) => (
          <button
            key={pz.id}
            type="button"
            className={`lab-chip ${i === idx ? 'is-active' : ''}`}
            onClick={() => { setIdx(i); setBuilt([]); }}
          >
            {pz.label}
          </button>
        ))}
      </div>
      <div className="lab-pill-row">
        {p.words.map((w, i) => {
          const used = built.includes(`${i}:${w}`);
          return (
            <button
              key={`${idx}-${i}-${w}`}
              type="button"
              disabled={used}
              className={`lab-chip ${used ? '' : 'is-active'}`}
              style={{ opacity: used ? 0.35 : 1 }}
              onClick={() => tapWord(w, i)}
            >
              {w}
            </button>
          );
        })}
      </div>
      <div className="lab-sentence" style={{ borderColor: isDone ? 'var(--color-success)' : undefined }}>
        {displayBuilt || 'Tap the word tiles above in order…'}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setBuilt([])}>Reset Tiles</button>
        {built.length === p.target.length ? (
          <span className="small-label" style={{ color: isDone ? 'var(--color-success)' : '#b45309' }}>
            {isDone ? `✓ Well built! That is a complete, clear sentence.` : `Hint: ${p.hint}`}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* 2. SENTENCE EXPANDER LAB: Expand a bare sentence with Adjectives, Adverbs & 5W details */
function SentenceExpanderLab() {
  const [when, setWhen] = useState('Late yesterday afternoon,');
  const [adj, setAdj] = useState('shivering brown');
  const [adv, setAdv] = useState('pitifully');
  const [where, setWhere] = useState('beneath a wooden park bench');
  const [why, setWhy] = useState('because it had lost its way.');

  const whenOpts = ['Late yesterday afternoon,', 'Early on Saturday morning,', 'Just before sunset,'];
  const adjOpts = ['shivering brown', 'tiny, frightened', 'fluffy little'];
  const advOpts = ['pitifully', 'softly', 'anxiously'];
  const whereOpts = ['beneath a wooden park bench', 'beside the sheltered bus stop', 'near the leafy footpath'];
  const whyOpts = ['because it had lost its way.', 'to call for help from passers-by.', 'as thunder rumbled overhead.'];

  const expanded = `${when} a ${adj} puppy whimpered ${adv} ${where} ${why}`;

  return (
    <div>
      <p className="small-label">
        <strong>Sentence Expander:</strong> Turn the plain 3-word sentence <em>“A puppy whimpered.”</em> into a vivid story line using <strong>When, Adjectives, Adverb, Where, and Why</strong>!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '10px 0 12px' }}>
        <div>
          <span className="small-label">1. WHEN:</span>
          <div className="lab-pill-row" style={{ marginTop: 4 }}>
            {whenOpts.map((o) => (
              <button key={o} type="button" className={`lab-chip ${when === o ? 'is-active' : ''}`} style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => setWhen(o)}>{o}</button>
            ))}
          </div>
        </div>

        <div>
          <span className="small-label">2. ADJECTIVES (describe the puppy):</span>
          <div className="lab-pill-row" style={{ marginTop: 4 }}>
            {adjOpts.map((o) => (
              <button key={o} type="button" className={`lab-chip ${adj === o ? 'is-active' : ''}`} style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => setAdj(o)}>{o}</button>
            ))}
          </div>
        </div>

        <div>
          <span className="small-label">3. ADVERB (how it whimpered):</span>
          <div className="lab-pill-row" style={{ marginTop: 4 }}>
            {advOpts.map((o) => (
              <button key={o} type="button" className={`lab-chip ${adv === o ? 'is-active' : ''}`} style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => setAdv(o)}>{o}</button>
            ))}
          </div>
        </div>

        <div>
          <span className="small-label">4. WHERE:</span>
          <div className="lab-pill-row" style={{ marginTop: 4 }}>
            {whereOpts.map((o) => (
              <button key={o} type="button" className={`lab-chip ${where === o ? 'is-active' : ''}`} style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => setWhere(o)}>{o}</button>
            ))}
          </div>
        </div>

        <div>
          <span className="small-label">5. WHY:</span>
          <div className="lab-pill-row" style={{ marginTop: 4 }}>
            {whyOpts.map((o) => (
              <button key={o} type="button" className={`lab-chip ${why === o ? 'is-active' : ''}`} style={{ minHeight: 32, padding: '3px 10px', fontSize: 12.5 }} onClick={() => setWhy(o)}>{o}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="lab-sentence" style={{ borderColor: 'var(--color-success)', fontSize: 16 }}>
        {expanded}
      </div>
      <p className="small-label" style={{ color: 'var(--color-success)', marginTop: 6 }}>
        ✓ Expanded from 3 words to {expanded.split(/\s+/).length} vivid words!
      </p>
    </div>
  );
}

/* 3. PARAGRAPH BURGER LAB */
function ParagraphLab() {
  return (
    <InteractiveLab
      prompt="Paragraph Burger Detective: Check Topic Sentences, Supporting Details, and Paragraph Unity!"
      items={[
        {
          id: 'pl-1',
          tab: 'Topic Sentence',
          stem: 'Details: “First, we swept the hall. Next, we stacked the chairs neatly.” Pick the best Topic Sentence:',
          options: [
            'After school, our class worked cheerfully to tidy the hall.',
            'I ate noodles at recess.',
            'Chairs have four legs.',
          ],
          answer: 'After school, our class worked cheerfully to tidy the hall.',
          hint: 'Pick the sentence introducing the shared clean-up activity.',
          explain: 'It introduces the hall clean-up that both details describe.',
        },
        {
          id: 'pl-2',
          tab: 'Weed Out Off-Topic',
          stem: 'Topic: “Our family picnic at East Coast Park.” Which sentence should be REMOVED?',
          options: [
            'Mum unpacked crisp watermelon slices and tuna sandwiches.',
            'Last month, my uncle painted his bedroom blue.',
            'Sea breezes cooled us as kites danced overhead.',
          ],
          answer: 'Last month, my uncle painted his bedroom blue.',
          hint: 'Which sentence has nothing to do with the picnic?',
          explain: 'Painting a bedroom breaks paragraph unity.',
        },
        {
          id: 'pl-3',
          tab: 'Closing Sentence',
          stem: 'Pick the best Closing Sentence for a paragraph about rescuing a lost kitten:',
          options: [
            'Seeing the kitten curl up happily in its owner’s arms warmed our hearts.',
            'First, we heard a soft mew.',
            'Kittens drink milk.',
          ],
          answer: 'Seeing the kitten curl up happily in its owner’s arms warmed our hearts.',
          hint: 'A closing sentence wraps up the outcome or emotion.',
          explain: 'It concludes the paragraph with warmth and closure.',
        },
      ]}
    />
  );
}

/* 4. PICTURE DESCRIPTION DETECTIVE LAB */
function PictureDescriptionLab() {
  const focusPoints = [
    { id: 'setting', label: '1. Setting & Weather', clue: 'Dark grey storm clouds, steady raindrops, wet pavement, green public bus approaching in the background.' },
    { id: 'characters', label: '2. Characters & Props', clue: 'A Primary 3 boy in neat school uniform holding a bright yellow umbrella; an elderly lady carrying two heavy grocery bags.' },
    { id: 'actions', label: '3. Actions', clue: 'The boy tilts his umbrella steadily over the auntie while guiding her safely past a silver puddle.' },
    { id: 'emotions', label: '4. Emotions', clue: 'The boy looks attentive and kind; the elderly lady beams with a relieved, grateful smile.' },
  ];
  const [tab, setTab] = useState(focusPoints[0]);

  return (
    <div>
      <p className="small-label">
        <strong>Picture Detective:</strong> Study the illustration and tap each quadrant to inspect Setting, Characters, Actions, and Emotions!
      </p>
      <SceneImage src="./assets/rainy-bus-stop-scene.jpg" alt="Boy sharing a yellow umbrella with an elderly lady at a rainy bus stop" className="scene-banner" />

      <div className="lab-pill-row" style={{ marginTop: 10 }}>
        {focusPoints.map((fp) => (
          <button key={fp.id} type="button" className={`lab-chip ${tab.id === fp.id ? 'is-active' : ''}`} onClick={() => setTab(fp)}>
            {fp.label}
          </button>
        ))}
      </div>

      <div className="lab-sentence" style={{ fontSize: 15.5, marginBottom: 12 }}>
        <strong>{tab.label}:</strong> {tab.clue}
      </div>

      <InteractiveLab
        prompt="Now choose the strongest picture-description sentence:"
        items={[
          {
            id: 'pd-l1',
            tab: 'No “I Can See”',
            stem: 'Replace “I can see rain and an umbrella and a lady.” with:',
            options: [
              'Under heavy rain, a thoughtful boy tilted his yellow umbrella over a grateful auntie.',
              'There is a boy and there is an umbrella.',
            ],
            answer: 'Under heavy rain, a thoughtful boy tilted his yellow umbrella over a grateful auntie.',
            hint: 'Combine setting, action, prop, and emotion in one smooth line.',
            explain: 'Strong verbs and specific nouns replace repetitive “I can see…” phrasing.',
          },
          {
            id: 'pd-l2',
            tab: 'Emotion Clue',
            stem: 'Looking at the auntie’s warm smile while clutching two heavy bags, she feels:',
            options: ['relieved and grateful', 'angry and impatient'],
            answer: 'relieved and grateful',
            hint: 'Staying dry out of the rain makes her thankful.',
            explain: 'Her smile and posture show clear relief and gratitude.',
          },
        ]}
      />
    </div>
  );
}

/* 5. 4-PICTURE SEQUENCE PLANNER LAB (Singapore P3 Format) */
function PictureCompositionLab() {
  const frames = [
    {
      num: 'Picture 1 · Beginning',
      prompt: 'Choose the opening plan:',
      choices: [
        'On a breezy Saturday morning, Siti and Ethan helped Mum pack crisp sandwiches and sweet mangoes into a picnic basket.',
        'In Picture 1, they packed food.',
      ],
      best: 'On a breezy Saturday morning, Siti and Ethan helped Mum pack crisp sandwiches and sweet mangoes into a picnic basket.',
    },
    {
      num: 'Picture 2 · Problem',
      prompt: 'Choose the problem transition:',
      choices: [
        'Just as they unrolled their mat on the lawn, charcoal clouds gathered and icy raindrops splattered down!',
        'Picture 2 shows rain.',
      ],
      best: 'Just as they unrolled their mat on the lawn, charcoal clouds gathered and icy raindrops splattered down!',
    },
    {
      num: 'Picture 3 · Action / Climax',
      prompt: 'Choose the action + word bank sentence:',
      choices: [
        'Quickly grabbing the basket, the family dashed into a wooden pavilion and shared snacks cheerfully out of the downpour.',
        'They ran inside Picture 3.',
      ],
      best: 'Quickly grabbing the basket, the family dashed into a wooden pavilion and shared snacks cheerfully out of the downpour.',
    },
    {
      num: 'Picture 4 · Ending',
      prompt: 'Choose the closing resolution:',
      choices: [
        'When the shower eased, a bright rainbow arched across the sky as they strolled home, grateful for their joyful memory.',
        'Then I woke up and slept.',
      ],
      best: 'When the shower eased, a bright rainbow arched across the sky as they strolled home, grateful for their joyful memory.',
    },
  ];
  const [picks, setPicks] = useState({});
  const allPicked = frames.every((f) => Boolean(picks[f.num]));
  const allBest = frames.every((f) => picks[f.num] === f.best);
  const assembled = frames.map((f) => picks[f.num]).filter(Boolean).join(' ');
  const wordCount = assembled ? assembled.trim().split(/\s+/).length : 0;

  return (
    <div>
      <p className="small-label">
        <strong>4-Picture Sequence Planner (Singapore P3):</strong> Study the 4-frame scene, then pick the strongest story sentence for each picture to build a connected composition!
      </p>
      <SceneImage src="./assets/four-frame-picnic-scene.jpg" alt="Four-panel picture composition showing family picnic, sudden rain, pavilion shelter, and rainbow" className="scene-banner" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, margin: '12px 0' }}>
        {frames.map((f) => {
          const picked = picks[f.num];
          const ok = picked === f.best;
          return (
            <div key={f.num} style={{ padding: '10px 12px', borderRadius: 12, background: ok ? '#f0fdf4' : '#ffffff', border: `1.5px solid ${ok ? '#86efac' : '#e2e0ef'}` }}>
              <div style={{ fontWeight: 800, fontSize: 13.5, color: 'var(--teal)', marginBottom: 4 }}>{f.num} · {f.prompt}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {f.choices.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`lab-chip ${picked === c ? 'is-active' : ''}`}
                    style={{ textAlign: 'left', whiteSpace: 'normal', height: 'auto', padding: '7px 12px', borderColor: picked === c && !ok ? '#b45309' : undefined, background: picked === c && !ok ? '#fef3e2' : undefined, color: picked === c && !ok ? '#7c2d12' : undefined }}
                    onClick={() => setPicks((prev) => ({ ...prev, [f.num]: c }))}
                  >
                    {c}
                  </button>
                ))}
              </div>
              {picked && !ok ? (
                <p className="small-label" style={{ color: '#b45309', margin: '6px 0 0' }}>
                  Hint: Never write “Picture 1/2/3” or dream clichés — pick the smooth, vivid story sentence!
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {allPicked ? (
        <div className="lab-sentence" style={{ fontSize: 15, borderColor: allBest ? 'var(--color-success)' : undefined }}>
          <strong>Your Planned Story ({wordCount} words):</strong> {assembled}
        </div>
      ) : null}
      {Object.keys(picks).length > 0 ? (
        <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 8 }} onClick={() => setPicks({})}>
          Reset 4-Picture Plan
        </button>
      ) : null}
    </div>
  );
}

/* 6. STORY SEQUENCING LAB */
function StorySequencingLab() {
  const steps = [
    { id: 's1', text: 'First, Ethan spotted a tiny brown puppy whining beneath a park bench.' },
    { id: 's2', text: 'Next, Mei Ling gently calmed the pup while checking its shiny collar tag.' },
    { id: 's3', text: 'After that, Dad dialled the phone number printed on the silver tag.' },
    { id: 's4', text: 'Finally, the relieved owner hurried over and thanked the siblings warmly.' },
  ];
  const scrambled = [steps[2], steps[0], steps[3], steps[1]];
  const [order, setOrder] = useState([]);

  const pickStep = (st) => {
    if (order.includes(st.id)) return;
    setOrder((prev) => [...prev, st.id]);
  };

  const correctOrder = order.length === steps.length && order.every((id, idx) => id === steps[idx].id);

  return (
    <div>
      <p className="small-label">
        <strong>Story Sequencer:</strong> Tap the four story strips in logical order from <strong>First</strong> to <strong>Finally</strong>!
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, margin: '10px 0' }}>
        {scrambled.map((st) => {
          const used = order.includes(st.id);
          return (
            <button
              key={st.id}
              type="button"
              disabled={used}
              className={`lab-chip ${used ? '' : 'is-active'}`}
              style={{ textAlign: 'left', whiteSpace: 'normal', height: 'auto', padding: '8px 12px', opacity: used ? 0.4 : 1 }}
              onClick={() => pickStep(st)}
            >
              {st.text}
            </button>
          );
        })}
      </div>

      <div className="lab-sentence" style={{ fontSize: 15, borderColor: correctOrder ? 'var(--color-success)' : undefined }}>
        {order.length === 0
          ? 'Tap the sentences above in order from First → Next → After that → Finally…'
          : order.map((id, i) => `${i + 1}. ${steps.find((s) => s.id === id)?.text}`).join(' ')}
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 8 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setOrder([])}>Reset Order</button>
        {order.length === steps.length ? (
          <span className="small-label" style={{ color: correctOrder ? 'var(--color-success)' : '#b45309' }}>
            {correctOrder
              ? '✓ Spot-on sequence! Cause, effect, and connectors flow cleanly.'
              : 'Hint: Spot puppy (First) → check collar (Next) → call owner (After that) → owner thanks them (Finally).'}
          </span>
        ) : null}
      </div>
    </div>
  );
}

/* 7. CREATIVE STORY LAB */
function CreativeStoryLab() {
  return (
    <InteractiveLab
      prompt="Plot Spark & Ending Lab: Pick creative twists and satisfying, cliché-free endings!"
      items={[
        {
          id: 'cs-l1',
          tab: 'What If…? Twist',
          stem: 'Ordinary day: “Siti borrowed an old book from the school library.” Pick the strongest “What if…?” twist:',
          options: [
            'A faded hand-drawn map of a hidden time capsule slipped out from page 42.',
            'The book had 80 pages and a blue cover.',
          ],
          answer: 'A faded hand-drawn map of a hidden time capsule slipped out from page 42.',
          hint: 'Look for an intriguing mystery that leads to an active search.',
          explain: 'A hidden map turns a quiet library visit into a memorable adventure.',
        },
        {
          id: 'cs-l2',
          tab: 'Fix Dream Cliché',
          stem: 'Replace “Suddenly I woke up. It was all a dream.” for a story about helping a lost child at a fair:',
          options: [
            'Handing the child safely to his relieved mother, Ravi beamed proudly all the way home.',
            'Then I went to bed and snored.',
          ],
          answer: 'Handing the child safely to his relieved mother, Ravi beamed proudly all the way home.',
          hint: 'Solve the real problem honestly with pride and relief.',
          explain: 'Earned resolutions always beat dream or bedtime clichés.',
        },
      ]}
    />
  );
}

/* 8. DESCRIPTIVE WRITING LAB */
function DescriptiveLab() {
  return (
    <div>
      <SceneImage src="./assets/hawker-market-scene.jpg" alt="Colourful morning hawker market with lanterns, noodles, and tropical fruits" className="scene-banner" />
      <div style={{ marginTop: 12 }}>
        <InteractiveLab
          prompt="5 Senses & Show-Don’t-Tell Lab: Upgrade flat descriptions into vivid sensory scenes!"
          items={[
            {
              id: 'dw-l1',
              tab: 'Sensory Market',
              stem: 'Upgrade “The food stall was very nice.” using Sight and Smell:',
              options: [
                'Fragrant soup steamed above golden noodles beneath swaying crimson lanterns.',
                'The stall sold nice things to eat.',
              ],
              answer: 'Fragrant soup steamed above golden noodles beneath swaying crimson lanterns.',
              hint: 'Pick specific colours, aromas, and movement.',
              explain: 'Sensory details let readers smell the soup and see the lanterns.',
            },
            {
              id: 'dw-l2',
              tab: 'Show Fear',
              stem: 'Replace “Amir was very scared.” with Show, Don’t Tell:',
              options: [
                'Amir’s knees trembled and his heart thumped like a drum.',
                'Amir felt a lot of fear inside himself.',
              ],
              answer: 'Amir’s knees trembled and his heart thumped like a drum.',
              hint: 'Show physical body clues rather than naming the emotion.',
              explain: 'Trembling knees and a thumping heart show fear vividly.',
            },
            {
              id: 'dw-l3',
              tab: 'Strong Verb',
              stem: 'Choose one strong verb to replace “ate very hungrily”:',
              options: ['devoured', 'looked'],
              answer: 'devoured',
              hint: 'Which verb packs speed and hunger into a single word?',
              explain: '“Devoured” is far stronger than “ate very hungrily”.',
            },
          ]}
        />
      </div>
    </div>
  );
}

/* 9. NARRATIVE WRITING LAB */
function NarrativeLab() {
  return (
    <InteractiveLab
      prompt="Past-Tense Lock & 100+ Word Flow Lab: Keep narration consistent and well-paced!"
      items={[
        {
          id: 'nw-l1',
          tab: 'Tense Slip 1',
          stem: 'Fix: “Last Sunday, Ethan spotted a puppy and ___ towards the bench.”',
          options: ['hurried', 'hurries'],
          answer: 'hurried',
          hint: '“Last Sunday” and “spotted” require past tense.',
          explain: 'Consistent simple past tense keeps the story smooth.',
        },
        {
          id: 'nw-l2',
          tab: '“Did Not” Rule',
          stem: 'Pick the accurate line: “Mrs Lim did not ___ her keys had dropped.”',
          options: ['notice', 'noticed'],
          answer: 'notice',
          hint: 'Use the base verb right after “did not”.',
          explain: '“did not notice” is always correct.',
        },
        {
          id: 'nw-l3',
          tab: '100+ Word Plan',
          stem: 'Which balance reaches 100+ words naturally without padding?',
          options: [
            '~25w Beginning + ~60w Middle (Problem, Actions & Dialogue) + ~25w Ending',
            'Repeating “very, very, very” in every line',
          ],
          answer: '~25w Beginning + ~60w Middle (Problem, Actions & Dialogue) + ~25w Ending',
          hint: 'Think of the 25–55–25 pacing blueprint.',
          explain: 'Developing the Middle with actions, feelings, and dialogue easily builds 110+ quality words.',
        },
      ]}
    />
  );
}

/* 10. BEGINNING, MIDDLE & ENDING (STORY MOUNTAIN) LAB */
function StoryMountainLab() {
  return (
    <InteractiveLab
      prompt="Story Mountain Lab: Match Hooks, Climax Peaks, and Resolutions!"
      items={[
        {
          id: 'bm-l1',
          tab: 'Best Hook',
          stem: 'Replace “Yesterday I woke up at 7 a.m. and brushed my teeth.” with a strong Hook:',
          options: [
            'SPLASH! An icy raindrop landed squarely on Afiq’s nose as thunder rumbled.',
            'I put on my socks and walked out the door.',
          ],
          answer: 'SPLASH! An icy raindrop landed squarely on Afiq’s nose as thunder rumbled.',
          hint: 'Start right at the exciting scene with Sound, Dialogue, or Action.',
          explain: '“SPLASH!” drops the reader immediately into the storm.',
        },
        {
          id: 'bm-l2',
          tab: 'Climax Peak',
          stem: 'Which event sits at the CLIMAX peak of the Story Mountain?',
          options: [
            'Heart pounding, Mum and Afiq lunged to rescue the flapping picnic mat before a puddle soaked it!',
            'Packing sandwiches neatly at home on Saturday morning.',
          ],
          answer: 'Heart pounding, Mum and Afiq lunged to rescue the flapping picnic mat before a puddle soaked it!',
          hint: 'Pick the moment of highest excitement and action.',
          explain: 'Rescuing the mat in howling wind is the exciting Climax.',
        },
        {
          id: 'bm-l3',
          tab: 'Resolution',
          stem: 'Which closing line finishes the mountain smoothly?',
          options: [
            'Safe inside the pavilion, they laughed warmly, glad that storms could not spoil family time.',
            'Then the wind blew harder.',
          ],
          answer: 'Safe inside the pavilion, they laughed warmly, glad that storms could not spoil family time.',
          hint: 'The resolution settles the problem and shows a warm takeaway.',
          explain: 'It wraps up the storm cleanly with relief and joy.',
        },
      ]}
    />
  );
}

/* 11. DIALOGUE PUNCTUATOR LAB */
function DialoguePunctuatorLab() {
  return (
    <InteractiveLab
      prompt="Dialogue Punctuator: Fix speech marks, commas, capitals, new lines, and reporting verbs!"
      items={[
        {
          id: 'dp-1',
          tab: 'Tag First',
          stem: 'Pick the accurately punctuated line:',
          options: [
            'Wei Ming asked, “Are you alright, Auntie?”',
            'Wei Ming asked “are you alright, Auntie”?',
            'Wei Ming asked, “Are you alright, Auntie”?',
          ],
          answer: 'Wei Ming asked, “Are you alright, Auntie?”',
          hint: 'Comma before quotes, capital “A”, and “?” INSIDE the closing quotes.',
          explain: 'All four dialogue checkpoints are spot-on.',
        },
        {
          id: 'dp-2',
          tab: 'Speech First',
          stem: 'Choose the right punctuation when the spoken line comes first:',
          options: [
            '“Let’s shelter under the pavilion,” suggested Dad.',
            '“Let’s shelter under the pavilion”, Suggested Dad.',
            '“Let’s shelter under the pavilion.” suggested Dad.',
          ],
          answer: '“Let’s shelter under the pavilion,” suggested Dad.',
          hint: 'Comma goes INSIDE the closing speech marks, and “suggested” stays lowercase.',
          explain: 'Comma inside quotes + lowercase reporting verb is exact.',
        },
        {
          id: 'dp-3',
          tab: 'Reporting Verb',
          stem: 'Upgrade “said quietly”: “Don’t startle the sparrow,” ___ Maya.',
          options: ['whispered', 'boasted', 'roared'],
          answer: 'whispered',
          hint: 'Choose a quiet, gentle speaking verb.',
          explain: '“Whispered” shows soft speech in one vivid verb.',
        },
        {
          id: 'dp-4',
          tab: 'New Speaker',
          stem: 'When Ethan replies right after Maya finishes speaking, you should:',
          options: ['start Ethan’s speech on a brand-new line', 'remove Ethan’s speech marks'],
          answer: 'start Ethan’s speech on a brand-new line',
          hint: 'Remember: New speaker = New line!',
          explain: 'Starting a new line for each new speaker keeps dialogue easy to follow.',
        },
      ]}
    />
  );
}

/* 12. PROOFREADING EDITOR LAB (C.U.P.S. + 100+ Word Composition Model & Checklist) */
function ProofreadingEditorLab() {
  const [showFixed, setShowFixed] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const [checked, setChecked] = useState({});

  return (
    <div>
      <p className="small-label">
        <strong>Proofreading Editor (C.U.P.S.):</strong> Spot the capital, British spelling, apostrophe, and past-tense errors in the rough draft, then reveal the edited version!
      </p>
      <div className="wr-grid" style={{ marginBottom: 10 }}>
        <div className="wr-card is-wrong" style={{ padding: '10px 12px' }}>
          <div className="wr-label">Needs Editing (6 Slips)</div>
          <div className="wr-text" style={{ fontSize: 15 }}>
            last sunday i went to my favorite park with ethan. suddenly, its raining hard and we run under a pavilion.
          </div>
        </div>
        <div className={`wr-card ${showFixed ? 'is-right' : ''}`} style={{ padding: '10px 12px', background: showFixed ? undefined : '#f8fafc', borderColor: showFixed ? undefined : '#cbd5e1' }}>
          <div className="wr-label">{showFixed ? '✓ Edited & Proofread' : 'Proofread Version'}</div>
          <div className="wr-text" style={{ fontSize: 15 }}>
            {showFixed
              ? 'Last Sunday, I went to my favourite park with Ethan. Suddenly, it’s raining? Wait — consistent past: Suddenly, rain poured down, and we ran under a pavilion.'
              : 'Tap “Reveal Edited Paragraph” below after spotting all 6 fixes.'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowFixed((s) => !s)}>
          {showFixed ? 'Hide Edited Paragraph' : 'Reveal Edited Paragraph'}
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowModel((s) => !s)}>
          {showModel ? 'Hide 100+ Word Model' : 'View 100+ Word P3 Model & Checklist'}
        </button>
      </div>

      {showModel ? (
        <div className="loop-step is-hook" style={{ padding: '12px 14px', marginBottom: 14 }}>
          <div className="small-label" style={{ marginBottom: 6 }}>{COMPOSITION_MODEL.title}</div>
          {COMPOSITION_MODEL.paragraphs.map((para, i) => (
            <p key={i} style={{ margin: '0 0 8px', fontSize: 14.5, lineHeight: 1.55, color: 'var(--text)' }}>
              {para}
            </p>
          ))}
          <div className="small-label" style={{ marginTop: 8, marginBottom: 4 }}>Tick Your Self-Check List:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {COMPOSITION_MODEL.checklist.map((item, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(checked[i])}
                  onChange={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      ) : null}

      <InteractiveLab
        prompt="Now choose the error-free line for each proofreading check:"
        items={[
          {
            id: 'pe-1',
            tab: 'British Spelling',
            stem: 'Pick the sentence with accurate British English spelling:',
            options: [
              'My neighbour realised he had left his favourite umbrella on the bench.',
              'My neighbor realized he had left his favorite umberella on the bench.',
            ],
            answer: 'My neighbour realised he had left his favourite umbrella on the bench.',
            hint: 'Check “neighbour”, “realised”, “favourite”, and “umbrella”.',
            explain: 'British English uses -our and -ised spellings.',
          },
          {
            id: 'pe-2',
            tab: 'Its vs It’s',
            stem: 'Choose the right word: “The puppy wagged ___ tail happily.”',
            options: ['its', 'it’s'],
            answer: 'its',
            hint: 'Can you replace it with “it is”?',
            explain: '“its” shows possession; “it’s” means “it is”.',
          },
          {
            id: 'pe-3',
            tab: 'Tense Slip',
            stem: 'Fix: “After the rain stopped, Siti picked up her bag and walks home.”',
            options: ['walks → walked', 'picked → picks'],
            answer: 'walks → walked',
            hint: '“Stopped” and “picked” are in the past tense.',
            explain: 'Change “walks” to “walked” so every narration verb matches.',
          },
        ]}
      />
    </div>
  );
}

export function WritingLab({ type }) {
  switch (type) {
    case 'sentence-construction': return <SentenceBuilderLab />;
    case 'expanding-sentences': return <SentenceExpanderLab />;
    case 'meaningful-paragraphs': return <ParagraphLab />;
    case 'picture-description': return <PictureDescriptionLab />;
    case 'picture-composition': return <PictureCompositionLab />;
    case 'story-sequencing': return <StorySequencingLab />;
    case 'creative-story': return <CreativeStoryLab />;
    case 'descriptive-writing': return <DescriptiveLab />;
    case 'narrative-writing': return <NarrativeLab />;
    case 'beginning-middle-ending': return <StoryMountainLab />;
    case 'dialogue-writing': return <DialoguePunctuatorLab />;
    case 'editing-proofreading': return <ProofreadingEditorLab />;
    default: return null;
  }
}

export const GrammarLab = WritingLab;
