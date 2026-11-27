import { useApp } from '../context.js';
import { EPISODES } from '../data/episodes.js';
import { BOOK_ACTIVITIES } from '../data/bookActivities.js';
import { BOOK_KEYS } from '../utils.js';

export default function BookActivitiesTab() {
  const { bookFilter, setBookFilter, revealed, toggleAnswer, revealSections } = useApp();
  const visibleKeys = bookFilter === 'all' ? BOOK_KEYS : BOOK_KEYS.filter((k) => String(k) === bookFilter);

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-6 bg-gradient-to-l from-burgundy to-burgundyDark text-white">
        <h2 className="text-2xl font-display font-bold" dir="ltr">Complete Book Activities &amp; Solutions (Pages 35–44)</h2>
        <p className="text-sm text-amber-100 mt-1">
          حلول وشروحات 100% من تمارين وأنشطة الكتاب المدرسي من صفحة 35 إلى صفحة 44: ما قبل القراءة، جميع الحلقات (1–13)، والاختبار النهائي ومشروع القصة المعاصرة.
        </p>
      </div>

      <div className="card-box p-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2">
          <span className="text-xs font-extrabold">تصفية حسب القسم:</span>
          <select value={bookFilter} onChange={(e) => setBookFilter(e.target.value)} className="px-3.5 py-2 rounded-xl soft-box text-xs font-bold">
            <option value="all">جميع صفحات الكتاب (35–44)</option>
            <option value="before">Before You Start (ص 35)</option>
            {EPISODES.map((e) => (
              <option key={e.num} value={e.num}>Episode {e.num}: {e.titleAr}</option>
            ))}
            <option value="final">Final Comprehension Quiz &amp; Project (ص 44)</option>
          </select>
        </label>
        <button onClick={() => revealSections(visibleKeys, true)} className="px-4 py-2 rounded-xl bg-royalGold text-ink text-xs font-extrabold">
          👁️ إظهار كافة الإجابات في الصفحة
        </button>
      </div>

      <div className="space-y-6">
        {visibleKeys.map((k) => {
          const section = BOOK_ACTIVITIES[k];
          return (
            <div key={k} className="card-box p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h3 className="text-lg font-extrabold text-burgundy dark:text-amber-300">{section.titleAr}</h3>
                  <p className="font-en text-xs opacity-75" dir="ltr">{section.titleEn}</p>
                </div>
                <button onClick={() => revealSections([k], true)} className="px-3 py-1.5 rounded-lg soft-box text-xs font-bold hover:border-royalGold">
                  إظهار إجابات هذا القسم
                </button>
              </div>
              {section.groups.map((group, gi) => (
                <div key={gi} className="space-y-2.5">
                  <h4 className="font-bold text-sm text-burgundy dark:text-amber-300">{group.headingAr}</h4>
                  {group.items.map((item, ii) => {
                    const key = `${k}_${gi}_${ii}`;
                    const open = !!revealed[key];
                    return (
                      <div key={key} className="soft-box p-3.5 space-y-2">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                          <div>
                            <div className="font-en font-semibold text-sm text-left" dir="ltr">{item.qEn}</div>
                            <div className="text-xs opacity-80 mt-0.5">{item.qAr}</div>
                          </div>
                          <button onClick={() => toggleAnswer(key)} className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold ${open ? 'bg-emerald-700 text-white' : 'bg-burgundy text-white'}`}>
                            {open ? 'إخفاء الحل' : 'عرض الحل النموذجي'}
                          </button>
                        </div>
                        {open && (
                          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-600/30 space-y-1">
                            <div className="font-en font-bold text-xs md:text-sm text-emerald-800 dark:text-emerald-300 text-left whitespace-pre-line" dir="ltr">{item.aEn}</div>
                            <div className="text-xs md:text-sm whitespace-pre-line">{item.aAr}</div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
