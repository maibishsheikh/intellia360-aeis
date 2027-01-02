import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Lightbulb, Trophy } from 'lucide-react';
import { FINALE_CHALLENGE } from '../../data/finale.js';
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer.jsx';
import FeedbackPanel from '../../components/FeedbackPanel.jsx';
import { OwlCompanionBar } from '../../components/OwlMascot/OwlMascot.jsx';
import {
  ArrangeOrderWidget,
  ChoiceWidget,
  SpeakingRecordWidget,
} from '../../components/Games/ActivityWidgets.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';
import { stopAllAudio } from '../../services/audioService.js';
import SmoothImage from '../../components/SmoothImage.jsx';

export default function FinalChallenge({ finaleState, muted, onMarkStageSolved, onBackToLessons, onOpenRewards }) {
  const stages = FINALE_CHALLENGE.stages;
  const solvedMap = finaleState?.stagesSolved || {};
  const [stageIdx, setStageIdx] = useState(0);
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  const cur = stages[stageIdx] || stages[0];
  const solvedCount = stages.filter((s) => Boolean(solvedMap[s.id])).length;
  const allDone = solvedCount === stages.length;
  const isCurSolved = Boolean(solvedMap[cur.id]) || status === 'correct';

  const goStage = (idx) => {
    stopAllAudio();
    setStageIdx(idx);
    setStatus(null);
    setShowHint(false);
    setResetTick((n) => n + 1);
  };

  const handleSuccess = () => {
    setStatus('correct');
    onMarkStageSolved(cur.id, stages.length);
    if (solvedCount + 1 >= stages.length) {
      try { confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } }); } catch { /* ignore */ }
    }
  };

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="learn-card">
        <div className="card-hero-band" style={{ padding: '20px 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: '#ffc83d', textTransform: 'uppercase' }}>
            <Compass size={14} /> {FINALE_CHALLENGE.subtitle}
          </div>
          <h1 className="screen-title" style={{ marginTop: 4 }}>{FINALE_CHALLENGE.title}</h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.92)', marginTop: 6 }}>{FINALE_CHALLENGE.description}</p>
        </div>

        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontWeight: 800, fontSize: 14 }}>
            <span>Mission Progress: {solvedCount} / {stages.length} Stages Complete</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {stages.map((st, idx) => (
                <button
                  key={st.id}
                  type="button"
                  className="btn-outline"
                  onClick={() => goStage(idx)}
                  style={{
                    minHeight: 36,
                    padding: '3px 11px',
                    fontSize: 13,
                    borderColor: idx === stageIdx ? '#d97706' : solvedMap[st.id] ? '#86efac' : undefined,
                    background: idx === stageIdx ? '#d97706' : solvedMap[st.id] ? '#ecfdf5' : '#fff',
                    color: idx === stageIdx ? '#fff' : solvedMap[st.id] ? '#1b7f3b' : undefined,
                  }}
                >
                  {st.num} {solvedMap[st.id] ? '✓' : ''}
                </button>
              ))}
            </div>
          </div>
          <ProgressBar value={Math.round((solvedCount / stages.length) * 100)} color="#d97706" />
        </div>
      </div>

      <OwlCompanionBar
        mood={allDone || isCurSolved ? 'celebrating' : status === 'retry' ? 'encouraging' : 'excited'}
        message={
          allDone
            ? 'HOORAY! You conquered The Great English Communication Adventure! Check out your Grand Champion badge!'
            : isCurSolved
            ? cur.explanation
            : cur.prompt
        }
        muted={muted}
        resetKey={`finale-${cur.id}`}
        accentColor="#d97706"
      />

      <div className="game-stage-card" style={{ borderColor: '#fcd34d' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#b45309', textTransform: 'uppercase' }}>
              {cur.skillTag}
            </div>
            <h2 style={{ fontSize: 21, fontWeight: 800 }}>{cur.title}</h2>
          </div>
          {cur.hint && (
            <button type="button" className="btn-outline" onClick={() => setShowHint((v) => !v)} style={{ minHeight: 38, fontSize: 13.5 }}>
              <Lightbulb size={15} color="#b45309" /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}
        </div>

        <p style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{cur.prompt}</p>

        {cur.image && (
          <div style={{ width: '100%', maxWidth: 540, aspectRatio: '16 / 9', borderRadius: 16, overflow: 'hidden', border: '2px solid #fde68a', background: '#ede9fe' }}>
            <SmoothImage
              src={cur.image}
              alt={cur.title}
              loading="lazy"
              decoding="async"
              objectPosition="center 35%"
            />
          </div>
        )}

        {cur.audioScript && cur.type !== 'speaking-record' && (
          <AudioPlayer
            label={cur.audioLabel || 'Listen to Mission Clue'}
            text={cur.audioScript}
            voiceRole={cur.voiceRole || 'narrator'}
            style={cur.style || 'narration'}
            muted={muted}
            accentColor="#d97706"
          />
        )}

        {showHint && <FeedbackPanel status="hint" hint={cur.hint} />}

        {(cur.type === 'listen-select' || cur.type === 'multiple-choice') && (
          <ChoiceWidget
            key={`${cur.id}-${resetTick}`}
            activity={cur}
            solved={isCurSolved}
            accentColor="#d97706"
            onSuccess={handleSuccess}
            onRetry={() => setStatus('retry')}
          />
        )}

        {cur.type === 'arrange-order' && (
          <ArrangeOrderWidget
            key={`${cur.id}-${resetTick}`}
            activity={cur}
            solved={isCurSolved}
            accentColor="#d97706"
            onSuccess={handleSuccess}
            onRetry={() => setStatus('retry')}
          />
        )}

        {cur.type === 'speaking-record' && (
          <SpeakingRecordWidget
            key={`${cur.id}-${resetTick}`}
            activity={cur}
            muted={muted}
            accentColor="#0F766E"
            resetTrigger={resetTick}
            onSuccess={handleSuccess}
          />
        )}

        {isCurSolved && cur.type !== 'speaking-record' && (
          <FeedbackPanel status="correct" title="Mission Complete!" message={cur.explanation} />
        )}
        {status === 'retry' && !isCurSolved && (
          <FeedbackPanel status="retry" message="Good try! Listen closely or check the hint and try again." />
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 10, borderTop: '1px solid var(--color-line)' }}>
          <button type="button" className="btn-outline" disabled={stageIdx === 0} onClick={() => goStage(stageIdx - 1)}>
            <ArrowLeft size={16} /> Previous
          </button>

          {stageIdx + 1 < stages.length ? (
            <button type="button" className="btn-main" onClick={() => goStage(stageIdx + 1)} style={{ background: '#d97706', boxShadow: 'none' }}>
              Next Mission <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn-main" onClick={onOpenRewards} style={{ background: '#0f766e', boxShadow: 'none' }}>
              <Trophy size={16} /> View Badges &amp; Certificate
            </button>
          )}
        </div>
      </div>

      {allDone && (
        <div
          className="learn-card"
          style={{
            padding: 20,
            background: 'linear-gradient(135deg, #ecfdf5 0%, #fef3c7 100%)',
            borderColor: '#86efac',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <CheckCircle2 size={30} color="#1b7f3b" />
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: '#14532d' }}>
                Grand Communication Champion Unlocked!
              </div>
              <div style={{ fontSize: 14, color: '#166534' }}>You completed all 5 final adventure stages!</div>
            </div>
          </div>
          <button type="button" className="btn-outline" onClick={onBackToLessons}>Back to Lessons</button>
        </div>
      )}
    </div>
  );
}
