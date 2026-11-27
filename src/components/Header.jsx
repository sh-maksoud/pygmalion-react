import { useApp } from '../context.js';
import { EXTRA_QUESTIONS } from '../data/questions.js';
import { VOCABULARY } from '../data/vocabulary.js';

const TABS = [
  { id: 'intro', label: '🏛️ المؤلف والمقدمة والشخصيات' },
  { id: 'episodes', label: '📖 الحلقات الـ 13 (نص + صوت + شرح + أسئلة)' },
  { id: 'vocab', label: `🔤 القاموس والنطق (${VOCABULARY.length} كلمة)` },
  { id: 'bookAll', label: '📚 حل كل أسئلة الكتاب (ص 35–44)' },
  { id: 'finalExam', label: '🏆 الاختبار الشامل (25 سؤالاً)' },
];

export default function Header() {
  const { mainTab, setMainTab, darkMode, setDarkMode, setMenuOpen } = useApp();

  return (
    <header className="bg-burgundy text-white shadow-lg border-b-2 border-royalGold">
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-royalGold text-ink font-display font-extrabold text-xl flex items-center justify-center shadow">
            P
          </div>
          <div>
            <h1 className="font-display font-bold text-lg md:text-xl leading-tight" dir="ltr">
              Pygmalion Interactive Study Academy
            </h1>
            <p className="text-xs text-amber-200">
              النص الكامل بالصوت البريطاني والترجمة + الشرح + حل كل أسئلة الكتاب + {EXTRA_QUESTIONS.length} سؤالاً تدريبياً
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setDarkMode((d) => !d)} className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition">
            {darkMode ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي'}
          </button>
          <button onClick={() => setMenuOpen((o) => !o)} className="lg:hidden px-3 py-2 rounded-xl bg-royalGold text-ink text-xs font-extrabold">
            ☰ الفهرس
          </button>
        </div>
      </div>

      <nav className="bg-burgundyDark/90 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-2 overflow-x-auto thin-scroll">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setMainTab(t.id)}
              className={`shrink-0 px-4 py-2 rounded-xl text-xs md:text-sm font-extrabold transition ${
                mainTab === t.id ? 'bg-royalGold text-ink shadow' : 'text-amber-100 hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
