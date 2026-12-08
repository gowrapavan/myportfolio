import { useSyncExternalStore } from 'react';

/** Subscribe to a CSS media query. Server/first render assumes `fallback`. */
export function useMedia(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

export const useWide = () => useMedia('(min-width: 900px)', true);
