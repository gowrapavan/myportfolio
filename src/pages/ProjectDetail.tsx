import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { profile, SITE_URL } from '../data/profile';
import SEO from '../components/SEO';
import ProjectCover from '../components/ProjectCover';
import { ExtLink } from '../components/ExtLink';
import LiveSiteLink from '../components/LiveSiteLink';
import { STATUS_LABEL } from '../components/projectMeta';
import '../components/projects.css';
import './detail.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <div className="wrap detail">
        <SEO title="Project not found" noindex />
        <h1 className="detail-title">Project not found</h1>
        <p className="detail-lead">No project has the address “{slug}”. <Link className="link" to="/projects">Browse all projects</Link>.</p>
      </div>
    );
  }
  const newer = projects[index - 1];
  const older = projects[index + 1];
  const hasShot = Boolean(project.image);

  return (
    <article className="wrap detail">
      <SEO
        title={project.title}
        description={project.description}
        path={`/projects/${project.slug}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          url: `${SITE_URL}/projects/${project.slug}`,
          author: { '@type': 'Person', name: profile.name, url: SITE_URL },
          keywords: project.tech.join(', '),
          ...(project.github ? { codeRepository: project.github } : {}),
        }}
      />
      <nav className="crumb" aria-label="Breadcrumb">
        <Link className="link" to="/projects">Projects</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.short}</span>
      </nav>

      <h1 className="detail-title">{project.title}</h1>
      <p className="detail-lead">{project.description}</p>

      <dl className="detail-facts">
        {project.status && <div><dt>Status</dt><dd>{STATUS_LABEL[project.status]}</dd></div>}
        <div><dt>Type</dt><dd>{project.category}</dd></div>
        {project.tech.length > 0 && <div className="is-wide"><dt>Stack</dt><dd>{project.tech.join(', ')}</dd></div>}
      </dl>

      {(project.link || project.github || project.relatedRepos?.length) && (
        <p className="detail-actions">
          {project.link && <LiveSiteLink variant="button" title={project.title} link={project.link} mirror={project.mirror}>Visit live site</LiveSiteLink>}
          {project.github && <a className="btn btn-quiet" href={project.github} target="_blank" rel="noopener noreferrer">View source<span className="sr-only"> (opens in a new tab)</span></a>}
          {project.relatedRepos?.map((r) => <ExtLink key={r.url} href={r.url}>{r.label}</ExtLink>)}
        </p>
      )}

      <div className="detail-main">
        <ProjectCover project={project} eager />

        {project.highlights && project.highlights.length > 0 && (
          <section aria-labelledby="notes-h">
            <h2 id="notes-h" className="detail-h">Engineering notes</h2>
            <ul className="notes">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </section>
        )}

        {/* When the screenshot is the cover, the system diagram gets its own section. */}
        {hasShot && project.flow && (
          <section aria-labelledby="flow-h">
            <h2 id="flow-h" className="detail-h">How it works</h2>
            <ol className="flow flow-plain">
              {project.flow.map((s, i) => <li key={s}><span className="flow-n" aria-hidden="true">{i + 1}</span>{s}</li>)}
            </ol>
          </section>
        )}
      </div>

      <nav className="pager" aria-label="More projects">
        {newer ? <Link to={`/projects/${newer.slug}`}><span>Previous</span>{newer.title}</Link> : <span />}
        {older ? <Link to={`/projects/${older.slug}`} className="is-next"><span>Next</span>{older.title}</Link> : <span />}
      </nav>
    </article>
  );
}
