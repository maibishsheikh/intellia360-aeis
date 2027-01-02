import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mic, Play, RotateCcw, Square, Volume2, AlertCircle } from 'lucide-react';
import { playAudioEntry, stopAllAudio } from '../../services/audioService.js';

/**
 * Genuine Browser Voice Recording & Oral Practice Component:
 * - Requests microphone permission ONLY when student clicks "Start Recording".
 * - Records audio locally via MediaRecorder (never uploaded to any server).
 * - Supports Start Recording, Stop Recording, Replay Recording, and Try Again.
 * - Optionally displays a gentle SpeechRecognition transcript preview (honestly
 *   labeled as a rough helper, never claimed as certified pronunciation scoring).
 * - Provides a friendly text-based speaking alternative if microphone access is
 *   denied or unavailable.
 */
export default function SpeakingRecorder({
  promptText = '',
  modelText = '',
  sampleAnswer = '',
  voiceStyle = 'pronunciation',
  rate = 0.88,
  muted = false,
  accentColor = '#0F766E',
  onCompleted,
  resetTrigger = 0,
}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'recording' | 'recorded' | 'denied' | 'unsupported'
  const [errorMsg, setErrorMsg] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [typedAlt, setTypedAlt] = useState('');
  const [checkedModel, setCheckedModel] = useState(false);

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const recognitionRef = useRef(null);
  const playbackRef = useRef(null);

  const cleanupMedia = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch { /* ignore */ }
      recognitionRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try { recorderRef.current.stop(); } catch { /* ignore */ }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cleanupMedia();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    cleanupMedia();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl('');
    setStatus('idle');
    setErrorMsg('');
    setSeconds(0);
    setTranscript('');
    setTypedAlt('');
    setCheckedModel(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetTrigger]);

  const handlePlayModel = () => {
    setCheckedModel(true);
    playAudioEntry({
      text: modelText || promptText,
      style: voiceStyle,
      rate,
      muted,
      isUserGesture: true,
    });
  };

  const handleStartRecording = async () => {
    stopAllAudio();
    setErrorMsg('');
    setTranscript('');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setStatus('unsupported');
      setErrorMsg('Your browser does not support microphone recording here. You can practise aloud and use the text option below.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const mr = new MediaRecorder(stream);
      recorderRef.current = mr;

      mr.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        setStatus('recorded');
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
          streamRef.current = null;
        }
        onCompleted && onCompleted({ method: 'recording', transcript });
      };

      // Optional rough SpeechRecognition helper (strictly informational)
      const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
      if (SR) {
        try {
          const rec = new SR();
          rec.lang = 'en-GB';
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (e) => {
            let txt = '';
            for (let i = 0; i < e.results.length; i += 1) {
              txt += e.results[i][0].transcript + ' ';
            }
            setTranscript(txt.trim());
          };
          rec.onerror = () => {};
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Optional helper only
        }
      }

      mr.start();
      setStatus('recording');
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch (err) {
      cleanupMedia();
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setStatus('denied');
        setErrorMsg('Microphone permission was denied. No problem — say your answer out loud and use the text practice box below!');
      } else {
        setStatus('unsupported');
        setErrorMsg('No microphone could be accessed right now. You can still read aloud and type your response below.');
      }
    }
  };

  const handleStopRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch { /* ignore */ }
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
  };

  const handleReplayRecording = () => {
    stopAllAudio();
    if (playbackRef.current && audioUrl) {
      playbackRef.current.currentTime = 0;
      playbackRef.current.play().catch(() => {});
    }
  };

  const handleReset = () => {
    cleanupMedia();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl('');
    setStatus('idle');
    setSeconds(0);
    setTranscript('');
  };

  const handleSubmitTyped = () => {
    if (!typedAlt.trim()) return;
    onCompleted && onCompleted({ method: 'text', text: typedAlt.trim() });
  };

  return (
    <div className="recorder-card" style={{ borderColor: `${accentColor}55` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ fontWeight: 800, fontSize: 15, color: accentColor, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Mic size={17} /> Speak Aloud &amp; Record (Stays on Your Device)
        </div>
        {status === 'recording' && (
          <span style={{ color: '#dc2626', fontWeight: 800, fontSize: 13.5 }}>
            ● Recording... {seconds}s
          </span>
        )}
      </div>

      <p style={{ fontSize: 14, color: 'var(--color-muted)', margin: 0 }}>
        We ask for your microphone only when you press <strong>Start Recording</strong>. Your voice stays safely inside your browser and is never uploaded.
      </p>

      {/* Model Answer / Prompt Display */}
      {(modelText || promptText) && (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 14,
            background: '#ffffff',
            border: `2px solid ${accentColor}35`,
            fontSize: 17,
            fontWeight: 700,
            color: 'var(--color-ink)',
            lineHeight: 1.45,
          }}
        >
          “{modelText || promptText}”
        </div>
      )}

      {/* Primary Controls */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <button
          type="button"
          className="btn-outline"
          disabled={muted}
          onClick={handlePlayModel}
          style={{ minHeight: 44, padding: '6px 14px', fontSize: 14, borderColor: accentColor, color: accentColor }}
        >
          <Volume2 size={16} /> {checkedModel ? 'Listen Again' : 'Hear Model Voice'}
        </button>

        {status !== 'recording' ? (
          <button
            type="button"
            className="btn-teal"
            onClick={handleStartRecording}
            style={{ minHeight: 44, padding: '6px 16px', fontSize: 14.5, background: accentColor, boxShadow: 'none' }}
          >
            <Mic size={16} /> {status === 'recorded' ? 'Try Again' : 'Start Recording'}
          </button>
        ) : (
          <button
            type="button"
            className="btn-teal record-btn-live"
            onClick={handleStopRecording}
            style={{ minHeight: 44, padding: '6px 16px', fontSize: 14.5, boxShadow: 'none' }}
          >
            <Square size={14} fill="currentColor" /> Stop Recording
          </button>
        )}

        {status === 'recorded' && audioUrl && (
          <>
            <button
              type="button"
              className="btn-outline"
              onClick={handleReplayRecording}
              style={{ minHeight: 44, padding: '6px 14px', fontSize: 14, borderColor: '#1b7f3b', color: '#1b7f3b' }}
            >
              <Play size={15} fill="currentColor" /> Replay My Voice
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={handleReset}
              style={{ minHeight: 44, padding: '6px 12px', fontSize: 13.5 }}
            >
              <RotateCcw size={14} /> Clear
            </button>
            <audio ref={playbackRef} src={audioUrl} style={{ display: 'none' }} />
          </>
        )}
      </div>

      {status === 'recorded' && (
        <div className="feedback-panel is-success" style={{ marginTop: 0 }}>
          <CheckCircle2 size={20} color="#1b7f3b" style={{ flexShrink: 0 }} />
          <div style={{ fontSize: 14.5 }}>
            <strong>Great speaking!</strong> Tap <em>Replay My Voice</em> to listen to how clearly and confidently you spoke!
            {transcript && (
              <div style={{ marginTop: 4, fontSize: 13.5, color: '#14532d' }}>
                <em>Rough speech preview (not a pronunciation grade):</em> “{transcript}”
              </div>
            )}
          </div>
        </div>
      )}

      {(status === 'denied' || status === 'unsupported') && (
        <div className="feedback-panel is-retry" style={{ marginTop: 0 }}>
          <AlertCircle size={19} color="#b45309" style={{ flexShrink: 0 }} />
          <div style={{ fontSize: 14 }}>{errorMsg}</div>
        </div>
      )}

      {/* Always-available text-based alternative */}
      <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: 10 }}>
        <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, color: 'var(--color-muted)', marginBottom: 6 }}>
          No microphone? Say it aloud first, then type your spoken answer here:
        </label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            type="text"
            value={typedAlt}
            onChange={(e) => setTypedAlt(e.target.value)}
            placeholder={sampleAnswer ? `Example: ${sampleAnswer}` : 'Type what you said aloud...'}
            style={{
              flex: 1,
              minWidth: 200,
              minHeight: 44,
              padding: '8px 12px',
              borderRadius: 12,
              border: '2px solid var(--color-line)',
              fontSize: 15,
              background: '#fff',
            }}
          />
          <button
            type="button"
            className="btn-outline"
            disabled={!typedAlt.trim()}
            onClick={handleSubmitTyped}
            style={{ minHeight: 44, fontSize: 14, borderColor: accentColor, color: accentColor }}
          >
            <CheckCircle2 size={15} /> I Practised This!
          </button>
        </div>
      </div>
    </div>
  );
}
