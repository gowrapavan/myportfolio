import { useCallback, useSyncExternalStore } from 'react';

const KEY = 'posts-theme';
const EVENT = 'posts-theme-change';

function read(): 'light' | 'dark' {
  try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb); };
}

// Light/dark theme for the Posts pages only (desktop). Shared by the navbar, sidebar and page via localStorage.
export function usePostsTheme(): ['light' | 'dark', () => void] {
  const theme = useSyncExternalStore(subscribe, read, () => 'light' as const);
  const toggle = useCallback(() => {
    try { localStorage.setItem(KEY, read() === 'dark' ? 'light' : 'dark'); } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [theme, toggle];
}
