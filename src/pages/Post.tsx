import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { posts } from '../data/posts';
import { headingsOf } from '../lib/posts';
import { sizedImage } from '../utils/img';
import { profile, SITE_URL } from '../data/profile';
import SEO from '../components/SEO';
import './writing.css';

/** Own screenshots only (local paths). Stock photos are not rendered: the data keeps them for link previews only. */
const ownImage = (src: string) => src.startsWith('/');

function useActiveHeading(ids: string[]): string {
  const [active, setActive] = useState('');
  const key = ids.join('|');
  useEffect(() => {
    if (ids.length < 3) return;
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-10% 0px -75% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return active;
}

const Post = () => {
  const { id } = useParams();
  const index = posts.findIndex((p) => p.id === id);
  const post = posts[index];
  const newer = posts[index - 1] ?? null;
  const older = posts[index + 1] ?? null;

  const headings = useMemo(() => (post ? headingsOf(post.content) : []), [post]);
  const active = useActiveHeading(headings.map((h) => h.id));

  if (!post) {
    return (
      <div className="post-col">
        <SEO title="Post not found" noindex />
        <p className="empty">No post has the address “{id}”. <Link className="link" to="/posts">Browse all writing</Link>.</p>
      </div>
    );
  }

  return (
    <div className="post-col">
      <SEO
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          image: post.image,
          datePublished: Number.isNaN(Date.parse(post.date)) ? undefined : new Date(post.date).toISOString().slice(0, 10),
          author: { '@type': 'Person', name: profile.name, url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/posts/${post.id}`,
        }}
      />
      <div className="post-grid">
          <article className="post" key={post.id}>
            <nav className="crumb" aria-label="Breadcrumb">
              <Link className="link" to="/posts">Writing</Link>
              {post.category && <><span aria-hidden="true">/</span><span>{post.category}</span></>}
            </nav>
            <h1 className="post-title">{post.title}</h1>
            <p className="post-meta tabular">
              <time>{post.date}</time>
              <span>{post.readTime}</span>
              <span className="post-tags">
                {post.tags.map((t) => <Link key={t} className="link link-quiet" to={`/posts?tag=${encodeURIComponent(t)}`}>{t}</Link>)}
              </span>
            </p>

            {ownImage(post.image) && (
              <figure className="post-fig">
                <img src={sizedImage(post.image, 1400)} alt={post.imageAlt ?? `Screenshot from ${post.title}`} width={1400} height={700} decoding="async" />
              </figure>
            )}

            <div className="prose"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={{ pre: (props) => <pre tabIndex={0} {...props} /> }}>{post.content}</ReactMarkdown></div>

            <nav className="pager" aria-label="More posts">
              {newer ? <Link to={`/posts/${newer.id}`}><span>Newer</span>{newer.title}</Link> : <span />}
              {older ? <Link to={`/posts/${older.id}`} className="is-next"><span>Older</span>{older.title}</Link> : <span />}
            </nav>
          </article>

          {headings.length >= 3 && (
            <nav className="toc" aria-label="On this page">
              <p className="toc-h">On this page</p>
              <ol>
                {headings.map((h) => (
                  <li key={h.id}><a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}>{h.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
      </div>
    </div>
  );
};

export default Post;
