import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getAutoplayState,
  markAudioUnlocked,
  pauseCurrentAudio,
  playAudioEntry,
  resumeCurrentAudio,
  stopAllAudio,
  subscribeAudioReset,
  subscribeAutoplayState,
} from '../services/audioService.js';

/**
 * Custom audio hook matched closely to Primary 2's `useAudio.js`:
 * - Uses `isMineRef` so stopping one component never disrupts another.
 * - Stops active audio cleanly on `resetKey` change or unmount.
 * - Surfaces `voiceMode`, `activeTurn`, `errorMessage`, and `autoplayBlocked`.
 */
export function useAudio({
  muted = false,
  resetKey = '',
  autoPlay = false,
  autoPlayAudioId = '',
  autoPlayText = '',
  autoPlayTurns = null,
  autoPlayVoiceRole = 'narrator',
  autoPlayStyle = 'narration',
  onAutoPlayEnd,
} = {}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'playing' | 'paused' | 'error'
  const [progress, setProgress] = useState(0);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [activeTurn, setActiveTurn] = useState({ index: 0, total: 1, speaker: '' });
  const [voiceMode, setVoiceMode] = useState('elevenlabs-live');
  const [errorMessage, setErrorMessage] = useState('');
  const [autoplayBlocked, setAutoplayBlocked] = useState(() => getAutoplayState().autoplayBlocked);
  const isMineRef = useRef(false);

  const resetUi = useCallback(() => {
    isMineRef.current = false;
    setStatus('idle');
    setProgress(0);
  }, []);

  useEffect(() => {
    return subscribeAudioReset(() => {
      if (isMineRef.current) resetUi();
    });
  }, [resetUi]);

  useEffect(() => {
    return subscribeAutoplayState((st) => setAutoplayBlocked(st.autoplayBlocked));
  }, []);

  const stop = useCallback(() => {
    if (isMineRef.current) stopAllAudio();
    resetUi();
  }, [resetUi]);

  const pause = useCallback(() => {
    if (isMineRef.current && status === 'playing') {
      pauseCurrentAudio();
      setStatus('paused');
    }
  }, [status]);

  const resume = useCallback(() => {
    if (isMineRef.current && status === 'paused') {
      markAudioUnlocked();
      resumeCurrentAudio();
      setStatus('playing');
    }
  }, [status]);

  const play = useCallback(async (textOrOpts = '', opts = {}) => {
    if (muted) {
      setErrorMessage('Sound is muted. Turn Sound On in the top bar to listen.');
      return 'stopped';
    }

    const isObj = typeof textOrOpts === 'object' && textOrOpts !== null && !Array.isArray(textOrOpts);
    const config = isObj ? textOrOpts : { text: textOrOpts, ...opts };

    setErrorMessage('');
    setProgress(0);
    stopAllAudio();
    isMineRef.current = true;
    setStatus('loading');
    setHasPlayed(true);

    return playAudioEntry({
      ...config,
      muted,
      isUserGesture: config.isUserGesture ?? true,
      onLoading: (loading) => {
        if (!isMineRef.current) return;
        setStatus(loading ? 'loading' : 'playing');
      },
      onModeChange: (m) => {
        if (isMineRef.current) setVoiceMode(m);
      },
      onTurnChange: (index, total, speaker) => {
        if (isMineRef.current) setActiveTurn({ index, total, speaker });
      },
      onProgress: (pct) => {
        if (isMineRef.current) setProgress(pct);
      },
      onAutoplayBlocked: () => {
        if (!isMineRef.current) return;
        isMineRef.current = false;
        setStatus('idle');
        setHasPlayed(false);
        setProgress(0);
        setAutoplayBlocked(true);
      },
      onError: (msg) => {
        if (!isMineRef.current) return;
        isMineRef.current = false;
        setStatus('error');
        setErrorMessage(msg || 'Audio could not play.');
        if (config.onError) config.onError(msg);
      },
      onEnd: () => {
        if (!isMineRef.current) return;
        isMineRef.current = false;
        setStatus((prev) => (prev === 'error' ? 'error' : 'idle'));
        setProgress(100);
        if (config.onEnd) config.onEnd();
      },
    });
  }, [muted]);

  useEffect(() => {
    setHasPlayed(false);
    setErrorMessage('');
    setActiveTurn({ index: 0, total: 1, speaker: '' });
    if (isMineRef.current) stopAllAudio();
    return () => {
      if (isMineRef.current) stopAllAudio();
    };
  }, [resetKey]);

  useEffect(() => {
    if (muted && isMineRef.current) stop();
  }, [muted, stop]);

  useEffect(() => {
    if (!autoPlay || muted) return undefined;
    if (!autoPlayAudioId && !autoPlayText && !autoPlayTurns) return undefined;

    const timer = setTimeout(() => {
      play({
        audioId: autoPlayAudioId,
        text: autoPlayText,
        turns: autoPlayTurns,
        voiceRole: autoPlayVoiceRole,
        style: autoPlayStyle,
        isUserGesture: false,
        onEnd: onAutoPlayEnd,
      });
    }, 90);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, muted, resetKey, autoPlayAudioId, autoPlayText]);

  return {
    status,
    isLoading: status === 'loading',
    isPlaying: status === 'playing',
    isPaused: status === 'paused',
    hasPlayed,
    progress,
    activeTurn,
    voiceMode,
    errorMessage,
    autoplayBlocked,
    play,
    pause,
    resume,
    stop,
  };
}
