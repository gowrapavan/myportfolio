import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project, ProjectGroup } from '../data/projects';
import { STATUS_LABEL } from './projectMeta';
import { ExtLink } from './ExtLink';
import LiveSiteLink from './LiveSiteLink';
import './projects.css';

const GROUP_ORDER: ProjectGroup[] = ['Full Stack', 'Frontend', 'AI / Automation', 'Data', 'E-commerce'];

/** Small cover for a row: the real screenshot, or a plain tile with the project's own name when there is none. */
function Thumb({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed) {
    return <img className="pj-thumb" src={project.image} alt="" width={1200} height={675} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
  }
  return (
    <div className="pj-thumb pj-tile" aria-hidden="true">
      <span>{project.title}</span>
    </div>
  );
}

interface Props {
  projects: Project[];
  /** Show the type filter (the full list); the home page shows a fixed selection without it. */
  filter?: boolean;
}

/** One row per project: screenshot, name, one-line summary, stack, links. The whole row opens the project page. */
export default function ProjectList({ projects, filter = false }: Props) {
  const [group, setGroup] = useState<'All' | ProjectGroup>('All');
  const tabs = useMemo(() => ['All' as const, ...GROUP_ORDER.filter((g) => projects.some((p) => p.group === g))], [projects]);
  const visible = group === 'All' ? projects : projects.filter((p) => p.group === group);

  return (
    <>
      {filter && (
        <div className="seg" role="group" aria-label="Filter projects by type">
          {tabs.map((t) => (
            <button key={t} type="button" className="seg-btn" aria-pressed={group === t} onClick={() => setGroup(t)}>{t}</button>
          ))}
        </div>
      )}
      <ul className="pj-list">
        {visible.map((p) => (
          <li key={p.slug} className="pj">
            <Thumb project={p} />
            <div className="pj-body">
              <h3 className="pj-title"><Link className="pj-link" to={`/projects/${p.slug}`}>{p.title}</Link></h3>
              <p className="pj-meta">{p.group}{p.status && p.status !== 'live' ? `, ${STATUS_LABEL[p.status].toLowerCase()}` : ''}</p>
              <p className="pj-sum">{p.summary ?? p.description}</p>
              {p.tech.length > 0 && <p className="pj-tech">{p.tech.slice(0, 5).join(', ')}</p>}
              {(p.link || p.github) && (
                <p className="pj-links">
                  {p.link && <LiveSiteLink title={p.title} link={p.link} mirror={p.mirror}>Live site</LiveSiteLink>}
                  {p.github && <ExtLink href={p.github}>Source</ExtLink>}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
