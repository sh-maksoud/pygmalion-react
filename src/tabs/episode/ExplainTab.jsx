import { useApp } from '../../context.js';

export default function ExplainTab({ episode: ep, words }) {
  const { speech, setMainTab } = useApp();

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-6 space-y-4">
        <h3 className="text-xl font-extrabold text-burgundy dark:text-amber-300">💡 الشرح الأدبي والتحليل التفصيلي — {ep.titleAr}</h3>
        <div className="soft-box p-4 text-base leading-relaxed">{ep.explanation.overviewAr}</div>
        <div className="space-y-3">
          <h4 className="font-bold text-base">📌 ملاحظات لغوية ونحوية وسمات الشخصيات في هذا الدرس:</h4>
          {ep.explanation.grammarNotes.map((note, i) => (
            <div key={i} className="p-4 rounded-xl border border-royalGold/40 bg-amber-500/5 space-y-1.5">
              <div className="font-extrabold text-sm text-burgundy dark:text-amber-300">{note.title}</div>
              <p className="text-sm leading-relaxed">{note.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card-box p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-extrabold text-burgundy dark:text-amber-300">🔤 أهم مفردات الدرس بالنطق الصوتي ({words.length} كلمة)</h4>
          <button onClick={() => setMainTab('vocab')} className="text-xs font-bold underline text-burgundy dark:text-amber-300">
            فتح القاموس الكامل لكل الحلقات ←
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {words.map((v) => (
            <div key={v.word} className="soft-box p-3.5 flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2" dir="ltr">
                  <span className="font-en font-bold text-base text-burgundy dark:text-amber-300">{v.word}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-white dark:bg-stone-900 font-en opacity-75">({v.pos})</span>
                </div>
                <div className="font-bold text-sm">{v.ar}</div>
                <div className="font-en text-xs opacity-80" dir="ltr">{v.defEn}</div>
                <div className="font-en text-xs italic text-stone-600 dark:text-stone-400" dir="ltr">&quot;{v.exEn}&quot;</div>
              </div>
              <button onClick={() => speech.speak(`${v.word}. ${v.exEn}`, v.word)} className="shrink-0 px-3 py-2 rounded-xl bg-burgundy text-white text-xs font-bold hover:bg-burgundyDark">
                🔊 نطق
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
