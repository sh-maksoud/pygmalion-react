import { useEffect, useRef, useState } from 'react';
import { AppContext } from './context.js';
import { useProgress } from './hooks/useProgress.js';
import { useSpeech } from './hooks/useSpeech.js';
import { BOOK_ACTIVITIES } from './data/bookActivities.js';
import { EXTRA_QUESTIONS } from './data/questions.js';
import { pickExamQuestions, scrollToTop } from './utils.js';
import { ChapterBar, ScrollTopButton } from './components/NavControls.jsx';
import { WordPopoverProvider } from './components/Words.jsx';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Toast from './components/Toast.jsx';
import IntroTab from './tabs/IntroTab.jsx';
import EpisodeWorkspace from './tabs/EpisodeWorkspace.jsx';
import VocabularyTab from './tabs/VocabularyTab.jsx';
import BookActivitiesTab from './tabs/BookActivitiesTab.jsx';
import FinalExamTab from './tabs/FinalExamTab.jsx';

const newExam = () => ({ questions: pickExamQuestions(EXTRA_QUESTIONS), answers: {}, submitted: false });

export default function App() {
  const [mainTab, setTab] = useState('episodes'); // intro | episodes | vocab | bookAll | finalExam
  const [selectedEp, setSelectedEp] = useState(1);
  const [epSubTab, setSubTab] = useState('video'); // video | reader | explain | bookQs | extraQuiz
  const [viewMode, setViewMode] = useState('stacked'); // stacked | split | enOnly
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [vocab, setVocab] = useState({ filterEp: 'all', search: '', mode: 'list', index: 0, flipped: false });
  const [bookFilter, setBookFilter] = useState('all');
  const [revealed, setRevealed] = useState({});
  const [exam, setExam] = useState(newExam);
  const [progress, setProgress] = useProgress();

  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimer = useRef(null);
  const showToast = (message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  };

  const speech = useSpeech(showToast);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // سجل التنقل: يعمل مع زر «رجوع» في الموقع وزر الرجوع في المتصفح
  const [depth, setDepth] = useState(0);

  const apply = (view) => {
    speech.stop();
    setTab(view.tab);
    setSelectedEp(view.ep);
    setSubTab(view.sub);
    setMenuOpen(false);
  };

  const navigate = (patch) => {
    const view = { tab: mainTab, ep: selectedEp, sub: epSubTab, ...patch };
    if (view.tab !== mainTab || view.ep !== selectedEp || view.sub !== epSubTab) {
      window.history.pushState({ view, depth: depth + 1 }, '');
      setDepth(depth + 1);
    }
    apply(view);
  };

  const applyRef = useRef(apply);
  applyRef.current = apply;
  useEffect(() => {
    window.history.replaceState({ view: { tab: 'episodes', ep: 1, sub: 'video' }, depth: 0 }, '');
    const onPop = (e) => {
      if (!e.state?.view) return;
      applyRef.current(e.state.view);
      setDepth(e.state.depth);
      scrollToTop();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const setMainTab = (tab) => {
    navigate({ tab });
    scrollToTop();
  };

  const selectEpisode = (num) => {
    navigate({ tab: 'episodes', ep: num, sub: 'video' });
    scrollToTop();
  };

  const setEpSubTab = (sub) => navigate({ sub });

  const toggleEpisodeCompleted = (num) => {
    const done = progress.completedEpisodes.includes(num);
    setProgress((p) => ({
      ...p,
      completedEpisodes: done ? p.completedEpisodes.filter((n) => n !== num) : [...p.completedEpisodes, num],
    }));
    if (!done) showToast(`أحسنت! تم تسجيل إتمام الحلقة ${num} في سجل تقدمك.`);
  };

  const setQuizAnswer = (id, patch) =>
    setProgress((p) => ({
      ...p,
      quizAnswers: { ...p.quizAnswers, [id]: { chosen: null, ...p.quizAnswers[id], ...patch, revealed: true } },
    }));

  const resetEpisodeQuiz = (num) => {
    setProgress((p) => {
      const quizAnswers = { ...p.quizAnswers };
      EXTRA_QUESTIONS.filter((q) => q.ep === num).forEach((q) => delete quizAnswers[q.id]);
      return { ...p, quizAnswers };
    });
    showToast(`تمت إعادة ضبط تدريبات الحلقة ${num} للتدرب من جديد.`);
  };

  const toggleAnswer = (key) => setRevealed((r) => ({ ...r, [key]: !r[key] }));

  const revealSections = (sectionKeys, show) =>
    setRevealed((r) => {
      const next = { ...r };
      sectionKeys.forEach((key) =>
        BOOK_ACTIVITIES[key]?.groups.forEach((group, gi) =>
          group.items.forEach((_, ii) => {
            next[`${key}_${gi}_${ii}`] = show;
          }),
        ),
      );
      return next;
    });

  const app = {
    mainTab, setMainTab, selectedEp, selectEpisode, epSubTab, setEpSubTab, viewMode, setViewMode,
    darkMode, setDarkMode, menuOpen, setMenuOpen, vocab, setVocab, bookFilter, setBookFilter,
    revealed, toggleAnswer, revealSections, exam, setExam, newExam: () => setExam(newExam()),
    progress, toggleEpisodeCompleted, setQuizAnswer, resetEpisodeQuiz, speech,
    canGoBack: depth > 0, goBack: () => window.history.back(),
  };

  return (
    <AppContext.Provider value={app}>
      <WordPopoverProvider>
      <div className="app-shell">
        <Header />
        <ChapterBar />
        <div className="max-w-7xl w-full mx-auto px-4 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Sidebar />
          <main className="lg:col-span-9 min-w-0">
            {mainTab === 'intro' && <IntroTab />}
            {mainTab === 'episodes' && <EpisodeWorkspace />}
            {mainTab === 'vocab' && <VocabularyTab />}
            {mainTab === 'bookAll' && <BookActivitiesTab />}
            {mainTab === 'finalExam' && <FinalExamTab />}
          </main>
        </div>
        <footer className="border-t border-stone-200 dark:border-stone-800 py-4 text-center text-xs opacity-75">
          Pygmalion Interactive Study Academy — George Bernard Shaw • Full Verbatim Text, UK Pronunciation, Arabic Translation & Complete Answer Key
        </footer>
      </div>
      <ScrollTopButton />
      </WordPopoverProvider>
      <Toast {...toast} />
    </AppContext.Provider>
  );
}
