import { useApp } from '../context.js';
import { EPISODES } from '../data/episodes.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { BOOK_ACTIVITIES } from '../data/bookActivities.js';
import { EXTRA_QUESTIONS } from '../data/questions.js';
import SceneIllustration from '../components/SceneIllustration.jsx';
import VideoTab from '../video/ChapterVideo.jsx';
import SheetTab from './SheetTab.jsx';
import { SHEET } from '../data/sheet.js';
import ReaderTab from './episode/ReaderTab.jsx';
import ExplainTab from './episode/ExplainTab.jsx';
import BookQuestionsTab from './episode/BookQuestionsTab.jsx';
import ExtraQuizTab from './episode/ExtraQuizTab.jsx';

export default function EpisodeWorkspace() {
  const { selectedEp, selectEpisode, epSubTab, setEpSubTab, progress, toggleEpisodeCompleted } = useApp();
  const ep = EPISODES.find((e) => e.num === selectedEp) || EPISODES[0];
  const isDone = progress.completedEpisodes.includes(ep.num);
  const questions = EXTRA_QUESTIONS.filter((q) => q.ep === ep.num);
  const words = VOCABULARY.filter((v) => v.ep === ep.num);

  const sheet = SHEET.find((c) => c.num === ep.num);

  const subTabs = [
    { id: 'video', label: '🎬 فيديو الفصل' },
    { id: 'reader', label: '📖 النص الكامل والصوت والترجمة' },
    ...(sheet ? [{ id: 'sheet', label: '📝 أسئلة الشيت' }] : []),
    { id: 'explain', label: '💡 الشرح والتحليل اللغوي' },
    { id: 'bookQs', label: '📚 حل جميع أسئلة الكتاب للدرس' },
    { id: 'extraQuiz', label: `✍️ تدريبات إضافية (${questions.length} سؤال)` },
  ];

  return (
    <div className="space-y-5 fade-in">
      <div className="card-box p-3">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-extrabold text-burgundy dark:text-amber-300">اختر الحلقة / الدرس (1 إلى 13):</span>
          <span className="text-xs opacity-75">المكتمل: {progress.completedEpisodes.length} / 13</span>
        </div>
        <div className="flex gap-2 overflow-x-auto thin-scroll pb-1">
          {EPISODES.map((item) => (
            <button
              key={item.num}
              onClick={() => selectEpisode(item.num)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                item.num === ep.num
                  ? 'bg-burgundy text-white border-burgundy shadow'
                  : 'bg-parchmentMuted/70 dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-royalGold'
              }`}
            >
              <span>{progress.completedEpisodes.includes(item.num) ? '✅' : `درس ${item.num}`}</span>
              <span className="font-en" dir="ltr">{item.titleEn.replace(/^\d+\.\s*/, '')}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card-box p-5">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
          <div className="lg:col-span-2 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-goldSoft dark:bg-amber-950/60 text-burgundy dark:text-amber-300 text-xs font-extrabold">
                Episode {ep.num} of 13
              </span>
              <span className="text-xs opacity-75">📍 {ep.settingAr}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-burgundy dark:text-amber-300" dir="ltr">{ep.titleEn}</h2>
            <h3 className="text-lg font-extrabold">{ep.titleAr}</h3>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                onClick={() => toggleEpisodeCompleted(ep.num)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'border-emerald-600 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600/10'
                }`}
              >
                {isDone ? '✅ تم إتمام دراسة هذا الدرس' : '☑️ تحديد الدرس كمكتمل'}
              </button>
              <span className="text-xs opacity-75">
                • {ep.paragraphs.length} فقرة كاملة • {questions.length} سؤال تدريبي إضافي • {words.length} مفردة أساسية
              </span>
            </div>
          </div>
          {epSubTab !== 'video' && (
            <div>
              <SceneIllustration epNum={ep.num} title={ep.titleAr} />
            </div>
          )}
        </div>

        <div className="sub-tabs gap-2 mt-5 pt-4 border-t border-stone-200 dark:border-stone-800">
          {subTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setEpSubTab(t.id)}
              className={`p-3 rounded-xl text-xs md:text-sm font-extrabold border transition text-center ${
                epSubTab === t.id ? 'bg-burgundy text-white border-burgundy shadow' : 'soft-box hover:border-royalGold'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {epSubTab === 'video' && <VideoTab key={ep.num} episode={ep} />}
      {epSubTab === 'reader' && <ReaderTab episode={ep} />}
      {epSubTab === 'sheet' && sheet && <SheetTab key={ep.num} data={sheet} />}
      {epSubTab === 'explain' && <ExplainTab episode={ep} words={words} />}
      {epSubTab === 'bookQs' && <BookQuestionsTab episodeNum={ep.num} section={BOOK_ACTIVITIES[ep.num]} />}
      {epSubTab === 'extraQuiz' && <ExtraQuizTab episode={ep} questions={questions} />}
    </div>
  );
}
