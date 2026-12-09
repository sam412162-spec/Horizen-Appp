import * as SecureStore from 'expo-secure-store';
import { useSyncExternalStore } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

/** App preferences chosen on the Settings screen. */
export interface Preferences {
  /** Light, dark, or follow the phone's setting. */
  theme: ThemeChoice;
  /** Body type used for workout guidance. */
  workoutDefault: 'Male' | 'Female';
}

const KEY = 'horizen.preferences';
const defaults: Preferences = { theme: 'light', workoutDefault: 'Male' };

let prefs: Preferences = defaults;
const listeners = new Set<() => void>();

// Saved on the device: localStorage on web, the secure store on iOS/Android.
function save() {
  const json = JSON.stringify(prefs);
  if (process.env.EXPO_OS === 'web') {
    try {
      globalThis.localStorage?.setItem(KEY, json);
    } catch {}
    return;
  }
  SecureStore.setItemAsync(KEY, json).catch(() => {});
}

function load(json: string | null | undefined) {
  if (!json) return;
  try {
    prefs = { ...defaults, ...JSON.parse(json) };
    listeners.forEach((l) => l());
  } catch {}
}

if (process.env.EXPO_OS === 'web') {
  try {
    load(globalThis.localStorage?.getItem(KEY));
  } catch {}
} else {
  try {
    load(SecureStore.getItem(KEY));
  } catch {
    SecureStore.getItemAsync(KEY).then(load, () => {});
  }
}

export function setPreference<K extends keyof Preferences>(key: K, value: Preferences[K]) {
  prefs = { ...prefs, [key]: value };
  listeners.forEach((l) => l());
  save();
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
