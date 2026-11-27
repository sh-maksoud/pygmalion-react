import { useCallback, useEffect, useRef, useState } from 'react';

const IDLE = { isPlayingFull: false, isPaused: false, activeParaIdx: -1, speakingLabel: '' };
const supported = () => 'speechSynthesis' in window;

function resolveUkVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === 'en-GB' && /Daniel|Arthur|Martha|Kate|Serena|Google UK/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-GB') ||
    voices.find((v) => v.lang && v.lang.startsWith('en')) ||
    voices[0] ||
    null
  );
}

export function useSpeech(showToast) {
  const [audio, setAudio] = useState(IDLE);
  const [speechRate, setRate] = useState(1.0);
  const rateRef = useRef(1.0);
  // كل عملية تشغيل لها رقم؛ أحداث التشغيل القديمة (بعد cancel) يتم تجاهلها
  const sessionRef = useRef(0);
  const episodeRef = useRef(null);

  const cancel = () => {
    sessionRef.current += 1;
    if (supported()) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    }
  };

  const stop = useCallback(() => {
    cancel();
    setAudio(IDLE);
  }, []);

  useEffect(() => {
    if (supported()) window.speechSynthesis.getVoices();
    return cancel;
  }, []);

  const createUtterance = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    const voice = resolveUkVoice();
    if (voice) utter.voice = voice;
    utter.lang = 'en-GB';
    utter.rate = rateRef.current;
    utter.pitch = 1.0;
    return utter;
  };

  const speak = (text, label = '', paraIdx = -1) => {
    if (!supported()) {
      showToast('متصفحك لا يدعم النطق الصوتي المباشر، جرب Chrome أو Safari.');
      return;
    }
    cancel();
    const session = sessionRef.current;
    const done = () => {
      if (session === sessionRef.current) setAudio(IDLE);
    };
    const utter = createUtterance(text);
    utter.onend = done;
    utter.onerror = done;
    setAudio({ ...IDLE, activeParaIdx: paraIdx, speakingLabel: label || text.slice(0, 38) });
    window.speechSynthesis.speak(utter);
  };

  const playEpisode = (episode, startIndex = 0) => {
    if (!supported()) {
      showToast('متصفحك لا يدعم النطق الصوتي.');
      return;
    }
    cancel();
    episodeRef.current = episode;
    const session = sessionRef.current;

    const step = (idx) => {
      if (session !== sessionRef.current) return;
      if (idx >= episode.paragraphs.length) {
        setAudio(IDLE);
        return;
      }
      setAudio((prev) => ({
        isPlayingFull: true,
        isPaused: prev.isPaused,
        activeParaIdx: idx,
        speakingLabel: `Episode ${episode.num} — الفقرة ${idx + 1} من ${episode.paragraphs.length}`,
      }));
      document.getElementById(`para-card-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const utter = createUtterance(episode.paragraphs[idx].en);
      utter.onend = () => step(idx + 1);
      utter.onerror = () => {
        if (session === sessionRef.current) setAudio(IDLE);
      };
      window.speechSynthesis.speak(utter);
    };

    setAudio(IDLE);
    step(startIndex);
  };

  const togglePause = () => {
    if (!supported()) return;
    if (audio.isPaused) window.speechSynthesis.resume();
    else window.speechSynthesis.pause();
    setAudio((prev) => ({ ...prev, isPaused: !prev.isPaused }));
  };

  const setSpeechRate = (rate) => {
    rateRef.current = rate;
    setRate(rate);
    if (audio.isPlayingFull && audio.activeParaIdx >= 0) {
      playEpisode(episodeRef.current, audio.activeParaIdx);
    }
  };

  return { ...audio, speechRate, speak, stop, playEpisode, togglePause, setSpeechRate };
}
