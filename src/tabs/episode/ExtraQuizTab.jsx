import { useApp } from '../../context.js';
import QuestionCard from '../../components/QuestionCard.jsx';
import { hasAnswer, isCorrect } from '../../utils.js';

export default function ExtraQuizTab({ episode: ep, questions }) {
  const { progress, resetEpisodeQuiz } = useApp();
  const answered = questions.filter((q) => hasAnswer(progress.quizAnswers[q.id]?.chosen));
  const correct = answered.filter((q) => isCorrect(q, progress.quizAnswers[q.id].chosen));

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-burgundy dark:text-amber-300">
            ✍️ بنك الأسئلة الإضافية التفاعلية — {ep.titleAr} ({questions.length} سؤالاً)
          </h3>
          <p className="text-xs opacity-80">يشمل: اختيار من متعدد (MCQs)، أسئلة الاقتباسات (Quotations)، صح أم خطأ مع التصحيح، ومفردات السياق.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-goldSoft dark:bg-stone-800 text-xs font-extrabold">
            النتيجة: {correct.length} / {questions.length} (أجبت على {answered.length})
          </div>
          <button onClick={() => resetEpisodeQuiz(ep.num)} className="px-3 py-2 rounded-xl soft-box text-xs font-bold hover:border-burgundy">
            🔄 إعادة المحاولة
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <QuestionCard key={q.id} question={q} number={i + 1} />
        ))}
      </div>
    </div>
  );
}
