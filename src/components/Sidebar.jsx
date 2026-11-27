import { useApp } from '../context.js';
import { EPISODES } from '../data/episodes.js';

export default function Sidebar() {
  const { mainTab, selectedEp, selectEpisode, menuOpen, progress } = useApp();

  return (
    <aside className={`${menuOpen ? 'block' : 'hidden'} lg:block lg:col-span-3 space-y-4`}>
      <div className="card-box p-4 sticky top-4 space-y-3">
        <div className="flex items-center justify-between border-b border-stone-200 dark:border-stone-800 pb-2.5">
          <span className="font-extrabold text-sm text-burgundy dark:text-amber-300">📑 فهرس الحلقات (1–13)</span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-goldSoft dark:bg-stone-800">
            {progress.completedEpisodes.length}/13
          </span>
        </div>

        <div className="space-y-1.5 max-h-[68vh] overflow-y-auto thin-scroll pl-1">
          {EPISODES.map((e) => (
            <button
              key={e.num}
              onClick={() => selectEpisode(e.num)}
              className={`w-full text-right p-2.5 rounded-xl text-xs transition flex items-center justify-between gap-2 border ${
                mainTab === 'episodes' && selectedEp === e.num
                  ? 'bg-burgundy text-white border-burgundy font-bold shadow-sm'
                  : 'hover:bg-parchmentMuted/70 dark:hover:bg-stone-900 border-transparent'
              }`}
            >
              <div className="truncate">
                <div className="font-bold truncate">{e.titleAr}</div>
                <div className="font-en text-[11px] opacity-80 truncate" dir="ltr">{e.titleEn}</div>
              </div>
              <span className="shrink-0">{progress.completedEpisodes.includes(e.num) ? '✅' : '›'}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
