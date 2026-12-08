import { Briefcase, GraduationCap } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { profile } from '../data/profile';
import './Experience.css';

interface Entry {
  title: string;
  org: string;
  date: string;
  desc?: string;
  current?: boolean;
}

// Single source of truth: src/data/profile.ts
const experience: Entry[] = profile.experience.map((x) => ({ ...x }));
const education: Entry[] = profile.education.map((x) => ({ title: x.degree, org: x.school, date: x.years }));

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="tl">
      {items.map((item) => (
        <li key={item.title} className={`tl-item${item.current ? ' is-current' : ''}`}>
          <span className="tl-dot" aria-hidden="true" />
          <h4 className="tl-title">{item.title}</h4>
          <p className="tl-meta">
            <span className="tl-date">{item.date}</span>
            <span className="tl-org">{item.org}</span>
          </p>
          {item.desc && <p className="tl-desc">{item.desc}</p>}
        </li>
      ))}
    </ol>
  );
}

const Experience = () => (
  <div className="exp">
    <div className="exp-inner">
      <SectionHeader
        title="Career and"
        accent="education"
        sub="Freelance work, virtual internships and my education so far."
      />

      <div className="exp-grid">
        <section className="exp-card" aria-labelledby="exp-work">
          <div className="exp-card-head">
            <span className="exp-card-icon"><Briefcase size={18} aria-hidden /></span>
            <h3 id="exp-work" className="exp-card-title">Experience</h3>
          </div>
          <Timeline items={experience} />
        </section>

        <section className="exp-card" aria-labelledby="exp-edu">
          <div className="exp-card-head">
            <span className="exp-card-icon"><GraduationCap size={19} aria-hidden /></span>
            <h3 id="exp-edu" className="exp-card-title">Education</h3>
          </div>
          <Timeline items={education} />
        </section>
      </div>
    </div>
  </div>
);

export default Experience;
