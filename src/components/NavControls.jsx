import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context.js';
import { EPISODES } from '../data/episodes.js';

// شريط ثابت أعلى الصفحة: رجوع + اختيار الفصل
export function ChapterBar() {
  const { mainTab, selectedEp, selectEpisode, canGoBack, goBack } = useApp();
  const active = mainTab === 'episodes' ? selectedEp : 0;
  const barRef = useRef(null);

  useEffect(() => {
    const save = () => document.documentElement.style.setProperty('--bar-h', `${barRef.current.offsetHeight}px`);
    const observer = new ResizeObserver(save);
    observer.observe(barRef.current);
    save();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = document.querySelector('.chapter-chips .on');
    if (el) el.parentElement.scrollTo({ left: el.offsetLeft - el.parentElement.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="chapter-bar" ref={barRef}>
      <div className="chapter-bar-inner">
        <button className="bar-btn back" onClick={goBack} disabled={!canGoBack}>→ رجوع</button>
        <select value={active} onChange={(e) => selectEpisode(Number(e.target.value))} aria-label="اختيار الفصل">
          <option value={0} disabled>📚 اختر الفصل</option>
          {EPISODES.map((e) => (
            <option key={e.num} value={e.num}>{e.titleEn}</option>
          ))}
        </select>
        <div className="chapter-chips" dir="ltr">
          {EPISODES.map((e) => (
            <button key={e.num} className={active === e.num ? 'on' : ''} onClick={() => selectEpisode(e.num)} title={e.titleEn}>
              {e.num}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ScrollTopButton() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!show) return null;
  return (
    <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="الرجوع لأعلى" title="لأعلى">
      ↑
    </button>
  );
}
