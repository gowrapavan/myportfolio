import { profile } from '../data/profile';
import { dedupeGroups } from '../lib/skills';
import './skill-list.css';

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

/** Plain grouped list: one row per area, tools as running text. No proficiency claims. */
export default function Skills() {
  return (
    <section id="skills" className="wrap sec" aria-labelledby="skills-h">
      <div className="sec-head">
        <h2 id="skills-h">Skills</h2>
      </div>
      <dl className="skill-rows">
        {groups.map((g) => (
          <div key={g.key} className="skill-row">
            <dt>{g.title}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
