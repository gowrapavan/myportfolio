import { useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { modKey, palette } from '../hooks/usePalette';
import { profile } from '../data/profile';
import { NAV, SECTIONS, type NavItem } from './nav';
import Footer from './Footer';
import './shell.css';

const fullBleed = (path: string) => /^\/(logs|goal4u|ziloplay)$/.test(path);

/** Which home section is current: the last one whose top has passed 30% of the viewport; the last one at the page bottom. */
function useActiveSection(enabled: boolean): string {
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      let current = SECTIONS[0].id!;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id!);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.3) current = s.id!;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1].id!;
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [enabled]);
  return active;
}

function NavList({ onNavigate, active, path }: { onNavigate?: () => void; active: string; path: string }) {
  const isHome = path === '/';
  return (
    <ul className="nav-list">
      {NAV.map((n: NavItem) => {
        const current = n.id ? isHome && active === n.id : path === n.to || path.startsWith(`${n.to}/`);
        return (
          <li key={n.to}>
            <Link
              to={n.to}
              className="nav-link"
              aria-current={current ? (n.id ? 'location' : 'page') : undefined}
              onClick={(e) => {
                onNavigate?.();
                // already on the home page: scroll without a route change
                if (isHome && n.id) {
                  e.preventDefault();
                  history.replaceState(null, '', `/#${n.id}`);
                  document.getElementById(n.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                }
              }}
            >
              {n.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ThemeButton({ withLabel }: { withLabel?: boolean }) {
  const [theme, toggle] = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';
  const Icon = theme === 'dark' ? Sun : Moon;
  return (
    <button type="button" className={withLabel ? 'nav-link nav-btn' : 'icon-btn'} onClick={toggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      <Icon size={18} aria-hidden />
      {withLabel && <span>{next === 'dark' ? 'Dark theme' : 'Light theme'}</span>}
    </button>
  );
}

export default function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const active = useActiveSection(pathname === '/');
  // The sheet remembers the route it was opened on, so navigating closes it without an effect.
  const [sheetPath, setSheetPath] = useState<string | null>(null);
  const sheetOpen = sheetPath === pathname;

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSheetPath(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="bar">
        <div className="bar-in wrap">
          <Link to="/" className="bar-brand" aria-label={`${profile.name}, home`}>
            <span className="monogram" aria-hidden="true">GP</span>
            <span className="bar-name">{profile.name}</span>
          </Link>
          <nav aria-label="Main" className="bar-nav"><NavList active={active} path={pathname} /></nav>
          <div className="bar-tools">
            <button type="button" className="bar-search" onClick={() => palette.set(true)} aria-label="Search and jump to anything" aria-keyshortcuts="Control+K Meta+K" title={`Search (${modKey()} K)`}>
              <Search size={16} aria-hidden /><kbd className="kbd" aria-hidden="true">{modKey()} K</kbd>
            </button>
            <button type="button" className="icon-btn bar-search-icon" aria-label="Search and jump to anything" onClick={() => palette.set(true)}><Search size={18} aria-hidden /></button>
            <span className="bar-theme"><ThemeButton /></span>
            <a className="btn btn-primary btn-sm bar-cta" href={`mailto:${profile.email}`}>Email me</a>
            <button type="button" className="icon-btn bar-menu" aria-label={sheetOpen ? 'Close menu' : 'Open menu'} aria-expanded={sheetOpen} aria-controls="sheet" onClick={() => setSheetPath(sheetOpen ? null : pathname)}>
              {sheetOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {sheetOpen && (
        <>
          <div className="scrim" onClick={() => setSheetPath(null)} aria-hidden="true" />
          <div id="sheet" className="sheet" role="dialog" aria-label="Site navigation">
            <nav aria-label="Mobile"><NavList active={active} path={pathname} onNavigate={() => setSheetPath(null)} /></nav>
            <div className="sheet-foot">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me</a>
              <ThemeButton withLabel />
            </div>
          </div>
        </>
      )}

      <main id="main" tabIndex={-1} className={fullBleed(pathname) ? 'main is-bleed' : 'main'}>{children}</main>
      {!fullBleed(pathname) && <Footer />}
    </div>
  );
}
