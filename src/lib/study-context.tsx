import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { CARDS } from '@/data/cards';
import { createProgress, dayKey, gradeCard, isDue, streakLength } from '@/lib/srs';
import { DEFAULT_STATE, loadState, saveState, type StoredState } from '@/lib/storage';
import { SUBJECTS, type Card, type Progress, type ReviewGrade, type Subject } from '@/types';

export interface StudyStats {
  totalCards: number;
  seenCards: number;
  dueCount: number;
  totalReviews: number;
  reviewedToday: number;
  accuracy: number;
  streak: number;
  studiedToday: boolean;
}

interface StudyValue {
  ready: boolean;
  cards: Card[];
  progress: Record<string, Progress>;
  history: string[];
  dailyGoal: number;
  dueCards: Card[];
  dueCount: number;
  /** Cards not yet due, nearest first — used for optional "practice ahead". */
  aheadCards: Card[];
  aheadCount: number;
  dueBySubject: Record<Subject, number>;
  stats: StudyStats;
  grade: (cardId: string, grade: ReviewGrade) => void;
  setDailyGoal: (goal: number) => void;
  resetProgress: () => void;
}

const StudyContext = createContext<StudyValue | null>(null);

function sortByDue(cards: Card[], progress: Record<string, Progress>): Card[] {
  return [...cards].sort((a, b) => {
    const aDue = progress[a.id]?.due ?? '';
    const bDue = progress[b.id]?.due ?? '';
    if (aDue !== bDue) return aDue < bDue ? -1 : 1;
    return a.subject.localeCompare(b.subject);
  });
}

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    void loadState().then((loaded) => {
      if (!mounted) return;
      setState(loaded);
      setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (ready) void saveState(state);
  }, [state, ready]);

  const grade = useCallback((cardId: string, review: ReviewGrade) => {
    setState((prev) => {
      const existing = prev.progress[cardId] ?? createProgress(cardId);
      const next = gradeCard(existing, review);
      const today = dayKey();
      const history = prev.history.includes(today) ? prev.history : [...prev.history, today];
      const dailyCounts = {
        ...prev.dailyCounts,
        [today]: (prev.dailyCounts[today] ?? 0) + 1,
      };

      return {
        ...prev,
        progress: { ...prev.progress, [cardId]: next },
        history,
        dailyCounts,
      };
    });
  }, []);

  const setDailyGoal = useCallback((goal: number) => {
    setState((prev) => ({ ...prev, dailyGoal: Math.max(5, Math.min(100, goal)) }));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({ ...DEFAULT_STATE, dailyGoal: prev.dailyGoal }));
  }, []);

  const value = useMemo<StudyValue>(() => {
    const now = new Date();
    const dueCards = sortByDue(
      CARDS.filter((card) => isDue(state.progress[card.id], now)),
      state.progress
    );

    const aheadCards = sortByDue(
      CARDS.filter((card) => !isDue(state.progress[card.id], now)),
      state.progress
    );

    const dueBySubject = SUBJECTS.reduce(
      (acc, subject) => {
        acc[subject] = dueCards.filter((card) => card.subject === subject).length;
        return acc;
      },
      {} as Record<Subject, number>
    );

    const entries = Object.values(state.progress);
    const totalReviews = entries.reduce((sum, item) => sum + item.reps, 0);
    const totalLapses = entries.reduce((sum, item) => sum + item.lapses, 0);
    const seenCards = entries.filter((item) => item.reps > 0).length;
    const today = dayKey(now);
    const reviewedToday = state.dailyCounts[today] ?? 0;

    return {
      ready,
      cards: CARDS,
      progress: state.progress,
      history: state.history,
      dailyGoal: state.dailyGoal,
      dueCards,
      dueCount: dueCards.length,
      aheadCards,
      aheadCount: aheadCards.length,
      dueBySubject,
      stats: {
        totalCards: CARDS.length,
        seenCards,
        dueCount: dueCards.length,
        totalReviews,
        reviewedToday,
        accuracy: totalReviews === 0 ? 0 : (totalReviews - totalLapses) / totalReviews,
        streak: streakLength(state.history, now),
        studiedToday: reviewedToday > 0 || state.history.includes(today),
      },
      grade,
      setDailyGoal,
      resetProgress,
    };
  }, [ready, state, grade, setDailyGoal, resetProgress]);

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy(): StudyValue {
  const value = useContext(StudyContext);
  if (!value) {
    throw new Error('useStudy must be used inside a StudyProvider');
  }
  return value;
}
