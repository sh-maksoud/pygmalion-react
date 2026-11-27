import { useApp } from '../context.js';
import { EPISODES } from '../data/episodes.js';
import { VOCABULARY } from '../data/vocabulary.js';

export default function VocabularyTab() {
  const { vocab, setVocab, speech } = useApp();
  const update = (patch) => setVocab((v) => ({ ...v, ...patch }));

  const query = vocab.search.trim().toLowerCase();
  const filtered = VOCABULARY.filter(
    (v) =>
      (vocab.filterEp === 'all' || v.ep === Number(vocab.filterEp)) &&
      (!query || v.word.toLowerCase().includes(query) || v.ar.includes(query) || v.defEn.toLowerCase().includes(query)),
  );

  const count = filtered.length;
  const index = count ? vocab.index % count : 0;
  const card = filtered[index];
  const move = (step) => update({ index: (index + step + count) % count, flipped: false });
  const modeClass = (mode) => (vocab.mode === mode ? 'bg-burgundy text-white border-burgundy' : 'soft-box');

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-6 bg-gradient-to-l from-burgundy to-burgundyDark text-white">
        <h2 className="text-2xl font-display font-bold" dir="ltr">Complete Word List &amp; Pronunciation Studio</h2>
        <p className="text-sm text-amber-100 mt-1">
          قاموس مفردات مسرحية بيجماليون الكامل (جميع الحلقات 1–13) مع النطق البريطاني الصوتي للكلمة والمثال، وبطاقات الحفظ التفاعلية.
        </p>
      </div>

      <div className="card-box p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => update({ mode: 'list' })} className={`px-4 py-2 rounded-xl text-xs font-extrabold border ${modeClass('list')}`}>
            📋 قائمة القاموس ({count})
          </button>
          <button onClick={() => update({ mode: 'flashcards', index: 0, flipped: false })} className={`px-4 py-2 rounded-xl text-xs font-extrabold border ${modeClass('flashcards')}`}>
            🗂️ بطاقات الحفظ (Flashcards)
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={vocab.filterEp}
            onChange={(e) => update({ filterEp: e.target.value, index: 0, flipped: false })}
            className="px-3 py-2 rounded-xl soft-box text-xs font-bold"
          >
            <option value="all">كل الحلقات (1–13)</option>
            {EPISODES.map((e) => (
              <option key={e.num} value={e.num}>الحلقة {e.num}: {e.titleAr}</option>
            ))}
          </select>
          <input
            type="text"
            value={vocab.search}
            onChange={(e) => update({ search: e.target.value, index: 0, flipped: false })}
            placeholder="ابحث بالإنجليزية أو العربية..."
            aria-label="البحث في القاموس"
            className="px-3.5 py-2 rounded-xl soft-box text-xs w-52 focus:outline-none focus:border-royalGold"
          />
        </div>
      </div>

      {vocab.mode === 'flashcards' && count > 0 ? (
        <div className="card-box p-8 max-w-xl mx-auto text-center space-y-5">
          <div className="text-xs font-bold opacity-75">بطاقة {index + 1} من {count} (الحلقة {card.ep})</div>
          <div
            role="button"
            tabIndex={0}
            onClick={() => update({ flipped: !vocab.flipped })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                update({ flipped: !vocab.flipped });
              }
            }}
            className="cursor-pointer p-8 rounded-2xl border-2 border-royalGold bg-goldSoft/40 dark:bg-stone-900 min-h-[210px] flex flex-col items-center justify-center space-y-3 transition hover:scale-[1.01]"
          >
            {!vocab.flipped ? (
              <>
                <span className="text-xs font-en uppercase tracking-wider opacity-70">({card.pos})</span>
                <div className="font-display font-bold text-3xl text-burgundy dark:text-amber-300" dir="ltr">{card.word}</div>
                <p className="text-xs opacity-75">اضغط على البطاقة لإظهار المعنى العربي والمثال</p>
              </>
            ) : (
              <>
                <div className="font-extrabold text-2xl text-emerald-700 dark:text-emerald-300">{card.ar}</div>
                <div className="font-en text-sm" dir="ltr">{card.defEn}</div>
                <div className="font-en text-xs italic opacity-80 pt-2 border-t border-stone-300 dark:border-stone-700" dir="ltr">&quot;{card.exEn}&quot;</div>
              </>
            )}
          </div>
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => move(-1)} className="px-4 py-2.5 rounded-xl soft-box text-xs font-bold">→ السابقة</button>
            <button onClick={() => speech.speak(`${card.word}. ${card.exEn}`, card.word)} className="px-5 py-2.5 rounded-xl bg-burgundy text-white text-xs font-bold">🔊 استمع للنطق</button>
            <button onClick={() => move(1)} className="px-4 py-2.5 rounded-xl soft-box text-xs font-bold">التالية ←</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v) => (
            <div key={`${v.ep}-${v.word}`} className="card-box p-4 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div dir="ltr">
                    <span className="font-en font-bold text-lg text-burgundy dark:text-amber-300">{v.word}</span>{' '}
                    <span className="text-xs font-en opacity-70 ml-1">({v.pos})</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-goldSoft dark:bg-stone-800 text-[11px] font-bold">درس {v.ep}</span>
                </div>
                <div className="font-extrabold text-base mt-1">{v.ar}</div>
                <p className="font-en text-xs opacity-80 mt-1" dir="ltr">{v.defEn}</p>
                <p className="font-en text-xs italic text-stone-600 dark:text-stone-400 mt-2 pt-2 border-t border-stone-200 dark:border-stone-800" dir="ltr">&quot;{v.exEn}&quot;</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => speech.speak(v.word, v.word)} className="flex-1 py-2 rounded-xl bg-burgundy text-white text-xs font-bold hover:bg-burgundyDark">🔊 نطق الكلمة</button>
                <button onClick={() => speech.speak(v.exEn, `${v.word} example`)} className="flex-1 py-2 rounded-xl soft-box text-xs font-bold hover:border-royalGold">🗣️ نطق المثال</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
