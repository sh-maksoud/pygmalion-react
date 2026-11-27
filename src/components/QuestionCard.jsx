import { useApp } from '../context.js';
import { hasAnswer, isCorrect } from '../utils.js';

const BADGES = {
  mcq: { label: 'اختيار من متعدد • MCQ', cls: 'bg-blue-500/10 text-blue-700 dark:text-blue-300' },
  tf: { label: 'صح أم خطأ • True / False', cls: 'bg-purple-500/10 text-purple-700 dark:text-purple-300' },
  quote: { label: 'سؤال اقتباس • Quotation', cls: 'bg-amber-500/15 text-amber-800 dark:text-amber-300' },
  vocab: { label: 'مفردات وقواعد • Language', cls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' },
};

const TF_OPTIONS = [
  { val: true, label: 'True (T) — صح' },
  { val: false, label: 'False (F) — خطأ' },
];

export default function QuestionCard({ question: q, number }) {
  const { progress, setQuizAnswer } = useApp();
  const rec = progress.quizAnswers[q.id] || { chosen: null, revealed: false };
  const answered = hasAnswer(rec.chosen);
  const badge = BADGES[q.type] || BADGES.mcq;

  const optionClass = (value, correctValue) => {
    if (answered || rec.revealed) {
      if (value === correctValue) return 'bg-emerald-600 text-white border-emerald-600';
      if (rec.chosen === value) return 'bg-rose-600 text-white border-rose-600';
    }
    return 'soft-box hover:border-royalGold';
  };

  let verdict = '💡 الإجابة النموذجية والشرح:';
  if (answered) verdict = isCorrect(q, rec.chosen) ? '✅ إجابة صحيحة ممتازة!' : '❌ إجابة غير صحيحة — راجع الشرح:';

  return (
    <div className="card-box p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-burgundy text-white text-xs font-extrabold flex items-center justify-center">{number}</span>
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badge.cls}`}>{badge.label}</span>
        </div>
        <button onClick={() => setQuizAnswer(q.id, {})} className="text-xs font-bold text-burgundy dark:text-amber-300 underline">
          {rec.revealed ? 'الشرح معروض بالأسفل' : 'عرض الإجابة النموذجية والشرح'}
        </button>
      </div>

      <div className="space-y-1">
        <p className="font-en font-bold text-sm md:text-base text-left" dir="ltr">{q.qEn}</p>
        <p className="text-xs md:text-sm text-stone-600 dark:text-stone-400">{q.qAr}</p>
      </div>

      {q.type === 'tf' ? (
        <div className="grid grid-cols-2 gap-3 pt-1" dir="ltr">
          {TF_OPTIONS.map((opt) => (
            <button
              key={String(opt.val)}
              onClick={() => setQuizAnswer(q.id, { chosen: opt.val })}
              className={`p-3 rounded-xl font-bold text-sm border transition ${optionClass(opt.val, q.ansBool)}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 pt-1" dir="ltr">
          {q.opts.map((text, oi) => (
            <button
              key={oi}
              onClick={() => setQuizAnswer(q.id, { chosen: oi })}
              className={`p-3 rounded-xl font-en text-sm font-medium border transition flex items-center gap-2.5 text-left ${optionClass(oi, q.ans)}`}
            >
              <span className="w-6 h-6 rounded-full bg-black/10 dark:bg-white/10 text-xs font-bold flex items-center justify-center shrink-0">
                {String.fromCharCode(65 + oi)}
              </span>
              <span>{text}</span>
            </button>
          ))}
        </div>
      )}

      {rec.revealed && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-royalGold/40 text-sm space-y-1 fade-in">
          <div className="font-extrabold text-burgundy dark:text-amber-300">{verdict}</div>
          <p className="leading-relaxed">{q.expAr}</p>
        </div>
      )}
    </div>
  );
}
