import { Link } from 'react-router-dom';
import type { Post } from '../data/posts';
import './lists.css';

/** Dense index of posts. Titles only on the home page; `excerpt` adds a one-line summary on the writing page. */
export default function WritingIndex({ posts, excerpt = false }: { posts: Post[]; excerpt?: boolean }) {
  return (
    <ul className="idx">
      {posts.map((p) => (
        <li key={p.id}>
          <Link className="idx-row" to={`/posts/${p.id}`}>
            <time className="idx-date">{p.date}</time>
            <span className="idx-title">{p.title}{excerpt && <span className="idx-excerpt">{p.excerpt}</span>}</span>
            <span className="idx-cat">{p.category ?? p.tags[0]}</span>
            <span className="idx-min">{p.readTime.replace(' read', '')}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
