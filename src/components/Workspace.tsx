import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Project, ProjectGroup } from '../data/projects';
import { STATUS_LABEL } from './projectMeta';
import { ExtLink } from './ExtLink';
import { useWide } from '../hooks/useMedia';
import ProjectCover from './ProjectCover';
import './workspace.css';

const GROUP_ORDER: ProjectGroup[] = ['Full Stack', 'Frontend', 'AI / Automation', 'Data', 'E-commerce'];

interface Props {
  projects: Project[];
  id?: string;
  as?: 'h1' | 'h2';
  title: string;
  /** Link shown at the right of the header (e.g. "All projects"). */
  tools?: React.ReactNode;
}

/**
 * Master-detail: a dense list on the left, a preview of the selected project on the right.
 * First click or arrow key selects, a second click or Enter opens the page. Below 900px the preview is dropped
 * and each row is a plain link that shows its own summary.
 */
export default function Workspace({ projects, id, as: Heading = 'h2', title, tools }: Props) {
  const wide = useWide();
  const PvHeading = Heading === 'h1' ? 'h2' : 'h3'; // never skip a level
  const navigate = useNavigate();
  const [group, setGroup] = useState<'All' | ProjectGroup>('All');
  const [picked, setPicked] = useState(projects[0]?.slug);
  const refs = useRef(new Map<string, HTMLAnchorElement>());

  const tabs = useMemo(
    () => [{ label: 'All' as const, n: projects.length }, ...GROUP_ORDER.map((g) => ({ label: g, n: projects.filter((p) => p.group === g).length })).filter((t) => t.n)],
    [projects],
  );
  const visible = group === 'All' ? projects : projects.filter((p) => p.group === group);
  const selected = visible.find((p) => p.slug === picked) ?? visible[0];

  const move = (delta: number) => {
    const i = visible.findIndex((p) => p.slug === selected?.slug);
    const next = visible[Math.min(visible.length - 1, Math.max(0, i + delta))];
    if (next) { setPicked(next.slug); refs.current.get(next.slug)?.focus(); }
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!wide) return;
    if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); move(-1); }
    else if (e.key === 'Home') { e.preventDefault(); move(-99); }
    else if (e.key === 'End') { e.preventDefault(); move(99); }
  };

  return (
    <section id={id} className="wrap sec" aria-labelledby={`${id ?? 'ws'}-h`}>
      <div className="sec-head">
        <Heading id={`${id ?? 'ws'}-h`}>{title}</Heading>
        <span className="sec-count">{visible.length}</span>
        {tools && <div className="sec-tools">{tools}</div>}
      </div>

      <div className="seg" role="group" aria-label="Filter projects by type">
        {tabs.map((t) => (
          <button key={t.label} type="button" className="seg-btn" aria-pressed={group === t.label} onClick={() => setGroup(t.label)}>
            {t.label} <span className="seg-n">{t.n}</span>
          </button>
        ))}
      </div>

      <div className="ws">
        <ul className="ws-list" onKeyDown={onKeyDown}>
          {visible.map((p) => {
            const isSel = wide && p.slug === selected?.slug;
            const href = `/projects/${p.slug}`;
            return (
              <li key={p.slug}>
                <a
                  ref={(el) => { if (el) refs.current.set(p.slug, el); else refs.current.delete(p.slug); }}
                  href={href}
                  className="ws-row"
                  aria-current={isSel ? 'true' : undefined}
                  tabIndex={wide && !isSel ? -1 : 0}
                  onClick={(e) => {
                    if (!wide || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new-tab clicks behave normally
                    e.preventDefault();
                    if (isSel) navigate(href); else setPicked(p.slug);
                  }}
                >
                  <span className="ws-text">
                    <span className="ws-title">{p.title}</span>
                    <span className="ws-meta"><span>{p.group}</span>{p.status && <span>{STATUS_LABEL[p.status]}</span>}</span>
                    <span className="ws-sum">{p.summary ?? p.description}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {wide && selected && (
          <article className="pv" key={selected.slug} aria-label={`Preview: ${selected.title}`}>
            <ProjectCover project={selected} eager />
            <PvHeading className="pv-title">{selected.title}</PvHeading>
            <p className="pv-sum">{selected.summary ?? selected.description}</p>
            <dl className="props">
              {selected.status && <div><dt>Status</dt><dd><span className="mark" data-s={selected.status} aria-hidden="true" /> {STATUS_LABEL[selected.status]}</dd></div>}
              <div><dt>Type</dt><dd>{selected.category}</dd></div>
              {selected.tech.length > 0 && <div><dt>Stack</dt><dd>{selected.tech.join(', ')}</dd></div>}
            </dl>
            <div className="pv-actions">
              <Link className="btn btn-primary" to={`/projects/${selected.slug}`}>Open project page</Link>
              {selected.link && <ExtLink href={selected.link}>Live site</ExtLink>}
              {selected.github && <ExtLink href={selected.github}>Source</ExtLink>}
            </div>
          </article>
        )}
      </div>

      {wide && (
        <p className="ws-hint"><kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> to move, <kbd className="kbd">Enter</kbd> to open the project page.</p>
      )}
    </section>
  );
}
