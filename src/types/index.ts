export interface CounterEntry {
  id: string;
  value: number;
  label: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DailyTarget {
  date: string; // YYYY-MM-DD
  target: number;
}

export interface CounterStats {
  weeklyAverage: number;
  lastEntry: string; // formatted date string
}
