import { useState } from 'react';
import type { Project } from '../data/projects';

/**
 * What stands in for a thumbnail, in order of preference:
 *  1. the real screenshot (public/projects/*.webp)
 *  2. a diagram of how the system works, when the data describes it (project.flow)
 *  3. a typographic card built from the project's own title, type and stack
 * No stock imagery: a cover is either the work itself or an honest description of it.
 */
export default function ProjectCover({ project, eager = false }: { project: Project; eager?: boolean }) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <img
        className="cover cover-img"
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={1200}
        height={675}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }
  if (project.flow) {
    return (
      <div className="cover cover-flow">
        <p className="cover-kicker">How it works</p>
        <ol className="flow">
          {project.flow.map((s, i) => (
            <li key={s}><span className="flow-n" aria-hidden="true">{i + 1}</span>{s}</li>
          ))}
        </ol>
      </div>
    );
  }
  return (
    <div className="cover cover-type">
      <p className="cover-kicker">{project.category}</p>
      <p className="cover-title">{project.title}</p>
      {project.tech.length > 0 && <p className="cover-tech">{project.tech.join(', ')}</p>}
    </div>
  );
}
