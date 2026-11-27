import { useApp } from '../../context.js';

export default function BookQuestionsTab({ episodeNum, section }) {
  const { revealed, toggleAnswer, revealSections } = useApp();
  if (!section) return null;

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-burgundy dark:text-amber-300">{section.titleAr}</h3>
          <p className="text-xs opacity-80" dir="ltr">{section.titleEn} — Complete Official Textbook Exercises &amp; Model Answers</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => revealSections([episodeNum], true)} className="px-3.5 py-2 rounded-xl bg-burgundy text-white text-xs font-bold">
            👁️ إظهار كل الإجابات
          </button>
          <button onClick={() => revealSections([episodeNum], false)} className="px-3.5 py-2 rounded-xl soft-box text-xs font-bold">
            🙈 إخفاء الإجابات للاختبار
          </button>
        </div>
      </div>

      {section.groups.map((group, gi) => (
        <div key={gi} className="card-box p-5 space-y-4">
          <div className="border-b border-stone-200 dark:border-stone-800 pb-2.5">
            <h4 className="font-bold text-base text-burgundy dark:text-amber-300">{group.headingAr}</h4>
            <p className="font-en text-xs opacity-75" dir="ltr">{group.headingEn}</p>
          </div>
          <div className="space-y-3">
            {group.items.map((item, ii) => {
              const key = `${episodeNum}_${gi}_${ii}`;
              const open = !!revealed[key];
              return (
                <div key={key} className="soft-box p-4 space-y-2.5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="font-en font-semibold text-sm md:text-base text-left" dir="ltr">{item.qEn}</div>
                      <div className="text-xs md:text-sm text-stone-700 dark:text-stone-300">{item.qAr}</div>
                    </div>
                    <button
                      onClick={() => toggleAnswer(key)}
                      className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                        open ? 'bg-emerald-700 text-white' : 'bg-royalGold text-ink hover:brightness-105'
                      }`}
                    >
                      {open ? '✓ الإجابة النموذجية معروضة' : 'عرض الإجابة النموذجية والشرح'}
                    </button>
                  </div>
                  {open && (
                    <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-600/30 space-y-1.5 fade-in">
                      <div className="font-en font-bold text-sm text-emerald-800 dark:text-emerald-300 text-left whitespace-pre-line" dir="ltr">✅ {item.aEn}</div>
                      <div className="text-sm text-stone-800 dark:text-stone-200 whitespace-pre-line">📝 {item.aAr}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
