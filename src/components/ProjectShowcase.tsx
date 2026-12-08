import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Code } from 'lucide-react';
import type { Project, ProjectGroup } from '../data/projects';
import { profile } from '../data/profile';
import './SectionHeader.css';
import './ProjectShowcase.css';

const GROUP_ORDER: ProjectGroup[] = ['Full Stack', 'Frontend', 'AI / Automation', 'Data', 'E-commerce'];

// Tech label -> devicon path. Labels without an icon simply render as text chips.
const ICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const ICONS: Record<string, string> = {
  react: 'react/react-original.svg',
  typescript: 'typescript/typescript-original.svg',
  vite: 'vitejs/vitejs-original.svg',
  express: 'express/express-original.svg',
  'tailwind css': 'tailwindcss/tailwindcss-original.svg',
  python: 'python/python-original.svg',
  'github actions': 'github/github-original.svg',
  playwright: 'playwright/playwright-original.svg',
  'node.js': 'nodejs/nodejs-original.svg',
  supabase: 'supabase/supabase-original.svg',
  'next.js': 'nextjs/nextjs-original.svg',
  'netlify functions': 'netlify/netlify-original.svg',
  postgresql: 'postgresql/postgresql-original.svg',
  opencv: 'opencv/opencv-original.svg',
  pytorch: 'pytorch/pytorch-original.svg',
};
const iconFor = (tech: string) => {
  const key = tech.toLowerCase();
  const hit = ICONS[key] ?? Object.entries(ICONS).find(([k]) => key.startsWith(k))?.[1];
  return hit ? ICON_BASE + hit : undefined;
};
const MAX_CHIPS = 4; // show the first 4 technologies, the rest collapse into +N

const GithubMark = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

function Card({ project }: { project: Project }) {
  // Optimized WebP from /public/projects/. Without one (or if it fails to load) a coloured placeholder is shown.
  const [failed, setFailed] = useState(false);
  const src = project.image && !failed ? project.image : undefined;
  const detail = `/projects/${project.slug}`;
  const internalLive = project.link?.startsWith('/');
  const chips = project.tech.slice(0, MAX_CHIPS);
  const extra = project.tech.length - chips.length;

  return (
    <article className="ps-card">
      <Link to={detail} className="ps-media" tabIndex={-1}>
        {src ? (
          <img
            src={src}
            alt={`${project.title} preview`}
            width={1200}
            height={429}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="ps-ph">
            <Code size={22} aria-hidden />
            <span>{project.title}</span>
          </div>
        )}
      </Link>

      <div className="ps-body">
        <span className="ps-pill">{project.category}</span>
        <h3 className="ps-card-title"><Link to={detail}>{project.title}</Link></h3>
        <p className="ps-card-sum">{project.summary ?? project.description}</p>

        {chips.length > 0 && (
          <ul className="ps-chips" aria-label="Technologies">
            {chips.map((t) => {
              const icon = iconFor(t);
              return (
                <li key={t} className="ps-chip">
                  {icon && <img src={icon} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
                  {t}
                </li>
              );
            })}
            {extra > 0 && <li className="ps-chip">+{extra}</li>}
          </ul>
        )}

        <div className="ps-actions">
          {project.link && (internalLive ? (
            <Link to={project.link} className="ps-btn ps-btn-primary">Live Demo <ArrowUpRight size={14} aria-hidden /></Link>
          ) : (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="ps-btn ps-btn-primary">
              Live Demo <ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="ps-btn ps-btn-outline">
              <GithubMark /> Code
            </a>
          )}
          <Link to={detail} className="ps-btn ps-btn-link">Details <ArrowRight size={14} aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
}

interface ShowcaseProps {
  projects: Project[];
  heading: string;
  accent: string;
  subtitle: string;
  eyebrow?: string;
  as?: 'h1' | 'h2';
  githubCta?: boolean;
}

export default function ProjectShowcase({ projects, heading, accent, subtitle, as: Heading = 'h2', githubCta = false }: ShowcaseProps) {
  const [active, setActive] = useState<'All' | ProjectGroup>('All');
  const headingId = useId();

  const tabs = useMemo(
    () => [
      { label: 'All' as const, count: projects.length },
      ...GROUP_ORDER.map((g) => ({ label: g, count: projects.filter((p) => p.group === g).length })).filter((t) => t.count > 0),
    ],
    [projects],
  );
  const visible = active === 'All' ? projects : projects.filter((p) => p.group === active);

  return (
    <section className="ps" aria-labelledby={headingId}>
      <div className="ps-inner">
        <div className="ps-head">
          <div>
            <Heading id={headingId} className="ps-title">{heading} {accent}</Heading>
            <p className="ps-sub">{subtitle}</p>
          </div>

          <div className="ps-tools">
            <div className="ps-filters" role="group" aria-label="Filter projects by type">
              {tabs.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  aria-pressed={active === t.label}
                  className={`ps-tab${active === t.label ? ' is-active' : ''}`}
                  onClick={() => setActive(t.label)}
                >
                  {t.label} ({t.count})
                </button>
              ))}
            </div>
            {githubCta && (
              <a className="ps-ghbtn" href={profile.links.github} target="_blank" rel="noopener noreferrer">
                <GithubMark /> View all on GitHub <ArrowRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </div>

        <ul className="ps-grid">
          {visible.map((p) => (
            <li key={p.id}><Card project={p} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
