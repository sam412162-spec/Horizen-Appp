import { useSyncExternalStore } from 'react';

/**
 * Whether the floating tab bar is shrunk to its small button. Pages scrolled
 * down collapse it, like Apple Music; scrolling back up, reaching the top or
 * tapping the button opens it again.
 */
let collapsed = false;
const listeners = new Set<() => void>();

export function setTabBarCollapsed(next: boolean) {
  if (next === collapsed) return;
  collapsed = next;
  listeners.forEach((l) => l());
}

export function useTabBarCollapsed() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => collapsed,
    () => collapsed,
  );
}

let lastY = 0;

/** Feed a scroll view's offset here: down past the top collapses, up expands. */
export function trackTabBarScroll(y: number) {
  const delta = y - lastY;
  if (y < 40) setTabBarCollapsed(false);
  else if (delta > 8) setTabBarCollapsed(true);
  else if (delta < -8) setTabBarCollapsed(false);
  if (Math.abs(delta) > 8 || y < 40) lastY = y;
}

export function resetTabBarScroll() {
  lastY = 0;
  setTabBarCollapsed(false);
}
