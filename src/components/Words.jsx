import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../context.js';
import { lookup } from '../data/lookup.js';

const WordContext = createContext(null);
const HELPERS = /^(a|an|the|of|on|at|in|to|any|me|her|my)$/i;

// نافذة واحدة مشتركة تظهر عند الوقوف على أي كلمة أو لمسها
export function WordPopoverProvider({ children }) {
  const { speech, mainTab, selectedEp, epSubTab } = useApp();
  const [info, setInfo] = useState(null);
  const timer = useRef(null);

  const clear = () => clearTimeout(timer.current);
  const close = () => { clear(); setInfo(null); };
  const closeSoon = () => { clear(); timer.current = setTimeout(() => setInfo(null), 350); };
  const open = (data, delay = 0) => {
    clear();
    if (delay) timer.current = setTimeout(() => setInfo(data), delay);
    else setInfo(data);
  };

  useEffect(close, [mainTab, selectedEp, epSubTab]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close();
    const onDown = (e) => !e.target.closest('.word-pop, .w') && close();
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('scroll', close, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', close);
    };
  }, []);

  let pop = null;
  if (info) {
    const width = Math.min(290, window.innerWidth - 24);
    const left = Math.max(12, Math.min(info.rect.left + info.rect.width / 2 - width / 2, window.innerWidth - width - 12));
    const above = info.rect.bottom + 230 > window.innerHeight && info.rect.top > 230;
    const style = above
      ? { left, width, bottom: window.innerHeight - info.rect.top + 6 }
      : { left, width, top: info.rect.bottom + 6 };
    pop = createPortal(
      <div className="word-pop" style={style} onPointerEnter={clear} onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()} role="dialog">
        <div className="word-pop-head" dir="ltr">
          <strong>{info.word}</strong>
          <button onClick={() => speech.sayWord(info.word)}>{speech.wordPlaying === info.word ? '⏹️' : '🔊'}</button>
        </div>
        <div className="word-pop-ar">{info.meaning || 'لا توجد ترجمة لهذه الكلمة'}</div>
      </div>,
      document.body,
    );
  }

  return (
    <WordContext.Provider value={{ open, close, closeSoon, clear }}>
      {children}
      {pop}
    </WordContext.Provider>
  );
}

export default function Words({ text, ep = 0 }) {
  const pop = useContext(WordContext);
  const { speech } = useApp();
  const tokens = text.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/);
  let offset = 0;

  return tokens.map((token, i) => {
    const start = offset;
    offset += token.length;
    if (i % 2 === 0) return token;
    const data = (el) => {
      const { meaning, phrase } = lookup(token, text, start, ep);
      const usePhrase = phrase && !HELPERS.test(token);
      return { word: token, meaning: usePhrase ? phrase.ar : meaning, rect: el.getBoundingClientRect() };
    };
    return (
      <span
        key={i}
        className="w"
        tabIndex={0}
        onPointerEnter={(e) => e.pointerType === 'mouse' && pop.open(data(e.currentTarget), 220)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && pop.closeSoon()}
        onClick={(e) => { e.stopPropagation(); pop.open(data(e.currentTarget)); speech.sayWord(token); }}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.click()}
      >
        {token}
      </span>
    );
  });
}
