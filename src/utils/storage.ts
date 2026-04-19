import type { CounterEntry, DailyTarget } from '../types';

const COUNTER_KEY = 'sayac_entries';
const TARGET_KEY = 'sayac_targets';

export function loadEntries(): CounterEntry[] {
  try {
    const raw = localStorage.getItem(COUNTER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CounterEntry[];
    return parsed.map(e => ({
      ...e,
      createdAt: new Date(e.createdAt),
      updatedAt: new Date(e.updatedAt),
    }));
  } catch {
    return [];
  }
}

export function saveEntries(entries: CounterEntry[]): void {
  localStorage.setItem(COUNTER_KEY, JSON.stringify(entries));
}

export function loadTargets(): DailyTarget[] {
  try {
    const raw = localStorage.getItem(TARGET_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as DailyTarget[];
  } catch {
    return [];
  }
}

export function saveTargets(targets: DailyTarget[]): void {
  localStorage.setItem(TARGET_KEY, JSON.stringify(targets));
}

export function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}
