import { useApp } from '../context.js';

export default function AudioToolbar({ episode }) {
  const { speech } = useApp();
  const { isPlayingFull, isPaused, activeParaIdx, speakingLabel, speechRate } = speech;

  return (
    <div className="card-box p-4 sticky top-2 z-20 border-royalGold/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => speech.playEpisode(episode, Math.max(activeParaIdx, 0))}
            className="px-4 py-2.5 rounded-xl bg-burgundy hover:bg-burgundyDark text-white font-bold text-sm flex items-center gap-2 shadow transition"
          >
            <span>🔊</span>
            <span>{isPlayingFull ? 'إعادة القراءة' : 'قراءة الفصل كاملاً صوتياً (UK)'}</span>
          </button>

          {isPlayingFull && (
            <>
              <button onClick={speech.togglePause} className="px-3.5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition">
                {isPaused ? '▶️ استئناف' : '⏸️ إيقاف مؤقت'}
              </button>
              <button onClick={speech.stop} className="px-3.5 py-2.5 rounded-xl bg-stone-700 hover:bg-stone-800 text-white font-bold text-sm transition">
                ⏹️ إيقاف
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold opacity-75">سرعة النطق:</span>
          {[0.75, 1.0, 1.25].map((r) => (
            <button
              key={r}
              onClick={() => speech.setSpeechRate(r)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-en font-bold border transition ${
                speechRate === r ? 'bg-royalGold text-ink border-royalGold shadow-sm' : 'border-stone-300 dark:border-stone-700 hover:border-royalGold'
              }`}
            >
              {r}x
            </button>
          ))}
        </div>
      </div>

      {speakingLabel ? (
        <div className="mt-2.5 pt-2 border-t border-amber-500/25 flex items-center justify-between text-xs font-semibold text-burgundy dark:text-amber-300">
          <span>🎙️ جاري النطق الآن: {speakingLabel}</span>
          <button onClick={speech.stop} className="underline">إيقاف الصوت</button>
        </div>
      ) : (
        <div className="mt-2 text-xs opacity-75">
          اضغط على زر <b>🔊 استمع للفقرة</b> بجانب أي فقرة لسماع النطق البريطاني الصحيح، أو شغّل قراءة الفصل كاملاً مع تظليل الفقرة المقروءة تلقائياً.
        </div>
      )}
    </div>
  );
}
