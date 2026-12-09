import { useSyncExternalStore } from 'react';

import type { ClassSession } from '@/data';

/** What a member is training for. Each class is put in one group by its name. */
export type ClassGoal = 'strength' | 'fitness' | 'mobility' | 'running';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

export const goalLabels: Record<ClassGoal, string> = {
  strength: 'Build strength',
  fitness: 'Improve fitness',
  mobility: 'Move better',
  running: 'Run stronger',
};

export const timeLabels: Record<TimeOfDay, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
};

export const timeHints: Record<TimeOfDay, string> = {
  morning: 'Before 12:00',
  afternoon: '12:00 – 16:59',
  evening: 'From 17:00',
};

export function classGoal(c: Pick<ClassSession, 'name'>): ClassGoal {
  const n = c.name.toLowerCase();
  if (n.includes('run')) return 'running';
  if (n.includes('mobility')) return 'mobility';
  if (n.includes('conditioning') || n.includes('hiit') || n.includes('cardio')) return 'fitness';
  return 'strength';
}

export function timeOfDay(c: Pick<ClassSession, 'startsAt'>): TimeOfDay {
  const h = new Date(c.startsAt).getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}

export type ClassFilters = {
  coaches: string[];
  times: TimeOfDay[];
  goals: ClassGoal[];
  clubs: string[];
};

const empty: ClassFilters = { coaches: [], times: [], goals: [], clubs: [] };
let filters: ClassFilters = empty;
const listeners = new Set<() => void>();

export function setClassFilters(next: ClassFilters) {
  filters = next;
  listeners.forEach((l) => l());
}

export function clearClassFilters() {
  setClassFilters(empty);
}

export function useClassFilters() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => filters,
    () => filters,
  );
}

export function activeFilterCount(f: ClassFilters) {
  return f.coaches.length + f.times.length + f.goals.length + f.clubs.length;
}

/** True when the class passes every filter group that has something picked. */
export function matchesFilters(c: ClassSession, f: ClassFilters) {
  if (f.coaches.length && !(c.coach && f.coaches.includes(c.coach.id))) return false;
  if (f.times.length && !f.times.includes(timeOfDay(c))) return false;
  if (f.goals.length && !f.goals.includes(classGoal(c))) return false;
  if (f.clubs.length && !(c.club && f.clubs.includes(c.club))) return false;
  return true;
}
