import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every route change: jump to the top instantly (no long smooth scroll), or, when the URL has a #hash such as
 * /#projects, bring that section into view and move keyboard focus there so Tab continues from it.
 * The offset below the mobile bar comes from `scroll-padding-top` in base.css.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return; }
    const id = decodeURIComponent(hash.slice(1));
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return; }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    }, 40);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
}
