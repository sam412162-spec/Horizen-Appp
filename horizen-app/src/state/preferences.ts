import { useSyncExternalStore } from 'react';

/** App preferences chosen on the Settings screen. Kept in memory for this test version. */
export interface Preferences {
  /** Body type used for workout guidance. */
  workoutDefault: 'Male' | 'Female';
}

let prefs: Preferences = { workoutDefault: 'Male' };
const listeners = new Set<() => void>();

export function setPreference<K extends keyof Preferences>(key: K, value: Preferences[K]) {
  prefs = { ...prefs, [key]: value };
  listeners.forEach((l) => l());
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => prefs,
    () => prefs,
  );
}
