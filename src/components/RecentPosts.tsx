import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Code, Database, FileText, Palette, Settings } from 'lucide-react';
import type { ReactNode } from 'react';
import { posts } from '../data/posts';
import type { Post } from '../data/posts';
import './SectionHeader.css';
import './RecentPosts.css';

// Tag -> icon. Brand icons come from the same devicon CDN the Projects section uses; generic ones use lucide.
const ICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
const BRAND: Record<string, string> = {
  python: 'python/python-original.svg',
  github: 'github/github-original.svg',
  react: 'react/react-original.svg',
  tailwind: 'tailwindcss/tailwindcss-original.svg',
};
const GENERIC: Record<string, ReactNode> = {
  automation: <Settings size={14} aria-hidden />,
  data: <Database size={14} aria-hidden />,
  api: <Code size={14} aria-hidden />,
  'ui/ux': <Palette size={14} aria-hidden />,
};

function TagIcon({ tag }: { tag: string }) {
  const key = tag.toLowerCase();
  if (BRAND[key]) {
    return <img src={ICON_BASE + BRAND[key]} alt="" width={14} height={14} loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />;
  }
  return <>{GENERIC[key] ?? null}</>;
}

function WritingCard({ post }: { post: Post }) {
  const href = `/posts/${post.id}`;
  return (
    <article className="rw-card">
      <Link to={href} className="rw-media" tabIndex={-1}>
        <img src={post.image} alt={post.title} width={1200} height={706} loading="lazy" decoding="async" />
        {post.category && <span className="rw-badge">{post.category}</span>}
      </Link>

      <div className="rw-body">
        <h3 className="rw-card-title"><Link to={href}>{post.title}</Link></h3>
        <p className="rw-card-sum">{post.excerpt}</p>

        <ul className="rw-tags" aria-label="Topics">
          {post.tags.map((t) => (
            <li key={t} className="rw-tag"><TagIcon tag={t} />{t}</li>
          ))}
        </ul>

        <div className="rw-foot">
          <span className="rw-meta"><Calendar size={14} aria-hidden /> {post.date}</span>
          <span className="rw-meta"><Clock size={14} aria-hidden /> {post.readTime}</span>
          <Link to={href} className="rw-read" aria-label={`Read: ${post.title}`}>Read <ArrowRight size={14} aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
}

const RecentPosts = () => {
  const recentPosts = posts.slice(0, 3);

  return (
    <section id="posts" className="rw" aria-labelledby="rw-heading">
      <div className="rw-inner">
        <div className="rw-head">
          <div>
            <h2 id="rw-heading" className="rw-title">Recent writing</h2>
            <p className="rw-sub">Technical articles, project deep-dives, and development insights.</p>
          </div>
          <Link to="/posts" className="rw-all"><FileText size={15} aria-hidden /> View All Posts <ArrowRight size={15} aria-hidden /></Link>
        </div>

        <ul className="rw-grid">
          {recentPosts.map((post) => (
            <li key={post.id}><WritingCard post={post} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RecentPosts;
