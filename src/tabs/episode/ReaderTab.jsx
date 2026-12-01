import { useApp } from '../../context.js';
import Words from '../../components/Words.jsx';
import AudioToolbar from '../../components/AudioToolbar.jsx';

const VIEW_MODES = [
  { id: 'stacked', label: 'إنجليزي + عربي متتالي' },
  { id: 'split', label: 'عمودان متقابلان (Split)' },
  { id: 'enOnly', label: 'إنجليزي فقط (للاختبار الذاتي)' },
];

export default function ReaderTab({ episode: ep }) {
  const { viewMode, setViewMode, speech, selectEpisode, setMainTab } = useApp();
  const total = ep.paragraphs.length;
  const sourceOf = (idx) => `para-${ep.num}-${idx}`;
  const isMine = (idx) => speech.source === sourceOf(idx);

  return (
    <div className="space-y-4">
      <AudioToolbar episode={ep} />

      <div className="card-box p-3.5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-extrabold">وضع عرض النص والترجمة:</span>
        <div className="flex flex-wrap gap-2">
          {VIEW_MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setViewMode(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                viewMode === m.id ? 'bg-royalGold text-ink border-royalGold' : 'border-stone-300 dark:border-stone-700'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs opacity-75 px-1">💡 قف بالمؤشر على أي كلمة إنجليزية (أو المسها) لتظهر ترجمتها ونطقها.</div>

      <div className="space-y-3">
        {ep.paragraphs.map((p, idx) => (
          <div
            key={`${ep.num}-${idx}`}
            id={`para-card-${idx}`}
            className={`card-box p-4 md:p-5 transition ${speech.activeParaIdx === idx ? 'active-reading-para' : ''}`}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-stone-200/70 dark:border-stone-800">
              <span className="px-2.5 py-0.5 rounded-md bg-goldSoft dark:bg-stone-800 text-burgundy dark:text-amber-300 text-xs font-extrabold">
                فقرة {idx + 1} / {total}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => (isMine(idx) ? speech.togglePause() : speech.speak(p.en, `فقرة ${idx + 1}`, idx, { source: sourceOf(idx) }))}
                  className="px-3 py-1.5 rounded-lg bg-burgundy text-white text-xs font-bold hover:bg-burgundyDark transition"
                >
                  {!isMine(idx) ? '🔊 نطق الفقرة' : speech.isPaused ? '▶️ استئناف' : '⏸️ إيقاف مؤقت'}
                </button>
                {isMine(idx) && (
                  <button onClick={speech.stop} className="px-2.5 py-1.5 rounded-lg bg-stone-700 text-white text-xs font-bold">⏹️ إيقاف</button>
                )}
                <button
                  onClick={() => speech.playEpisode(ep, idx)}
                  className="px-2.5 py-1.5 rounded-lg soft-box text-xs font-bold hover:border-royalGold transition"
                  title="متابعة القراءة المتواصلة من هذه الفقرة"
                >
                  ▶️ أكمل من هنا
                </button>
              </div>
            </div>

            {viewMode === 'split' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div dir="ltr" className="font-en text-base leading-relaxed text-left md:border-r md:pr-4 border-stone-200 dark:border-stone-800"><Words text={p.en} ep={ep.num} contextAr={p.ar} /></div>
                <div className="text-base leading-relaxed text-stone-800 dark:text-stone-200">{p.ar}</div>
              </div>
            ) : (
              <>
                <div dir="ltr" className="font-en text-base md:text-lg leading-relaxed text-left"><Words text={p.en} ep={ep.num} contextAr={p.ar} /></div>
                {viewMode !== 'enOnly' && (
                  <div className="mt-3 pt-3 border-t border-dashed border-stone-300 dark:border-stone-700 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                    {p.ar}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      <div className="card-box p-4 flex items-center justify-between gap-3">
        {ep.num > 1 ? (
          <button onClick={() => selectEpisode(ep.num - 1)} className="px-4 py-2.5 rounded-xl soft-box text-xs font-bold hover:border-royalGold">
            → الحلقة السابقة ({ep.num - 1})
          </button>
        ) : (
          <div />
        )}
        {ep.num < 13 ? (
          <button onClick={() => selectEpisode(ep.num + 1)} className="px-5 py-2.5 rounded-xl bg-burgundy text-white text-xs font-bold hover:bg-burgundyDark">
            الحلقة التالية ({ep.num + 1}) ←
          </button>
        ) : (
          <button onClick={() => setMainTab('finalExam')} className="px-5 py-2.5 rounded-xl bg-royalGold text-ink text-xs font-extrabold">
            الانتقال للاختبار الشامل النهائي ←
          </button>
        )}
      </div>
    </div>
  );
}
