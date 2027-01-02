import { useEffect, useMemo, useState } from 'react';
import { LESSONS } from '../data/lessonsData';
import { LESSON_EXTRAS } from '../data/lessonExtras';
import { SUBTOPIC_GUIDES } from '../data/subtopicGuides';
import { LESSON_STORIES } from '../data/lessonStories';
import { BATCH_CONTENT_1 } from '../data/batchContent1';
import { BATCH_CONTENT_2 } from '../data/batchContent2';
import { BATCH_CONTENT_3 } from '../data/batchContent3';
import { ScreenDeck } from '../components/ScreenDeck';

const BATCH_ALL = { ...BATCH_CONTENT_1, ...BATCH_CONTENT_2, ...BATCH_CONTENT_3 };
import { CARD_THEMES, CORE_TOPICS } from '../data/moduleMeta';
import { PRACTICE_WORLDS } from '../data/practiceData';
import { lessonAudioPath } from '../data/audioManifest';
import { WritingLab } from '../labs/GrammarLabs';
import { SubtopicVisual } from '../components/SubtopicVisuals';
import { SceneImage } from '../components/SceneImage';
import { FeedbackPanel } from '../components/FeedbackPanel';
import { MasteryBadge } from '../components/MasteryBadge';
import { Icon } from '../components/Icons';
import { checkAnswer, shuffleArray } from '../utils/quizLogic';
import { playNarration, playSound, stopNarration, subscribeAudioState } from '../utils/sound';

const SUB_STEPS = [
  { id: 'basics', label: '1. Basics' },
  { id: 'rules', label: '2. Rules & Types' },
  { id: 'examples', label: '3. Examples' },
  { id: 'practice', label: '4. Practice' },
];

const LESSON_PAGES = [
  { id: 'overview', label: 'Overview' },
  { id: 'story', label: 'Story' },
  { id: 'subtopic-1', label: 'Subtopic 1' },
  { id: 'subtopic-2', label: 'Subtopic 2' },
  { id: 'mistakes-lab', label: 'Mistakes & Lab' },
  { id: 'assessment', label: 'Lesson Test' },
];

