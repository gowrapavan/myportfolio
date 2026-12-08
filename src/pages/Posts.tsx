import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { posts } from '../data/posts';
import { byYear, topicCounts } from '../lib/posts';
import WritingIndex from '../components/WritingIndex';
import SEO from '../components/SEO';
import './writing.css';

const TOPICS = topicCounts(posts).slice(0, 14);

export default function Posts() {
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag') ?? '';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) =>
      (!tag || p.tags.some((t) => t.toLowerCase() === tag.toLowerCase())) &&
      (!q || [p.title, p.excerpt, p.content, p.tags.join(' ')].join(' ').toLowerCase().includes(q)),
    );
  }, [query, tag]);
  const years = useMemo(() => byYear(filtered), [filtered]);
  const setTag = (t: string) => setParams(t && t !== tag ? { tag: t } : {}, { replace: true });

  return (
    <div className="page">
      <SEO
        title="Notes & Technical Writing"
        description="Technical notes on React, serverless data pipelines, AI automation workflows and building production web apps."
      />
      <section className="wrap sec" aria-labelledby="writing-h">
        <div className="sec-head">
          <h1 id="writing-h">Writing</h1>
          <div className="sec-tools">
            <label className="field field-wide">
              <Search size={15} aria-hidden />
              <input type="search" placeholder="Search titles and text" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search writing" />
              
            </label>
          </div>
        </div>
        <p className="lede">Practical write-ups on automation, reliable data pipelines and the projects I build.</p>

        <div className="writing-grid">
          <aside className="topics" aria-label="Topics">
            <h2 className="topics-h">Topics</h2>
            <ul>
              {TOPICS.map((t) => (
                <li key={t.tag}>
                  <button type="button" className="topic" aria-pressed={tag.toLowerCase() === t.tag.toLowerCase()} onClick={() => setTag(t.tag)}>
                    <span>{t.tag}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="writing-main">
            {years.map((g) => (
              <section key={g.year} aria-labelledby={`y-${g.year}`}>
                <h2 id={`y-${g.year}`} className="year tabular">{g.year}</h2>
                <WritingIndex posts={g.posts} excerpt />
              </section>
            ))}
            {filtered.length === 0 && (
              <p className="empty" role="status">
                No post matches{query ? ` “${query}”` : ''}{tag ? ` in ${tag}` : ''}.{' '}
                <button type="button" className="link link-btn" onClick={() => { setQuery(''); setParams({}, { replace: true }); }}>Clear filters</button>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
