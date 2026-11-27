import { useApp } from '../context.js';
import { INTRO_SECTIONS } from '../data/intro.js';
import { CHARACTERS } from '../data/characters.js';

const SECTIONS = [INTRO_SECTIONS.author, INTRO_SECTIONS.whyTitle, INTRO_SECTIONS.background, INTRO_SECTIONS.plot, INTRO_SECTIONS.didYouKnow];

export default function IntroTab() {
  const { setMainTab, speech } = useApp();

  return (
    <div className="space-y-6 fade-in">
      <div className="card-box p-6 bg-gradient-to-l from-burgundy to-burgundyDark text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-royalGold text-ink text-xs font-extrabold mb-2">
              George Bernard Shaw (1912) • Express Publishing Edition
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-bold" dir="ltr">PYGMALION — Complete Study Guide</h2>
            <p className="mt-1 text-amber-100 text-sm md:text-base">
              المقدمة الشاملة: الكاتب جورج برنارد شو، الخلفية التاريخية، الحبكة الدرامية، ثقافة الكوكني، وجميع الشخصيات التسع بالصوت والترجمة والتحليل.
            </p>
          </div>
          <button onClick={() => setMainTab('episodes')} className="px-5 py-3 rounded-xl bg-royalGold text-ink font-extrabold text-sm hover:brightness-105 transition shrink-0">
            ابدأ دراسة الحلقات (1–13) ←
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {SECTIONS.map((sec) => (
          <div key={sec.titleEn} className="card-box p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h3 className="font-display font-bold text-lg text-burgundy dark:text-amber-300" dir="ltr">{sec.titleEn}</h3>
                  <p className="text-sm font-bold opacity-85">{sec.titleAr}</p>
                </div>
                <button
                  onClick={() => speech.speak(sec.paragraphs.map((p) => p.en).join(' '), sec.titleEn)}
                  className="px-3 py-2 rounded-xl bg-goldSoft dark:bg-stone-800 text-burgundy dark:text-amber-300 text-xs font-bold hover:scale-105 transition"
                >
                  🔊 استمع كاملاً
                </button>
              </div>
              {sec === INTRO_SECTIONS.whyTitle && (
                <img src="./images/myth.svg" alt="رسم لنحّات يصنع تمثالاً" width="600" height="340" className="scene-image mb-3" />
              )}
              <div className="space-y-3">
                {sec.paragraphs.map((p, i) => (
                  <div key={i} className="soft-box p-3.5 space-y-2">
                    <div className="flex items-start justify-between gap-2" dir="ltr">
                      <p className="font-en text-sm leading-relaxed text-left">{p.en}</p>
                      <button
                        onClick={() => speech.speak(p.en, 'Intro Audio')}
                        title="نطق الفقرة"
                        className="shrink-0 w-8 h-8 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-xs hover:border-royalGold"
                      >
                        🔊
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 border-t border-stone-200/70 dark:border-stone-700/70 pt-2">{p.ar}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-box p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-xl font-display font-bold text-burgundy dark:text-amber-300" dir="ltr">THE CHARACTERS (All 9 Main Characters)</h3>
            <p className="text-sm opacity-80">جميع شخصيات المسرحية التسع بالنص الإنجليزي والترجمة العربية والتحليل الأدبي والنطق الصوتي</p>
          </div>
          <button onClick={() => setMainTab('bookAll')} className="px-4 py-2 rounded-xl bg-burgundy text-white text-xs font-bold">
            حل أسئلة ما قبل القراءة (Before You Start) ←
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {CHARACTERS.map((ch) => (
            <div key={ch.id} className="soft-box p-4 flex flex-col justify-between border-t-4" style={{ borderTopColor: ch.color }}>
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display font-bold text-base text-burgundy dark:text-amber-300" dir="ltr">{ch.nameEn}</h4>
                    <p className="font-bold text-sm">{ch.nameAr}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded bg-white dark:bg-stone-900 text-xs font-semibold opacity-80">{ch.roleAr}</span>
                  </div>
                  <button
                    onClick={() => speech.speak(`${ch.nameEn} ${ch.textEn}`, ch.nameEn)}
                    className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs font-bold hover:border-royalGold"
                  >
                    🔊 نطق
                  </button>
                </div>
                <p className="font-en text-xs leading-relaxed mt-3 text-left" dir="ltr">{ch.textEn}</p>
                <p className="text-xs leading-relaxed mt-2 text-stone-700 dark:text-stone-300 border-t border-stone-200 dark:border-stone-700 pt-2">{ch.textAr}</p>
              </div>
              <div className="mt-3 p-2.5 rounded-lg bg-amber-500/10 text-xs leading-relaxed">
                <span className="font-bold text-burgundy dark:text-amber-300">💡 الدور الدرامي:</span> {ch.analysisAr}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
