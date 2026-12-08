import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react';
import type { Post } from '../data/posts';

interface Props {
  posts: Post[];
  query: string;
  setQuery: (q: string) => void;
  isOpen: boolean;
  onClose: () => void;
  activeId?: string;
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}

/** Index of all posts beside an article. Fixed panel on desktop, slide-in drawer below 900px. */
export default function PostsSidebar({ posts, query, setQuery, isOpen, onClose, activeId, collapsed, setCollapsed }: Props) {
  const navRef = useRef<HTMLElement>(null);

  // keep the open article visible in the list
  useEffect(() => { navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' }); }, [activeId]);

  // Escape closes the drawer
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && <div className="side-scrim" onClick={onClose} aria-hidden="true" />}
      <aside className={`side${isOpen ? ' is-open' : ''}${collapsed ? ' is-collapsed' : ''}`} aria-label="Writing index">
        <div className="side-head">
          <label className="field">
            <Search size={15} aria-hidden />
            <input type="search" placeholder="Filter posts" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Filter posts" />
          </label>
          <button type="button" className="icon-btn side-collapse" aria-label="Hide index" title="Hide index" onClick={() => { setCollapsed(true); onClose(); }}>
            <PanelLeftClose size={16} aria-hidden />
          </button>
        </div>
        <nav ref={navRef} className="side-nav" aria-label="All posts">
          <ul>
            {posts.map((p) => (
              <li key={p.id}>
                <Link to={`/posts/${p.id}`} className="side-link" aria-current={p.id === activeId ? 'page' : undefined} onClick={onClose}>
                  <span className="side-title">{p.title}</span>
                  <span className="side-date tabular">{p.date}</span>
                </Link>
              </li>
            ))}
            {posts.length === 0 && <li className="side-empty">No post matches “{query}”.</li>}
          </ul>
        </nav>
      </aside>
      {collapsed && (
        <button type="button" className="side-reopen icon-btn" aria-label="Show index" title="Show index" onClick={() => setCollapsed(false)}>
          <PanelLeftOpen size={16} aria-hidden />
        </button>
      )}
    </>
  );
}
