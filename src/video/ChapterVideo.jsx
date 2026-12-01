import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context.js';
import Words from '../components/Words.jsx';
import VoiceControls from '../components/VoiceControls.jsx';
import Stage from './Stage.jsx';
import { CAST } from './cast.js';
import { EFFECTS, SCENES } from './scenes.js';
import { buildTimeline, splitParts } from './script.js';

export default function ChapterVideo({ episode: ep }) {
  const { speech, selectEpisode } = useApp();
  const scene = SCENES[ep.num];
  const timeline = useMemo(() => buildTimeline(ep, scene), [ep, scene]);
  const [index, setIndex] = useState(0);
  const [showEn, setShowEn] = useState(true);
  const [showAr, setShowAr] = useState(true);
  const boxRef = useRef(null);

  const source = `video-${ep.num}`;
  const mine = speech.source === source && speech.isPlaying;
  const playing = mine && !speech.isPaused;
  const total = ep.paragraphs.length;

  useEffect(() => {
    if (mine) setIndex(speech.activeParaIdx);
  }, [mine, speech.activeParaIdx]);

  const roleFor = (i) => {
    const id = timeline[i].speaker;
    return CAST[id] ? { male: CAST[id].male, pitch: CAST[id].pitch } : undefined;
  };
  const playAt = (i) => speech.playEpisode(ep, i, { source, roleFor, onDone: () => setIndex(0) });
  const toggle = () => (mine ? speech.togglePause() : playAt(index));
  const jump = (i) => {
    const next = Math.max(0, Math.min(total - 1, i));
    const wasPlaying = playing;
    speech.stop();
    setIndex(next);
    if (wasPlaying) playAt(next);
  };
  const stopAll = () => { speech.stop(); setIndex(0); };
  const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : boxRef.current?.requestFullscreen?.());

  const paragraph = ep.paragraphs[index];
  const { speaker, cast } = timeline[index];
  const parts = splitParts(paragraph.en, speaker ? {} : undefined);
  const speakerName = speaker === 'all' ? 'الجميع' : CAST[speaker]?.ar;
  const talking = playing && speech.isQuote;

  return (
    <div className="space-y-3 fade-in">
      <div className="video-box card-box" ref={boxRef}>
        <div className="video-screen">
          <Stage bg={scene.bg} look={scene.eliza} cast={cast} speaker={speech.isQuote || !mine ? speaker : null} talking={talking} title={ep.titleEn} effect={EFFECTS[ep.num]?.[index]} effectKey={index} />
          <div className="video-title" dir="ltr">{ep.titleEn}</div>
          {!playing && (
            <button className="video-play" onClick={toggle} aria-label="تشغيل">▶</button>
          )}
          {showEn && (
            <div className="video-caption" dir="ltr" aria-live="off">
              {mine && speaker && speech.isQuote && <b>{speaker === 'all' ? 'All' : CAST[speaker].en}: </b>}
              <Words text={(mine && parts[speech.partIdx]?.text) || parts[0].text} ep={ep.num} contextAr={paragraph.ar} />
            </div>
          )}
        </div>

        <div className="video-controls" dir="ltr">
          <button onClick={toggle}>{playing ? '⏸️' : '▶️'}</button>
          <button onClick={stopAll} title="إيقاف">⏹️</button>
          <button onClick={() => jump(index - 1)} disabled={index === 0} title="الفقرة السابقة">⏮️</button>
          <button onClick={() => jump(index + 1)} disabled={index === total - 1} title="الفقرة التالية">⏭️</button>
          <input type="range" min="0" max={total - 1} value={index} onChange={(e) => jump(Number(e.target.value))} aria-label="موضع الفيديو" />
          <span className="video-count">{index + 1} / {total}</span>
          <button onClick={fullscreen} title="ملء الشاشة">⛶</button>
        </div>

        <div className="video-subs">
          <div className="video-speaker">🎙️ {speakerName || 'الراوي'}</div>
          {showEn && (
            <p dir="ltr" className="font-en video-en">
              <Words text={paragraph.en} ep={ep.num} contextAr={paragraph.ar} />
            </p>
          )}
          {showAr && <p className="video-ar">{paragraph.ar}</p>}
        </div>
      </div>

      <div className="card-box p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button className={`sub-toggle ${showEn ? 'on' : ''}`} onClick={() => setShowEn((v) => !v)}>النص الإنجليزي</button>
          <button className={`sub-toggle ${showAr ? 'on' : ''}`} onClick={() => setShowAr((v) => !v)}>الترجمة العربية</button>
        </div>
        <VoiceControls />
      </div>

      <div className="card-box p-3.5 flex items-center justify-between gap-3">
        {ep.num > 1 ? <button className="px-4 py-2.5 rounded-xl soft-box text-xs font-bold" onClick={() => selectEpisode(ep.num - 1)}>→ الفصل السابق</button> : <span />}
        {ep.num < 13 ? <button className="px-4 py-2.5 rounded-xl bg-burgundy text-white text-xs font-bold" onClick={() => selectEpisode(ep.num + 1)}>الفصل التالي ←</button> : <span />}
      </div>
    </div>
  );
}
