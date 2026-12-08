import { useSyncExternalStore } from 'react';

// Tiny shared store: the rail, the mobile bar and the keyboard shortcut all open the same palette.
let open = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
export const palette = {
  set(v: boolean) { if (open !== v) { open = v; emit(); } },
  toggle() { palette.set(!open); },
};
export const usePaletteOpen = () =>
  useSyncExternalStore((cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; }, () => open, () => false);

export const isMac = () => typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);
export const modKey = () => (isMac() ? '⌘' : 'Ctrl');
