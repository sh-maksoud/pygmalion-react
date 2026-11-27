export const BOOK_KEYS = ['before', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 'final'];

export const hasAnswer = (value) => value !== undefined && value !== null;

export const isCorrect = (q, chosen) => (q.type === 'tf' ? chosen === q.ansBool : chosen === q.ans);

export const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export function pickExamQuestions(bank, count = 25) {
  const pool = [...bank];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
