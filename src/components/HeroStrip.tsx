import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { heroTech } from './heroTech';
import { posts } from '../data/posts';
import { featuredProjects } from '../data/projects';
import { sizedImage } from '../utils/img';

/** Bottom of the hero: the technology stack, then the newest article and project (read from the site's own data). */
export default function HeroStrip() {
  const post = posts[0];
  const project = featuredProjects[0];

  return (
    <div className="hero-strip rise" style={{ '--d': '420ms' } as CSSProperties}>
      <div className="strip-inner">
        <ul className="stack" aria-label="Technology stack">
          {heroTech.map((t) => (
            <li key={t.name} className="stack-item">
              <span className="stack-chip">
                <img src={t.icon} alt="" width={26} height={26} loading="lazy" decoding="async" className={t.mono ? 'mono' : undefined}
                  onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
              </span>
              <span className="stack-label">{t.name}</span>
            </li>
          ))}
        </ul>

        <div className="latest">
          {post && (
            <Link to={`/posts/${post.id}`} className="latest-card">
              <img src={sizedImage(post.image, 720)} alt="" width={52} height={52} loading="lazy" decoding="async" />
              <span className="latest-text">
                <span className="latest-eyebrow">Latest post</span>
                <span className="latest-title">{post.title}</span>
                <span className="latest-meta">{post.date} · {post.readTime}</span>
              </span>
            </Link>
          )}
          {project && (
            <Link to={`/projects/${project.slug}`} className="latest-card">
              {project.image ? <img src={project.image} alt="" width={52} height={52} loading="lazy" decoding="async" /> : <span className="latest-ph" aria-hidden="true" />}
              <span className="latest-text">
                <span className="latest-eyebrow">Featured project</span>
                <span className="latest-title">{project.title}</span>
                <span className="latest-meta">{project.category}</span>
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
