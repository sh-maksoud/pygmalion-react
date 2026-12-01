import { useApp } from '../context.js';
import VoiceControls from './VoiceControls.jsx';

export default function AudioToolbar({ episode }) {
  const { speech } = useApp();
  const { isPlaying, isPlayingFull, isPaused, speakingLabel } = speech;

  return (
    <div className="card-box p-4 border-royalGold/50 audio-sticky">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => (isPlayingFull ? speech.togglePause() : speech.playEpisode(episode, 0))}
            className="px-4 py-2.5 rounded-xl bg-burgundy hover:bg-burgundyDark text-white font-bold text-sm flex items-center gap-2 shadow transition"
          >
            {!isPlayingFull ? '🔊 قراءة الفصل كاملاً' : isPaused ? '▶️ استئناف' : '⏸️ إيقاف مؤقت'}
          </button>
          {isPlaying && (
            <button onClick={speech.stop} className="px-3.5 py-2.5 rounded-xl bg-stone-700 hover:bg-stone-800 text-white font-bold text-sm transition">
              ⏹️ إيقاف
            </button>
          )}
        </div>
        <VoiceControls />
      </div>
      {speakingLabel && (
        <div className="mt-2.5 pt-2 border-t border-amber-500/25 text-xs font-semibold text-burgundy dark:text-amber-300">
          {isPaused ? '⏸️ متوقف مؤقتاً: ' : '🎙️ جاري النطق: '}{speakingLabel}
        </div>
      )}
    </div>
  );
}
