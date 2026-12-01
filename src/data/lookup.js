import { GLOSSARY, PHRASES } from './glossary.js';
import { VOCABULARY } from './vocabulary.js';
import { SHEET_WORDS } from './sheet.js';

const normalize = (s) => s.toLowerCase().replace(/[’‘]/g, "'");

export function lookup(word, text, start, ep) {
  const key = normalize(word);
  const hay = normalize(text);
  let phrase = null;
  for (const [chapter, en, ar] of PHRASES) {
    if (chapter && chapter !== ep) continue;
    let at = hay.indexOf(en);
    while (at !== -1 && !phrase) {
      const inside = start >= at && start < at + en.length;
      const wholeWords = !/[a-z]/.test(hay[at - 1] || '') && !/[a-z]/.test(hay[at + en.length] || '');
      if (inside && wholeWords) phrase = { en, ar };
      at = hay.indexOf(en, at + 1);
    }
    if (phrase) break;
  }
  const vocab = VOCABULARY.find((v) => v.word.toLowerCase() === key);
  const meaning = GLOSSARY.get(key) || SHEET_WORDS[key] || vocab?.ar || '';
  return { meaning, phrase };
}
