import { useApp } from '../context.js';
import { hasAnswer, isCorrect, scrollToTop } from '../utils.js';

const TF_OPTIONS = [
  { val: true, label: 'True' },
  { val: false, label: 'False' },
];

export default function FinalExamTab() {
  const { exam, setExam, newExam } = useApp();
  const { questions, answers, submitted } = exam;
  const score = questions.filter((q) => hasAnswer(answers[q.id]) && isCorrect(q, answers[q.id])).length;

  const choose = (id, value) => setExam((e) => ({ ...e, answers: { ...e.answers, [id]: value } }));

  const optionClass = (q, value, correctValue) => {
    const chosen = answers[q.id];
    if (submitted) {
      if (value === correctValue) return 'bg-emerald-600 text-white border-emerald-600';
      if (chosen === value) return 'bg-rose-600 text-white border-rose-600';
    } else if (chosen === value) {
      return 'bg-royalGold text-ink border-royalGold';
    }
    return 'soft-box';
  };

  let message = '📚 ننصح بمراجعة ملخصات الحلقات ثم إعادة الاختبار.';
  if (score >= 21) message = '🏆 ممتاز! مستوى متقن ومؤهل للدرجة النهائية.';
  else if (score >= 15) message = '👏 جيد جداً! راجع الأسئلة المظللة بالأحمر بالأسفل.';

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-6 bg-gradient-to-l from-burgundy to-burgundyDark text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold" dir="ltr">Comprehensive Final Mock Exam (25 Questions)</h2>
          <p className="text-sm text-amber-100 mt-1">اختبار شامل يغطي جميع الحلقات الـ 13 والاقتباسات والشخصيات والمفردات مع التصحيح الفوري والشرح المفصل.</p>
        </div>
        <button onClick={newExam} className="px-4 py-2.5 rounded-xl bg-royalGold text-ink text-xs font-extrabold">🔀 توليد نموذج اختبار جديد</button>
      </div>

      {submitted && (
        <div className="card-box p-6 border-2 border-royalGold text-center space-y-2">
          <div className="text-3xl font-extrabold text-burgundy dark:text-amber-300">
            نتيجتك النهائية: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
          </div>
          <p className="text-sm">{message}</p>
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div key={q.id} className="card-box p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-lg bg-burgundy text-white text-xs font-bold">سؤال {idx + 1} • Episode {q.ep}</span>
            </div>
            <p className="font-en font-bold text-sm md:text-base text-left" dir="ltr">{q.qEn}</p>
            <p className="text-xs opacity-80">{q.qAr}</p>

            {q.type === 'tf' ? (
              <div className="grid grid-cols-2 gap-3" dir="ltr">
                {TF_OPTIONS.map((opt) => (
                  <button key={opt.label} disabled={submitted} onClick={() => choose(q.id, opt.val)} className={`p-3 rounded-xl font-bold text-sm border transition ${optionClass(q, opt.val, q.ansBool)}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2" dir="ltr">
                {q.opts.map((text, oi) => (
                  <button key={oi} disabled={submitted} onClick={() => choose(q.id, oi)} className={`p-3 rounded-xl font-en text-sm font-medium border transition text-left ${optionClass(q, oi, q.ans)}`}>
                    {String.fromCharCode(65 + oi)}. {text}
                  </button>
                ))}
              </div>
            )}

            {submitted && (
              <div className="p-3 rounded-xl bg-amber-500/10 text-xs md:text-sm">
                <strong>الشرح:</strong> {q.expAr}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted && (
        <div className="text-center py-4">
          <button
            onClick={() => {
              setExam((e) => ({ ...e, submitted: true }));
              scrollToTop();
            }}
            className="px-8 py-3.5 rounded-2xl bg-burgundy hover:bg-burgundyDark text-white font-extrabold text-base shadow-lg"
          >
            ✅ تسليم الاختبار وعرض النتيجة والشرح
          </button>
        </div>
      )}
    </div>
  );
}
