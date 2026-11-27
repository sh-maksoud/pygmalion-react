import { useEffect, useState } from 'react';

// نفس مفتاح التخزين المستخدم في النسخة الأصلية
const STORAGE_KEY = 'pygmalion_academy_v2';
const EMPTY = { completedEpisodes: [], quizAnswers: {}, masteredWords: [] };

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    /* التخزين غير متاح */
  }
  return EMPTY;
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* التخزين غير متاح */
    }
  }, [progress]);

  return [progress, setProgress];
}