export function LessonsPage({
  soundEnabled,
  selectedLessonIdx,
  onSelectLessonIdx,
  completedLessons,
  solvedPracticeIds,
  onLessonComplete,
  onOpenPractice,
  onOpenQuiz,
}) {
  const [lessonPage, setLessonPage] = useState(0);
  const [subStep, setSubStep] = useState({ 0: 0, 1: 0 });
  const [deckScreen, setDeckScreen] = useState({ 0: 0, 1: 0 });
  const [checkPicks, setCheckPicks] = useState({});
  const [checkHints, setCheckHints] = useState({});
  const [assessPicks, setAssessPicks] = useState({});
  const [assessSubmitted, setAssessSubmitted] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [audio, setAudio] = useState({ playing: false, url: null });

  useEffect(() => subscribeAudioState(setAudio), []);

  const lesson = selectedLessonIdx !== null ? LESSONS[selectedLessonIdx] : null;
  const extras = lesson ? LESSON_EXTRAS[lesson.id] : null;
  const story = lesson ? LESSON_STORIES[lesson.id] : null;
  const totalPages = LESSON_PAGES.length;
  const currentView = LESSON_PAGES[lessonPage]?.id || 'overview';
  const progressPct = Math.round(((lessonPage + 1) / totalPages) * 100);

  const shuffledSubChecks = useMemo(() => {
    if (!extras) return {};
    const m = {};
    for (const group of extras.subtopicChecks) {
      for (const q of group) {
        m[q.id] = shuffleArray(q.options);
      }
    }
    return m;
  }, [lesson?.id]);

  const shuffledAssessment = useMemo(() => {
    if (!extras) return {};
    const m = {};
    for (const q of extras.finalAssessment) {
      m[q.id] = shuffleArray(q.options);
    }
    return m;
  }, [lesson?.id]);

  useEffect(() => {
    stopNarration();
    setLessonPage(0);
    setSubStep({ 0: 0, 1: 0 });
    setDeckScreen({ 0: 0, 1: 0 });
    setCheckPicks({});
    setCheckHints({});
    setAssessPicks({});
    setAssessSubmitted(false);
    setShowCompleteModal(false);
  }, [selectedLessonIdx]);

  // === EXISTING 12 LESSONS CARD GRID VIEW (UNCHANGED) ===
  if (!lesson) {
    return (
      <section aria-label="Writing and Composition Lessons">
        <div className="page-toolbar">
          <div className="page-title-row">
            <h1>Writing &amp; Composition Lessons</h1>
            <span className="count-pill">{completedLessons.length} / {LESSONS.length} Completed</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenPractice}>
              <Icon name="compass" size={16} />
              <span>Practice Sets</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenQuiz}>
              <Icon name="check" size={16} />
              <span>Exam</span>
            </button>
          </div>
        </div>

        <div className="lessons-grid">
          {LESSONS.map((l, idx) => {
            const topicMeta = CORE_TOPICS[idx];
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const world = PRACTICE_WORLDS.find((w) => w.topicId === l.id);
            const solvedInWorld = world ? world.questions.filter((q) => solvedPracticeIds.includes(q.id)).length : 0;
            const totalInWorld = world ? world.questions.length : 5;
            const done = completedLessons.includes(l.id);
            const pct = Math.round(((done ? 1 : 0) * 0.4 + (solvedInWorld / totalInWorld) * 0.6) * 100);

            return (
              <button
                key={l.id}
                type="button"
                className="explorer-card"
                style={{ '--card-accent': theme.accent }}
                onClick={() => onSelectLessonIdx(idx)}
              >
                <div className="explorer-media">
                  <SceneImage src={topicMeta?.image || l.image} alt={`${l.title} lesson scene`} />
                  <span className="card-lesson-badge">{done ? '✓ ' : ''}Lesson {l.number}</span>
                  <span className="card-skill-pill">{topicMeta?.skillPill}</span>
                </div>

                <div className="explorer-body">
                  <div className="explorer-title">
                    <Icon name={topicMeta?.icon || 'book'} size={18} />
                    <span>{l.title}</span>
                  </div>
                  <p className="explorer-sub">{l.subtitle}</p>
                  <div className="explorer-foot">
                    <span style={{ color: 'var(--text-muted)' }}>Practise: {solvedInWorld}/{totalInWorld}</span>
                    <span className="explorer-open">Open Lesson →</span>
                  </div>
                </div>

                <div className="explorer-progress">
                  <div className="explorer-progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  const audioUrl = lessonAudioPath(lesson.id);
  const isPlayingThis = audio.playing && audio.url === audioUrl;
  const nextLesson = selectedLessonIdx < LESSONS.length - 1 ? LESSONS[selectedLessonIdx + 1] : null;
  const sec1 = lesson.sections[0];
  const sec2 = lesson.sections[1];

  const assessmentItems = extras?.finalAssessment || [];
  const allAssessAnswered = assessmentItems.length > 0 && assessmentItems.every((q) => Boolean(assessPicks[q.id]));
  const assessScore = assessmentItems.reduce((sum, q) => sum + (assessPicks[q.id] === q.answer ? 1 : 0), 0);
  const assessPct = assessmentItems.length > 0 ? Math.round((assessScore / assessmentItems.length) * 100) : 0;

  const toggleLessonAudio = () => {
    if (!soundEnabled) return;
    if (isPlayingThis) stopNarration();
    else playNarration(audioUrl, soundEnabled);
  };

  const handleCheckPick = (q, opt) => {
    stopNarration();
    const ok = checkAnswer(q, opt);
    setCheckPicks((prev) => ({ ...prev, [q.id]: { opt, ok } }));
    playSound(ok ? 'correct' : 'retry', soundEnabled);
  };

  const handleAssessPick = (qId, opt) => {
    if (assessSubmitted) return;
    stopNarration();
    playSound('tap', soundEnabled);
    setAssessPicks((prev) => ({ ...prev, [qId]: opt }));
  };

  const handleSubmitAssessment = () => {
    if (!allAssessAnswered) return;
    stopNarration();
    setAssessSubmitted(true);
    playSound(assessScore >= 4 ? 'celebrate' : 'correct', soundEnabled);
  };

  const handleRetryAssessment = () => {
    stopNarration();
    setAssessPicks({});
    setAssessSubmitted(false);
    playSound('tap', soundEnabled);
  };

  const handleFinishLessonClick = () => {
    stopNarration();
    onLessonComplete(lesson.id);
    playSound('celebrate', soundEnabled);
    setShowCompleteModal(true);
  };

  const activeSubIdx = currentView === 'subtopic-1' ? 0 : currentView === 'subtopic-2' ? 1 : null;
  const activeDeck = activeSubIdx !== null ? BATCH_ALL[lesson.id]?.subtopics?.[activeSubIdx] : null;
  const activeDeckTotal = activeDeck?.screens?.length || 0;
  const activeDeckIdx = activeSubIdx !== null ? (deckScreen[activeSubIdx] ?? 0) : 0;

  const goPage = (p, targetDeckIdx) => {
    stopNarration();
    setLessonPage(p);
    if (p === 2 && typeof targetDeckIdx === 'number') {
      setDeckScreen((prev) => ({ ...prev, 0: targetDeckIdx }));
    } else if (p === 3 && typeof targetDeckIdx === 'number') {
      setDeckScreen((prev) => ({ ...prev, 1: targetDeckIdx }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSinglePrev = () => {
    stopNarration();
    if (activeDeck && activeDeckIdx > 0) {
      playSound('tap', soundEnabled);
      setDeckScreen((prev) => ({ ...prev, [activeSubIdx]: activeDeckIdx - 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (lessonPage === 3) {
      const prevLen = BATCH_ALL[lesson.id]?.subtopics?.[0]?.screens?.length || 1;
      goPage(2, prevLen - 1);
      return;
    }
    if (lessonPage === 4) {
      const prevLen = BATCH_ALL[lesson.id]?.subtopics?.[1]?.screens?.length || 1;
      goPage(3, prevLen - 1);
      return;
    }
    goPage(lessonPage - 1);
  };

  const handleSingleNext = () => {
    stopNarration();
    if (activeDeck && activeDeckIdx < activeDeckTotal - 1) {
      playSound('tap', soundEnabled);
      setDeckScreen((prev) => ({ ...prev, [activeSubIdx]: activeDeckIdx + 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (lessonPage === 1) {
      goPage(2, 0);
      return;
    }
    if (lessonPage === 2) {
      goPage(3, 0);
      return;
    }
    goPage(lessonPage + 1);
  };

  const renderSubtopicPage = (sec, subIdx) => {
    const batchSub = BATCH_ALL[lesson.id]?.subtopics?.[subIdx];
    if (batchSub) {
      return (
        <ScreenDeck
          key={`${lesson.id}-${subIdx}`}
          subtopic={batchSub}
          screenIdx={deckScreen[subIdx] ?? 0}
          onChangeScreen={(nextIdx) => {
            stopNarration();
            setDeckScreen((prev) => ({ ...prev, [subIdx]: nextIdx }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSound={(kind) => playSound(kind, soundEnabled)}
        />
      );
    }
    if (!sec || !extras) return null;
    const comp = extras.comparisons[subIdx];
    const checks = extras.subtopicChecks[subIdx] || [];
    const guide = SUBTOPIC_GUIDES[lesson.id]?.[subIdx];
    const stepIdx = subStep[subIdx] ?? 0;
    const setStep = (s) => {
      playSound('tap', soundEnabled);
      setSubStep((prev) => ({ ...prev, [subIdx]: s }));
    };

    return (
      <div style={{ marginTop: 6 }}>
        <h1 className="screen-title" style={{ marginBottom: 10 }}>
          {sec.code} · {sec.title}
        </h1>

        {/* Progressive 4-Step Switcher inside this subtopic */}
        <div className="sub-step-tabs" role="tablist" aria-label="Subtopic learning steps">
          {SUB_STEPS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={stepIdx === idx}
              className={`sub-step-btn ${stepIdx === idx ? 'is-active' : ''}`}
              onClick={() => setStep(idx)}
            >
              {st.label}
            </button>
          ))}
        </div>

        {/* STEP 1: Introduction, Basic Understanding & How It Works */}
        {stepIdx === 0 && guide ? (
          <div>
            <div className="loop-step is-rule" style={{ padding: '14px 16px', marginBottom: 12 }}>
              <div className="loop-header" style={{ marginBottom: 4 }}>
                <span className="step-chip"><Icon name="book" size={14} /> Introduction</span>
              </div>
              <p style={{ margin: 0, fontSize: 15.5, fontWeight: 700, color: 'var(--text)', lineHeight: 1.55 }}>
                {guide.intro}
              </p>
            </div>

            <div className="loop-step is-lab" style={{ padding: '14px 16px', marginBottom: 12 }}>
              <div className="loop-header" style={{ marginBottom: 4 }}>
                <span className="step-chip"><Icon name="spark" size={14} /> Basic Understanding (Start Simple)</span>
              </div>
              <p style={{ margin: 0, fontSize: 15.5, color: 'var(--text)', lineHeight: 1.55 }}>
                {guide.basic}
              </p>
            </div>

            <div className="loop-step" style={{ padding: '14px 16px', marginBottom: 12, background: '#faf9fd' }}>
              <div className="loop-header" style={{ marginBottom: 4 }}>
                <span className="step-chip"><Icon name="compass" size={14} /> How It Works</span>
              </div>
              <p style={{ margin: 0, fontSize: 15.5, color: 'var(--text)', lineHeight: 1.55 }}>
                {guide.howItWorks}
              </p>
            </div>
          </div>
        ) : null}

        {/* STEP 2: Rules & Types / Categories */}
        {stepIdx === 1 && guide ? (
          <div>
            <div className="subtopics-stack" style={{ marginBottom: 14 }}>
              <span className="step-chip" style={{ width: 'fit-content' }}>
                <Icon name="check" size={14} /> Important Rules
              </span>
              {guide.rules.map((rule, rIdx) => (
                <div key={rIdx} className="subtopic-card" style={{ padding: '10px 13px' }}>
                  <span className="subtopic-code">{rIdx + 1}</span>
                  <p className="subtopic-rule" style={{ margin: 0, fontWeight: 700 }}>{rule}</p>
                </div>
              ))}
            </div>

            <span className="step-chip" style={{ marginBottom: 8 }}>
              <Icon name="scale" size={14} /> Types & Categories
            </span>
            <div className="tags-grid" style={{ marginTop: 6, marginBottom: 12 }}>
              {guide.types.map((t) => (
                <div key={t.name} className="rule-tag" style={{ padding: '12px 14px' }}>
                  <div className="rule-tag-label">{t.name}</div>
                  <div className="rule-tag-val" style={{ marginTop: 3 }}>{t.desc}</div>
                  <div className="small-label" style={{ marginTop: 4, color: 'var(--teal)' }}>{t.ex}</div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* STEP 3: Visual Diagram with Caption, Progressive Examples & Real-Life Usage */}
        {stepIdx === 2 && guide ? (
          <div>
            <div className="visual-lesson-box" style={{ padding: 13, marginBottom: 4 }}>
              <SubtopicVisual id={sec.visualId} />
            </div>
            <div className="mobile-swipe-hint" aria-hidden="true">← Swipe diagram to view all →</div>
            <p className="visual-caption">{guide.visualCaption}</p>

            <div className="clue-example-box" style={{ marginBottom: 12 }}>
              <span className="small-label" style={{ display: 'block', marginBottom: 8 }}>
                Progressive Examples (Easy → Medium → Challenge)
              </span>
              <ol style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {guide.progressiveExamples.map((ex, i) => {
                  const lvlCls = ex.level === 'Easy' ? 'is-easy' : ex.level === 'Medium' ? 'is-medium' : 'is-challenge';
                  return (
                    <li key={i} style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text)' }}>
                      <span className={`level-pill ${lvlCls}`}>{ex.level}</span>
                      {ex.before}
                      <mark className="clue-pill">{ex.clue}</mark>
                      {ex.after}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="loop-step is-hook" style={{ padding: '12px 15px', marginBottom: 12 }}>
              <div className="loop-header" style={{ marginBottom: 6 }}>
                <span className="step-chip"><Icon name="spark" size={14} /> Real-Life Usage</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {guide.realLife.map((rl) => (
                  <p key={rl.setting} style={{ margin: 0, fontSize: 15, color: 'var(--text)' }}>
                    <strong>{rl.setting}:</strong> {rl.line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* STEP 4: Common Confusion, Comparison Table, Remember & 2 Interactive Qs */}
        {stepIdx === 3 ? (
          <div>
            {guide?.confusion ? (
              <div className="loop-step" style={{ padding: '12px 15px', marginBottom: 12, background: '#fff9eb', borderColor: '#f6d580' }}>
                <div className="loop-header" style={{ marginBottom: 4 }}>
                  <span className="step-chip"><Icon name="hint" size={14} /> Common Confusion · {guide.confusion.title}</span>
                </div>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{guide.confusion.note}</p>
              </div>
            ) : null}

            {comp ? (
              <div className="compare-table-wrap">
                <table className="compare-table" aria-label={comp.title}>
                  <thead>
                    <tr>
                      {comp.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comp.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            <div className="loop-step is-hook" style={{ padding: '11px 14px', marginBottom: 14 }}>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text)' }}>
                <strong>Remember:</strong> {sec.remember}
              </p>
            </div>

            <span className="step-chip" style={{ marginBottom: 8 }}>
              <Icon name="check" size={14} /> Try It Yourself (2 Questions)
            </span>
            {checks.map((q, qIdx) => {
              const pick = checkPicks[q.id];
              const opts = shuffledSubChecks[q.id] || q.options;
              const hintOpen = Boolean(checkHints[q.id]);
              return (
                <div key={q.id} className="loop-step is-trap" style={{ marginTop: 8, marginBottom: 10 }}>
                  <div className="loop-header" style={{ marginBottom: 6 }}>
                    <span className="exam-tag is-slate">Q{qIdx + 1} · {q.type}</span>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: 16.5, marginBottom: 10 }}>{q.question}</p>
                  <div className="options-grid cols-3">
                    {opts.map((opt) => {
                      const isThis = pick?.opt === opt;
                      const cls = isThis ? (pick.ok ? 'is-correct' : 'is-retry') : '';
                      return (
                        <button key={opt} type="button" className={`option-btn ${cls}`} onClick={() => handleCheckPick(q, opt)}>
                          {isThis ? <Icon name={pick.ok ? 'check' : 'retry'} size={16} /> : null}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                    {!pick?.ok ? (
                      <div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setCheckHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                        >
                          <Icon name="hint" size={15} />
                          <span>{hintOpen ? 'Hide Hint' : 'Show Hint'}</span>
                        </button>
                      </div>
                    ) : null}
                    {hintOpen && !pick?.ok ? <FeedbackPanel state="hint" title="Hint" message={q.hint} /> : null}
                    {pick ? (
                      <FeedbackPanel
                        state={pick.ok ? 'correct' : 'retry'}
                        title={pick.ok ? 'Well done!' : 'Try again'}
                        message={pick.ok ? q.explanation : q.hint}
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Gentle in-subtopic Next Step button */}
        {stepIdx < SUB_STEPS.length - 1 ? (
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setStep(stepIdx + 1)}>
              <span>Next Step: {SUB_STEPS[stepIdx + 1].label} →</span>
            </button>
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <section className="panel-card" aria-label={`Lesson ${lesson.number}: ${lesson.title}`}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onSelectLessonIdx(null)}>
          <Icon name="back" size={16} />
          <span>Back to All Lessons</span>
        </button>

        <button type="button" className={`btn btn-sm ${isPlayingThis ? 'btn-accent' : 'btn-outline'}`} disabled={!soundEnabled} onClick={toggleLessonAudio}>
          <Icon name={isPlayingThis ? 'stop' : soundEnabled ? 'sound-on' : 'sound-off'} size={16} />
          <span>{isPlayingThis ? 'Stop Lesson Audio' : 'Listen to Lesson'}</span>
        </button>
      </div>

      <span className="eyebrow is-purple">Lesson {lesson.number} · {lesson.title}</span>

      {/* Lesson Progress Indicator */}
      <div className="lesson-progress-wrap" aria-label={`Lesson progress ${progressPct}%`}>
        <div className="lesson-progress-track">
          <div className="lesson-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="small-label" style={{ whiteSpace: 'nowrap' }}>
          {LESSON_PAGES[lessonPage]?.label} · {progressPct}%
        </span>
      </div>

      {/* PAGE 1: LESSON OVERVIEW */}
      {currentView === 'overview' ? (
        <div style={{ marginTop: 4 }}>
          <h1 className="screen-title" style={{ marginBottom: 4 }}>{lesson.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>{lesson.subtitle}</p>

          <div className="lesson-hero-row">
            <div className="lesson-hero-media">
              <SceneImage src={lesson.image} alt={`${lesson.title} illustration`} />
            </div>
            <div>
              <p style={{ fontSize: 15.5, margin: '0 0 10px', color: 'var(--text-body)' }}>{lesson.intro}</p>
              <div className="lesson-goals-card" style={{ marginTop: 0 }}>
                <span className="step-chip"><Icon name="check" size={14} /> Learning Objectives</span>
                <ul className="lesson-goals-list">
                  {lesson.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lesson-roadmap" aria-label="Lesson roadmap">
            <button type="button" className="roadmap-step" onClick={() => goPage(1)}>
              <span className="roadmap-num">1</span>
              <span className="roadmap-label">{story?.badge || 'Story Spotlight'}</span>
            </button>
            <button type="button" className="roadmap-step" onClick={() => goPage(2)}>
              <span className="roadmap-num">2</span>
              <span className="roadmap-label">{sec1?.title}</span>
            </button>
            <button type="button" className="roadmap-step" onClick={() => goPage(3)}>
              <span className="roadmap-num">3</span>
              <span className="roadmap-label">{sec2?.title}</span>
            </button>
            <button type="button" className="roadmap-step" onClick={() => goPage(4)}>
              <span className="roadmap-num">4</span>
              <span className="roadmap-label">Mistakes & Mini-Lab</span>
            </button>
            <button type="button" className="roadmap-step" onClick={() => goPage(5)}>
              <span className="roadmap-num">5</span>
              <span className="roadmap-label">5-Question Test</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* PAGE 2: STORY / SPORTS SPOTLIGHT */}
      {currentView === 'story' && story ? (
        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <h1 className="screen-title" style={{ margin: 0 }}>{story.title}</h1>
            <span className="exam-tag is-teal">{story.badge}</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14.5, fontWeight: 700, marginBottom: 12 }}>{story.caption}</p>

          <div className="lesson-hero-media" style={{ maxWidth: 580, margin: '0 auto 14px' }}>
            <SceneImage src={story.image} alt={`${story.title} illustration`} />
          </div>

          <div className="clue-example-box" style={{ marginBottom: 12 }}>
            <span className="step-chip" style={{ marginBottom: 8 }}>
              <Icon name="spark" size={14} /> Read the Story — Spot the Writing Craft!
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
              {story.lines.map((ln, idx) => (
                <p key={idx} style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--text)', lineHeight: 1.55 }}>
                  {ln.before}
                  <mark className="clue-pill">{ln.clue}</mark>
                  {ln.after}
                  {ln.clue2 ? (
                    <>
                      <mark className="clue-pill">{ln.clue2}</mark>
                      {ln.after2}
                    </>
                  ) : null}
                </p>
              ))}
            </div>
          </div>

          <div className="loop-step is-rule" style={{ padding: '12px 15px', marginBottom: 4 }}>
            <div className="loop-header" style={{ marginBottom: 6 }}>
              <span className="step-chip"><Icon name="check" size={14} /> What to Notice</span>
            </div>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5, fontWeight: 700, fontSize: 15 }}>
              {story.notice.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {/* PAGE 2: SUBTOPIC 1 */}
      {currentView === 'subtopic-1' ? renderSubtopicPage(sec1, 0) : null}

      {/* PAGE 3: SUBTOPIC 2 */}
      {currentView === 'subtopic-2' ? renderSubtopicPage(sec2, 1) : null}

      {/* PAGE 4: E. COMMON MISTAKES + MINI-LAB */}
      {currentView === 'mistakes-lab' ? (
        <div style={{ marginTop: 6 }}>
          <h1 className="screen-title" style={{ marginBottom: 12 }}>Common Mistakes & Mini-Lab</h1>

          <div className="lesson-compact-mistakes" style={{ marginBottom: 16 }}>
            <span className="step-chip" style={{ width: 'fit-content' }}>
              <Icon name="retry" size={14} /> E. Common Mistakes (3 to Avoid)
            </span>
            {lesson.mistakes.map((m, idx) => (
              <div key={idx} className="loop-step" style={{ margin: 0, padding: '12px 14px', background: '#faf9fd' }}>
                <div className="wr-grid" style={{ marginBottom: 6 }}>
                  <div className="wr-card is-wrong" style={{ padding: '10px 12px' }}>
                    <div className="wr-label">✗ Incorrect</div>
                    <div className="wr-text" style={{ fontSize: 15.5 }}>{m.wrong}</div>
                  </div>
                  <div className="wr-card is-right" style={{ padding: '10px 12px' }}>
                    <div className="wr-label">✓ Correct</div>
                    <div className="wr-text" style={{ fontSize: 15.5 }}>{m.right}</div>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)', fontWeight: 700 }}>Why: {m.why}</p>
              </div>
            ))}
          </div>

          <div className="loop-step is-lab" style={{ marginBottom: 6 }}>
            <div className="loop-header" style={{ marginBottom: 8 }}>
              <span className="step-chip"><Icon name="spark" size={14} /> Interactive Mini-Lab</span>
            </div>
            <WritingLab type={lesson.labType} />
          </div>
        </div>
      ) : null}

      {/* PAGE 5: FINAL LESSON ASSESSMENT (5 QUESTIONS) */}
      {currentView === 'assessment' ? (
        <div style={{ marginTop: 6 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
            <h1 className="screen-title" style={{ margin: 0 }}>Final Lesson Assessment</h1>
            <span className="count-pill">5 Questions · Both Subtopics</span>
          </div>

          {assessSubmitted ? (
            <div className="score-hero" style={{ margin: '10px 0 16px' }}>
              <div className="score-ring" style={{ width: 88, height: 88 }}>
                <span style={{ fontSize: 28, lineHeight: 1 }}>{assessScore}</span>
                <span style={{ fontSize: 12, opacity: 0.9 }}>of {assessmentItems.length}</span>
              </div>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--text)', marginBottom: 4 }}>
                  {assessPct}% · {assessScore >= 4 ? 'Great Mastery!' : assessScore >= 3 ? 'Good Effort!' : 'Let’s Review & Retry'}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 14.5, color: 'var(--text-body)' }}>
                  Check every explanation below. You can retry the assessment anytime to beat your score.
                </p>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleRetryAssessment}>
                  <Icon name="retry" size={15} />
                  <span>Retry Assessment</span>
                </button>
              </div>
            </div>
          ) : null}

          {assessmentItems.map((q, qIdx) => {
            const chosen = assessPicks[q.id] || null;
            const opts = shuffledAssessment[q.id] || q.options;
            const isCorrect = chosen === q.answer;
            return (
              <div key={q.id} className="loop-step is-trap" style={{ marginBottom: 12 }}>
                <div className="loop-header" style={{ marginBottom: 6 }}>
                  <span className="exam-tag is-slate">Q{qIdx + 1} · {q.subtopic} · {q.type}</span>
                </div>
                <p style={{ fontWeight: 700, fontSize: 16.5, marginBottom: 10 }}>{q.question}</p>
                <div className="options-grid cols-3">
                  {opts.map((opt) => {
                    const isThis = chosen === opt;
                    const cls = assessSubmitted
                      ? opt === q.answer
                        ? 'is-correct'
                        : isThis
                        ? 'is-retry'
                        : ''
                      : isThis
                      ? 'is-selected'
                      : '';
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={assessSubmitted}
                        className={`option-btn ${cls}`}
                        onClick={() => handleAssessPick(q.id, opt)}
                      >
                        {assessSubmitted && opt === q.answer ? <Icon name="check" size={16} /> : null}
                        {assessSubmitted && isThis && opt !== q.answer ? <Icon name="retry" size={16} /> : null}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {assessSubmitted ? (
                  <FeedbackPanel
                    state={isCorrect ? 'correct' : 'retry'}
                    title={isCorrect ? 'Correct!' : `Correct answer: ${q.answer}`}
                    message={q.explanation}
                  />
                ) : null}
              </div>
            );
          })}

          {!assessSubmitted ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!allAssessAnswered}
                onClick={handleSubmitAssessment}
              >
                <Icon name="check" size={16} />
                <span>Submit Assessment ({Object.keys(assessPicks).length}/{assessmentItems.length})</span>
              </button>
              {!allAssessAnswered ? (
                <span className="small-label">Answer all 5 questions to submit.</span>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* CLEAN SINGLE PAGER BAR */}
      <div className="lesson-pager">
        <button type="button" className="btn btn-outline" disabled={lessonPage === 0} onClick={handleSinglePrev}>
          <Icon name="back" size={16} />
          <span>Previous</span>
        </button>

        <span className="small-label">
          Page {lessonPage + 1} of {totalPages}
          {activeDeck ? ` · Screen ${activeDeckIdx + 1} of ${activeDeckTotal}` : ''}
        </span>

        {lessonPage < totalPages - 1 ? (
          <button type="button" className="btn btn-primary" onClick={handleSingleNext}>
            <span>Next</span>
            <Icon name="next" size={16} />
          </button>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={handleFinishLessonClick}>
            <Icon name="check" size={16} />
            <span>{nextLesson ? 'Complete Lesson' : 'Finish All Lessons'}</span>
          </button>
        )}
      </div>

      {/* CONGRATULATIONS POPUP */}
      {showCompleteModal ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="lesson-done-title">
          <div className="modal-card" style={{ textAlign: 'center', maxWidth: 460 }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <MasteryBadge size={92} />
            </div>
            <span className="eyebrow is-purple" style={{ marginBottom: 8 }}>Lesson {lesson.number} Complete</span>
            <h2 id="lesson-done-title" style={{ fontSize: 25, fontWeight: 800, marginBottom: 8 }}>
              Congratulations!
            </h2>
            <p style={{ color: 'var(--text-body)', fontSize: 16, marginBottom: 10 }}>
              You completed <strong>Lesson {lesson.number}: {lesson.title}</strong>!
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 20 }}>
              {nextLesson
                ? `Would you like to start Lesson ${nextLesson.number}: ${nextLesson.title}?`
                : 'You finished all 12 lessons! Would you like to continue to Exam Practise?'}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setShowCompleteModal(false);
                  onSelectLessonIdx(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                All Lessons
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setShowCompleteModal(false);
                  if (nextLesson) onSelectLessonIdx(selectedLessonIdx + 1);
                  else onOpenPractice();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>{nextLesson ? `Start Lesson ${nextLesson.number} →` : 'Go to Exam Practise →'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
