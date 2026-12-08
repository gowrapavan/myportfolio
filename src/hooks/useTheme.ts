import { useCallback, useEffect, useSyncExternalStore } from 'react';

const KEY = 'site-theme';
const EVENT = 'site-theme-change';
type Theme = 'light' | 'dark';

function read(): Theme {
  try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; } catch { return 'light'; }
}
const CHROME: Record<Theme, string> = { light: '#f3f6fa', dark: '#080f26' };
function apply(t: Theme) {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME[t]);
}
function subscribe(cb: () => void) {
  const on = () => { apply(read()); cb(); };
  window.addEventListener(EVENT, on);
  window.addEventListener('storage', on);
  return () => { window.removeEventListener(EVENT, on); window.removeEventListener('storage', on); };
}

// Site-wide light/dark theme. The choice is saved in localStorage and applied as <html data-theme="…">
// (index.html applies it before first paint so there is no flash).
export function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore(subscribe, read, () => 'light' as Theme);
  useEffect(() => { apply(theme); }, [theme]);
  const toggle = useCallback(() => {
    try { localStorage.setItem(KEY, read() === 'dark' ? 'light' : 'dark'); } catch { /* ignore */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [theme, toggle];
}
