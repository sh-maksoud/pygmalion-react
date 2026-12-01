import { useCallback, useEffect, useRef, useState } from 'react';
import { splitParts } from '../video/script.js';

const IDLE = { isPlaying: false, isPlayingFull: false, isPaused: false, activeParaIdx: -1, partIdx: -1, isQuote: false, speakingLabel: '', source: '' };
const supported = () => 'speechSynthesis' in window;
const VOICE_KEY = 'pygmalion_voice';
export const DEFAULT_RATE = 0.8; // هادئ ومناسب للصف الخامس

const FEMALE = /sonia|libby|maisie|serena|martha|kate|hazel|susan|female|samantha|zira/i;
const MALE = /ryan|thomas|daniel|arthur|george|\bmale\b|david|mark/i;

// الأصوات الطبيعية أولاً، ثم البريطانية
function score(v) {
  let s = 0;
  if (v.lang?.replace('_', '-') === 'en-GB') s += 40;
  if (/natural|neural/i.test(v.name)) s += 30;
  if (/sonia|libby/i.test(v.name)) s += 12;
  if (/google uk english female/i.test(v.name)) s += 10;
  if (FEMALE.test(v.name)) s += 5;
  return s;
}

const englishVoices = () =>
  window.speechSynthesis.getVoices().filter((v) => v.lang?.startsWith('en')).sort((a, b) => score(b) - score(a));

export function useSpeech(showToast) {
  const [audio, setAudio] = useState(IDLE);
  const [speechRate, setRate] = useState(DEFAULT_RATE);
  const [voices, setVoices] = useState([]);
  const [voiceName, setVoice] = useState(() => {
    try { return localStorage.getItem(VOICE_KEY) || ''; } catch { return ''; }
  });
  const [wordPlaying, setWordPlaying] = useState('');
  const rateRef = useRef(DEFAULT_RATE);
  const voiceRef = useRef(voiceName);
  const sessionRef = useRef(0); // أحداث التشغيل القديمة يتم تجاهلها
  const queueRef = useRef(null); // { items, pos, meta, onDone }
  const utterRef = useRef(null); // مرجع يمنع المتصفح من حذف المقطع قبل انتهائه
  voiceRef.current = voiceName;

  const cancel = () => {
    sessionRef.current += 1;
    if (supported()) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();
    }
  };

  const stop = useCallback(() => {
    cancel();
    queueRef.current = null;
    setWordPlaying('');
    setAudio(IDLE);
  }, []);

  useEffect(() => {
    if (!supported()) return undefined;
    const load = () => setVoices(englishVoices());
    load();
    window.speechSynthesis.addEventListener?.('voiceschanged', load);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', load);
      cancel();
    };
  }, []);

  const createUtterance = (text, role) => {
    const utter = new SpeechSynthesisUtterance(text);
    const list = englishVoices();
    const narrator = list.find((v) => v.name === voiceRef.current) || list[0];
    let voice = narrator;
    let pitch = 1.04;
    if (role) {
      const wanted = role.male ? MALE : FEMALE;
      const match = list.find((v) => wanted.test(v.name) && score(v) >= 30);
      if (match) voice = match;
      // إن لم يوجد صوت رجالي يتم تمييز الشخصية بدرجة الصوت
      pitch = role.male && !match ? Math.min(role.pitch, 0.8) : role.pitch;
    }
    if (voice) utter.voice = voice;
    utter.lang = voice?.lang || 'en-GB';
    utter.rate = rateRef.current;
    utter.pitch = pitch;
    utterRef.current = utter;
    return utter;
  };

  // تشغيل قائمة من الجمل القصيرة، فيمكن الإيقاف المؤقت والاستئناف من نفس الجملة
  const playFrom = (pos) => {
    const q = queueRef.current;
    if (!q) return;
    cancel();
    const session = sessionRef.current;
    const step = (i) => {
      if (session !== sessionRef.current) return;
      if (i >= q.items.length) {
        queueRef.current = null;
        setAudio(IDLE);
        q.onDone?.();
        return;
      }
      q.pos = i;
      const item = q.items[i];
      setAudio({
        isPlaying: true, isPlayingFull: q.full, isPaused: false, source: q.source,
        activeParaIdx: item.paraIdx, partIdx: item.partIdx, isQuote: !!item.role,
        speakingLabel: q.label(item),
      });
      const utter = createUtterance(item.text, item.role);
      utter.onend = () => step(i + 1);
      utter.onerror = () => {
        if (session === sessionRef.current) stop();
      };
      window.speechSynthesis.speak(utter);
    };
    setWordPlaying('');
    step(pos);
  };

  const start = (queue) => {
    if (!supported()) {
      showToast('متصفحك لا يدعم النطق الصوتي، جرّبي Microsoft Edge أو Chrome.');
      return;
    }
    queueRef.current = { pos: 0, ...queue };
    playFrom(0);
  };

  const toItems = (text, paraIdx, role) => splitParts(text, role).map((p, partIdx) => ({ ...p, paraIdx, partIdx }));

  const speak = (text, label = '', paraIdx = -1, opts = {}) => {
    // الضغط على الزر نفسه مرة أخرى يوقف الصوت
    if (!opts.source && audio.isPlaying && audio.source === (label || text)) {
      stop();
      return;
    }
    start({
      items: toItems(text, paraIdx, opts.role),
      full: false,
      source: opts.source || label || text,
      label: () => label || text.slice(0, 38),
      onDone: opts.onDone,
    });
  };

  const playEpisode = (episode, startIndex = 0, opts = {}) =>
    start({
      items: episode.paragraphs.slice(startIndex).flatMap((p, i) => toItems(p.en, startIndex + i, opts.roleFor?.(startIndex + i))),
      full: true,
      source: opts.source || `episode-${episode.num}`,
      label: (item) => `الفصل ${episode.num} — الفقرة ${item.paraIdx + 1} من ${episode.paragraphs.length}`,
      onDone: opts.onDone,
    });

  const pause = () => {
    if (!queueRef.current) return;
    cancel();
    setWordPlaying('');
    setAudio((a) => ({ ...a, isPaused: true }));
  };

  const togglePause = () => {
    if (!queueRef.current) return;
    if (audio.isPaused) playFrom(queueRef.current.pos);
    else pause();
  };

  // نطق كلمة واحدة دون فقدان موضع القراءة
  const sayWord = (word) => {
    if (!supported()) return;
    const wasPlaying = wordPlaying === word;
    if (queueRef.current) pause();
    cancel();
    if (wasPlaying) {
      setWordPlaying('');
      return;
    }
    const session = sessionRef.current;
    const utter = createUtterance(word);
    utter.rate = Math.min(rateRef.current, 0.75);
    utter.onend = utter.onerror = () => {
      if (session === sessionRef.current) setWordPlaying('');
    };
    setWordPlaying(word);
    window.speechSynthesis.speak(utter);
  };

  const replayIfActive = () => {
    if (queueRef.current && !audio.isPaused) playFrom(queueRef.current.pos);
  };

  const setSpeechRate = (rate) => {
    rateRef.current = rate;
    setRate(rate);
    replayIfActive();
  };

  const setVoiceName = (name) => {
    voiceRef.current = name;
    setVoice(name);
    try { localStorage.setItem(VOICE_KEY, name); } catch { /* التخزين غير متاح */ }
    replayIfActive();
  };

  return {
    ...audio, speechRate, voices, voiceName, wordPlaying,
    speak, stop, pause, playEpisode, togglePause, sayWord, setSpeechRate, setVoiceName,
  };
}
