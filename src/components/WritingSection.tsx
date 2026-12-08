import { Link } from 'react-router-dom';
import { posts, featuredPostIds } from '../data/posts';
import WritingIndex from './WritingIndex';

const featured = featuredPostIds.map((id) => posts.find((p) => p.id === id)).filter((p): p is (typeof posts)[number] => Boolean(p));

export default function WritingSection() {
  return (
    <section id="posts" className="wrap sec" aria-labelledby="writing-h">
      <div className="sec-head">
        <h2 id="writing-h">Writing</h2>
        <div className="sec-tools"><Link className="link" to="/posts">View all writing</Link></div>
      </div>
      <WritingIndex posts={featured} />
    </section>
  );
}
