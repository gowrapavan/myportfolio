import { useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { posts } from '../data/posts';
import { dedupeGroups, postsTagged, projectsUsing } from '../lib/skills';
import './matrix.css';

type Key = keyof typeof profile.skills;
const ORDER: { key: Key; title: string; extra?: Key }[] = [
  { key: 'languages', title: 'Languages' },
  { key: 'frontend', title: 'Front end' },
  { key: 'backend', title: 'Back end and data' },
  { key: 'automation', title: 'Automation' },
  { key: 'ai', title: 'AI and LLM APIs' },
  { key: 'tools', title: 'Tools and other', extra: 'other' },
];

// Dedupe in reading order (Vite is listed under Front end and Tools), then balance two columns by row count.
const groups = dedupeGroups(ORDER.map((g) => ({ key: g.key as string, title: g.title, items: [...profile.skills[g.key], ...(g.extra ? profile.skills[g.extra] : [])] as readonly string[] })));
const pick = (keys: string[]) => groups.filter((g) => keys.includes(g.key));
const COLUMNS = [pick(['languages', 'frontend', 'backend', 'ai']), pick(['automation', 'tools'])];

function Table({ tableGroups, hot, setHot }: { tableGroups: typeof groups; hot: number | null; setHot: (n: number | null) => void }) {
  const span = projects.length + 1; // skill + project columns + posts (the "Used in" column only exists on phones)
  return (
    <table className="matrix" onMouseLeave={() => setHot(null)}>
      <caption className="sr-only">Skills, and the projects and posts that show them</caption>
      <thead>
        <tr>
          <th scope="col" className="m-skill"><span className="sr-only">Skill</span></th>
          {projects.map((p, c) => (
            <th scope="col" key={p.slug} className="m-col" data-hot={hot === c || undefined} title={p.title}><span className="m-col-text">{p.short}</span></th>
          ))}
          <th scope="col" className="m-posts">Posts</th>
          <th scope="col" className="m-used">Used in</th>
        </tr>
      </thead>
      {tableGroups.map((g) => (
        <tbody key={g.key}>
          <tr className="m-group"><th scope="colgroup" colSpan={span + 1}>{g.title}</th></tr>
          {g.items.map((skill) => {
            const used = projectsUsing(skill, projects);
            const tagged = postsTagged(skill, posts);
            return (
              <tr key={skill}>
                <th scope="row" className="m-skill">{skill}</th>
                {projects.map((p, c) => {
                  const yes = used.includes(p);
                  return (
                    <td key={p.slug} className="m-cell" data-hot={hot === c || undefined} onMouseEnter={() => setHot(c)}>
                      {yes && <><span className="dot" aria-hidden="true" /><span className="sr-only">Used in {p.title}</span></>}
                    </td>
                  );
                })}
                <td className="m-posts tabular">
                  {tagged.length > 0 && <Link className="link" to={`/posts?tag=${encodeURIComponent(tagged[0].tags.find((t) => t.toLowerCase() === skill.toLowerCase().replace(/\s*\(.*\)/, '')) ?? skill)}`}>{tagged.length}<span className="sr-only"> {tagged.length === 1 ? 'post' : 'posts'} tagged {skill}</span></Link>}
                </td>
                <td className="m-used">{used.length ? used.map((p) => p.short).join(', ') : ''}</td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}

/** Skills as evidence, not self-rating: a dot means the tool is in that project's stack. Nothing here is a proficiency claim. */
export default function SkillMatrix() {
  const [hot, setHot] = useState<number | null>(null);
  return (
    <section id="skills" className="wrap sec" aria-labelledby="skills-h">
      <div className="sec-head">
        <h2 id="skills-h">Skills</h2>
        <p className="sec-tools">
          <span className="only-wide">A dot marks a project whose stack includes the tool. The last column counts posts tagged with it.</span>
          <span className="only-narrow">Projects in this portfolio whose stack includes each tool.</span>
        </p>
      </div>
      <div className="matrix-grid">
        {COLUMNS.map((tg, i) => <div className="matrix-scroll" key={i}><Table tableGroups={tg} hot={hot} setHot={setHot} /></div>)}
      </div>
    </section>
  );
}
