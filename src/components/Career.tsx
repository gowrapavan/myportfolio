import { profile } from '../data/profile';
import './career.css';

interface Row { title: string; org: string; when: string; desc?: string }

const work: Row[] = profile.experience.map((e) => ({ title: e.title, org: e.org, when: e.date, desc: e.desc }));
const study: Row[] = profile.education.map((e) => ({ title: e.degree, org: e.school, when: e.years }));

function Rows({ label, rows }: { label: string; rows: Row[] }) {
  return (
    <>
      <h3 className="c-group">{label}</h3>
      <ol>
        {rows.map((r) => (
          <li key={r.title} className="c-row">
            <p className="c-when tabular">{r.when}</p>
            <div>
              <h4 className="c-title">{r.title}</h4>
              <p className="c-org">{r.org}</p>
              {r.desc && <p className="c-desc">{r.desc}</p>}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

/** Work and study as dated lists. No chart: with two jobs and a degree, a plain list says it faster and more honestly. */
export default function Career() {
  return (
    <section id="experience" className="wrap sec" aria-labelledby="career-h">
      <div className="sec-head"><h2 id="career-h">Experience and education</h2></div>
      <p className="sec-note">{profile.experienceNote}</p>
      <Rows label="Work" rows={work} />
      <Rows label="Education" rows={study} />
    </section>
  );
}
