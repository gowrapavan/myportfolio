import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import type { Post } from '../data/posts';
import { sizedImage } from '../utils/img';

// Compact article card used on the Posts page. Styles live in pages/PostsPage.css (.pp-*).
const PostCard = ({ post }: { post: Post }) => {
  const href = `/posts/${post.id}`;
  return (
    <article className="pp-card">
      <Link to={href} className="pp-media" tabIndex={-1} aria-hidden="true">
        <img src={sizedImage(post.image, 720)} alt="" width={800} height={300} loading="lazy" decoding="async" />
      </Link>

      <div className="pp-body">
        <h2 className="pp-card-title"><Link to={href}>{post.title}</Link></h2>
        <p className="pp-card-sum">{post.excerpt}</p>

        <ul className="pp-tags" aria-label="Topics">
          {post.tags.slice(0, 3).map((t) => <li key={t} className="pp-tag">{t}</li>)}
        </ul>

        <div className="pp-foot">
          <span className="pp-meta"><Calendar size={13} aria-hidden /> {post.date}</span>
          <span className="pp-meta"><Clock size={13} aria-hidden /> {post.readTime}</span>
          <Link to={href} className="pp-read" aria-label={`Read: ${post.title}`}>Read <ArrowRight size={12} aria-hidden /></Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
