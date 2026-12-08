import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { palette, usePaletteOpen, modKey } from '../hooks/usePalette';
import { useTheme } from '../hooks/useTheme';
import { projects } from '../data/projects';
import { posts } from '../data/posts';
import { profile } from '../data/profile';
import { search, type PaletteItem } from '../lib/palette';
import { PAGES, SECTIONS } from './nav';
import './palette.css';

/** Everything the palette can jump to, built from the same data the pages render. */
const ALL: PaletteItem[] = [
  ...SECTIONS.map((s) => ({ id: `s-${s.id}`, group: 'Go to' as const, label: s.label })),
  ...PAGES.map((p) => ({ id: `p-${p.to}`, group: 'Go to' as const, label: p.label, to: p.to })),
  ...projects.map((p) => ({ id: `proj-${p.slug}`, group: 'Projects' as const, label: p.title, hint: p.group, keywords: [...p.tech, p.category].join(' '), to: `/projects/${p.slug}` })),
  ...posts.map((p) => ({ id: `post-${p.id}`, group: 'Writing' as const, label: p.title, hint: p.date, keywords: p.tags.join(' '), to: `/posts/${p.id}` })),
];

export default function CommandPalette() {
  const open = usePaletteOpen();
  // Mounted only while open: nothing runs for visitors who never press the shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.toggle(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return open ? <Dialog /> : null;
}

function Dialog() {
  const navigate = useNavigate();
  const [theme, toggleTheme] = useTheme();
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const uid = useId();

  const items = useMemo<PaletteItem[]>(() => [
    ...ALL,
    { id: 'a-twin', group: 'Actions', label: 'Ask the AI Twin', hint: 'Chat', action: 'twin', keywords: 'chat assistant bot question' },
    { id: 'a-theme', group: 'Actions', label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme', action: 'theme', keywords: 'dark light mode appearance' },
    { id: 'a-email', group: 'Actions', label: 'Send an email', hint: profile.email, action: 'email', keywords: 'contact hire' },
    { id: 'a-gh', group: 'Actions', label: 'Open GitHub profile', action: 'github', keywords: 'code repositories' },
    { id: 'a-li', group: 'Actions', label: 'Open LinkedIn profile', action: 'linkedin' },
  ], [theme]);

  const results = useMemo(() => search(items, query), [items, query]);

  // Return focus to whatever opened the palette once it closes.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => before?.focus?.();
  }, []);

  useEffect(() => { listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }); }, [cursor, results]);

  const close = useCallback(() => palette.set(false), []);
  const run = useCallback((item: PaletteItem) => {
    close();
    if (item.to) navigate(item.to);
    else if (item.action === 'theme') toggleTheme();
    else if (item.action === 'twin') window.dispatchEvent(new Event('twin:open'));
    else if (item.action === 'email') window.location.href = `mailto:${profile.email}`;
    else if (item.action === 'github') window.open(profile.links.github, '_blank', 'noopener,noreferrer');
    else if (item.action === 'linkedin') window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer');
  }, [close, navigate, toggleTheme]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(c + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
    else if (e.key === 'Home') { e.preventDefault(); setCursor(0); }
    else if (e.key === 'End') { e.preventDefault(); setCursor(results.length - 1); }
    else if (e.key === 'Enter' && results[cursor]) { e.preventDefault(); run(results[cursor]); }
    else if (e.key === 'Tab') e.preventDefault(); // focus stays in the input: it is the only control
  };

  const listId = `${uid}-list`;
  return (
    <>
      <div className="pal-scrim" onClick={close} aria-hidden="true" />
      <div className="pal" role="dialog" aria-modal="true" aria-label="Search and jump to anything" onKeyDown={onKeyDown}>
        <div className="pal-input">
          <Search size={18} aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
            placeholder="Jump to a project, post or section"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[cursor] ? `${uid}-${results[cursor].id}` : undefined}
            aria-autocomplete="list"
            aria-label="Search"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="kbd" aria-hidden="true">Esc</kbd>
        </div>
        <ul className="pal-list" id={listId} role="listbox" aria-label="Results" ref={listRef}>
          {results.map((r, i) => {
            const heading = r.group !== results[i - 1]?.group ? r.group : null;
            return (
              <li key={r.id} role="presentation">
                {heading && <p className="pal-group" aria-hidden="true">{heading}</p>}
                <div
                  id={`${uid}-${r.id}`}
                  role="option"
                  aria-selected={i === cursor}
                  className="pal-item"
                  onMouseMove={() => i !== cursor && setCursor(i)}
                  onClick={() => run(r)}
                >
                  <span className="pal-label"><span className="sr-only">{r.group}: </span>{r.label}</span>
                  {r.hint && <span className="pal-hint">{r.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>
        {results.length === 0 && <p className="pal-empty" role="status">Nothing matches “{query}”. Try a project name, a topic or a section.</p>}
        <div className="pal-foot" aria-hidden="true">
          <span><kbd className="kbd">↑</kbd><kbd className="kbd">↓</kbd> move</span>
          <span><kbd className="kbd">Enter</kbd> open</span>
          <span><kbd className="kbd">{modKey()} K</kbd> close</span>
        </div>
      </div>
    </>
  );
}
