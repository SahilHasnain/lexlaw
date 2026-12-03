import type { Progress, ReviewGrade } from '@/types';

export const DEFAULT_EASE = 2.5;
export const MIN_EASE = 1.3;
export const MAX_EASE = 2.8;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_INTERVAL_DAYS = 365;

function clampEase(ease: number): number {
  return Math.min(MAX_EASE, Math.max(MIN_EASE, ease));
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

/** A brand-new card is due immediately. */
export function createProgress(cardId: string, now: Date = new Date()): Progress {
  return {
    cardId,
    ease: DEFAULT_EASE,
    interval: 0,
    reps: 0,
    lapses: 0,
    due: now.toISOString(),
  };
}

/**
 * Simplified SM-2 scheduler.
 *
 * - again: ease drops, lapses go up, card is due again straight away.
 * - good:  interval grows by the ease factor.
 * - easy:  like good, but with a 1.3x bonus and a small ease bump.
 *
 * Deliberately simple: a working bad algorithm beats an unfinished perfect one.
 */
export function gradeCard(
  progress: Progress,
  grade: ReviewGrade,
  now: Date = new Date()
): Progress {
  let { ease, interval, reps, lapses } = progress;

  if (grade === 'again') {
    ease = clampEase(ease - 0.2);
    interval = 0;
    reps += 1;
    lapses += 1;
  } else {
    reps += 1;

    if (reps === 1) {
      interval = 1;
    } else if (reps === 2) {
      interval = grade === 'easy' ? 4 : 2;
    } else {
      const bonus = grade === 'easy' ? 1.3 : 1;
      interval = Math.round(Math.max(1, interval) * ease * bonus);
    }

    if (grade === 'easy') {
      ease = clampEase(ease + 0.05);
    }

    interval = Math.min(MAX_INTERVAL_DAYS, Math.max(1, interval));
  }

  return {
    ...progress,
    ease,
    interval,
    reps,
    lapses,
    due: addDays(now, interval).toISOString(),
    lastReviewed: now.toISOString(),
  };
}

/** True when a card has no history yet, or its due date has passed. */
export function isDue(progress: Progress | undefined, now: Date = new Date()): boolean {
  if (!progress) return true;
  return new Date(progress.due).getTime() <= now.getTime();
}

/** Local calendar day key, e.g. 2026-12-02. */
export function dayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Length of the current streak from a list of day keys, including today or yesterday. */
export function streakLength(history: string[], now: Date = new Date()): number {
  if (history.length === 0) return 0;

  const days = new Set(history);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // A streak survives if the last review was today or yesterday.
  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor))) return 0;
  }

  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
