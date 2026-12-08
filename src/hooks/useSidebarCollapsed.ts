import { useCallback, useState } from 'react';

const KEY = 'posts-sidebar-collapsed';

// Remembers whether the desktop posts sidebar is hidden. Storage can be unavailable, so every access is guarded.
export function useSidebarCollapsed(): [boolean, (v: boolean) => void] {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
  const set = useCallback((v: boolean) => {
    setCollapsed(v);
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch { /* ignore */ }
  }, []);
  return [collapsed, set];
}
