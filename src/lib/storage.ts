import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Progress } from '@/types';

const STORAGE_KEY = 'lex-recall/v1';

export interface StoredState {
  progress: Record<string, Progress>;
  /** Local day keys (YYYY-MM-DD) on which at least one card was reviewed. */
  history: string[];
  /** Review counts per local day key. */
  dailyCounts: Record<string, number>;
  dailyGoal: number;
}

export const DEFAULT_STATE: StoredState = {
  progress: {},
  history: [],
  dailyCounts: {},
  dailyGoal: 20,
};

export async function loadState(): Promise<StoredState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      progress: parsed.progress ?? {},
      history: parsed.history ?? [],
      dailyCounts: parsed.dailyCounts ?? {},
      dailyGoal: parsed.dailyGoal ?? DEFAULT_STATE.dailyGoal,
    };
  } catch {
    // Corrupt or unavailable storage should never block the app.
    return DEFAULT_STATE;
  }
}

export async function saveState(state: StoredState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Best-effort persistence; keep the session usable even if the write fails.
  }
}
