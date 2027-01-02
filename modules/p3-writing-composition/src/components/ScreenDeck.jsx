import { useState } from 'react';
import { BatchVisual } from './BatchVisuals';
import { FeedbackPanel } from './FeedbackPanel';
import { Icon } from './Icons';

export function ScreenDeck({ subtopic, screenIdx, onChangeScreen, onSound }) {
  const [picks, setPicks] = useState({});
  const [openPicks, setOpenPicks] = useState({});

  const screens = subtopic?.screens || [];
  const screen = screens[screenIdx];
  if (!screen) return null;

  const go = (next) => {
    if (onSound) onSound('tap');
    onChangeScreen(next);
  };

  const pickAnswer = (item, opt) => {
    const ok = opt === item.answer;
    if (onSound) onSound(ok ? 'correct' : 'retry');
    setPicks((prev) => ({ ...prev, [item.id]: { opt, ok } }));
  };

  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
        <h1 className="screen-title" style={{ margin: 0 }}>
          {subtopic.code} · {subtopic.title}
        </h1>
        <span className="count-pill">Screen {screenIdx + 1} of {screens.length}</span>
      </div>

      {/* Small numbered screen pills */}
      <div className="lab-pill-row" role="tablist" aria-label="Subtopic screens" style={{ marginBottom: 14 }}>
        {screens.map((sc, i) => (
          <button
            key={sc.title}
            type="button"
            role="tab"
            aria-selected={i === screenIdx}
            className={`lab-chip ${i === screenIdx ? 'is-active' : ''}`}
            style={{ minHeight: 34, padding: '4px 11px', fontSize: 12.5 }}
            onClick={() => go(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="loop-step" style={{ padding: '16px 16px 14px', background: '#ffffff', marginBottom: 12 }}>
        <div className="loop-header" style={{ marginBottom: 10 }}>
          <span className="step-chip"><Icon name="book" size={14} /> {screen.title}</span>
        </div>

        {/* Visual Illustration + Caption */}
        {screen.visualId ? (
          <div style={{ marginBottom: 12 }}>
            <div className="visual-lesson-box" style={{ padding: 12, marginBottom: 4 }}>
              <BatchVisual id={screen.visualId} />
            </div>
            <div className="mobile-swipe-hint" aria-hidden="true">← Swipe diagram to view all →</div>
            {screen.visualCaption ? <p className="visual-caption">{screen.visualCaption}</p> : null}
          </div>
        ) : null}

        {/* Short Paragraphs */}
        {screen.paragraphs ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 10 }}>
            {screen.paragraphs.map((p, idx) => (
              <p key={idx} style={{ margin: 0, fontSize: 15.5, fontWeight: 600, color: 'var(--text)', lineHeight: 1.55 }}>
                {p}
              </p>
            ))}
          </div>
        ) : null}

        {/* Crisp Bullets */}
        {screen.bullets ? (
          <ul style={{ margin: '0 0 12px', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 15.5, fontWeight: 700, color: 'var(--text)' }}>
            {screen.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        ) : null}

        {/* Numbered / Grouped Rules */}
        {screen.rules ? (
          <div className="subtopics-stack" style={{ marginBottom: 12 }}>
            {screen.rules.map((r, rIdx) => (
              <div key={r.title} className="subtopic-card" style={{ padding: '10px 13px' }}>
                <span className="subtopic-code">{rIdx + 1}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="subtopic-title">{r.title}</div>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 3, fontSize: 14.5, color: 'var(--text-body)' }}>
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {/* Comparison Table */}
        {screen.table ? (
          <div className="compare-table-wrap" style={{ marginBottom: 12 }}>
            <table className="compare-table">
              <thead>
                <tr>
                  {screen.table.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {screen.table.rows.map((row, rIdx) => (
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

        {/* Highlighted Examples Box */}
        {screen.examples ? (
          <div className="clue-example-box" style={{ marginBottom: 12 }}>
            <span className="small-label" style={{ display: 'block', marginBottom: 6 }}>Examples</span>
            <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 15.5, fontWeight: 700, color: 'var(--text)' }}>
              {screen.examples.map((ex, i) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Inline Interactive Practice */}
        {screen.interactive ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
            {screen.interactive.map((it, qIdx) => {
              const pick = picks[it.id];
              return (
                <div key={it.id} className="loop-step is-trap" style={{ margin: 0, padding: '12px 14px' }}>
                  <div className="small-label" style={{ marginBottom: 6 }}>Practice {qIdx + 1}: {it.question}</div>
                  <div className="options-grid" style={{ marginTop: 6 }}>
                    {it.options.map((opt) => {
                      const isThis = pick?.opt === opt;
                      const cls = isThis ? (pick.ok ? 'is-correct' : 'is-retry') : '';
                      return (
                        <button key={opt} type="button" className={`option-btn ${cls}`} style={{ minHeight: 46, padding: '8px 12px', fontSize: 15 }} onClick={() => pickAnswer(it, opt)}>
                          {isThis ? <Icon name={pick.ok ? 'check' : 'retry'} size={16} /> : null}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {pick ? (
                    <FeedbackPanel
                      state={pick.ok ? 'correct' : 'retry'}
                      title={pick.ok ? 'Correct!' : 'Try again'}
                      message={pick.ok ? it.why : 'Look closely at the rule and pick the other option.'}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Open-Ended Personal Routine Activity */}
        {screen.openChoices ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 4 }}>
            {screen.openChoices.map((item, oIdx) => {
              const chosen = openPicks[item.id];
              const completed = chosen ? item.stem.replace('______', chosen) : null;
              return (
                <div key={item.id} className="loop-step is-lab" style={{ margin: 0, padding: '12px 14px' }}>
                  <div className="small-label" style={{ marginBottom: 6 }}>
                    Routine {oIdx + 1}: {item.stem}
                  </div>
                  <div className="lab-pill-row" style={{ marginTop: 6 }}>
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`lab-chip ${chosen === opt ? 'is-active' : ''}`}
                        onClick={() => {
                          if (onSound) onSound('correct');
                          setOpenPicks((prev) => ({ ...prev, [item.id]: opt }));
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {completed ? (
                    <FeedbackPanel
                      state="correct"
                      title="Great choice!"
                      message={`Your sentence: ${completed}`}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Remember Takeaway */}
        {screen.remember ? (
          <div className="loop-step is-hook" style={{ padding: '11px 14px', margin: '10px 0 0' }}>
            <p style={{ margin: 0, fontSize: 14.5, fontWeight: 800, color: 'var(--text)' }}>
              <strong>Remember:</strong> {screen.remember}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
