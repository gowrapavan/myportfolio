import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { profile } from '../data/profile';
import './intro.css';

// GitHub serves the avatar at the requested size; 480px stays sharp at 2x inside the 224px frame.
const PORTRAIT = 'https://avatars.githubusercontent.com/u/160145497?v=4&s=520';
const step = (i: number) => ({ '--i': i }) as CSSProperties;

/** The one place with an entrance: the text rises in 60ms steps, once. The portrait is static so it is never the late paint. */
export default function Intro() {
  const edu = profile.education[0];
  return (
    <section id="home" className="wrap intro" aria-label="Introduction">
      <div className="intro-grid">
        <div className="intro-copy">
          <h1 className="intro-name enter" style={step(0)}>{profile.name}</h1>
          <p className="intro-role enter" style={step(1)}>{profile.roleShort}</p>
          <p className="intro-statement enter" style={step(2)}>{profile.statement}</p>
          <div className="intro-actions enter" style={step(3)}>
            <Link className="btn btn-primary" to="/projects">View projects</Link>
            <a className="btn btn-quiet" href={`mailto:${profile.email}`}>Email me</a>
            <span className="intro-links">
              <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </span>
          </div>
        </div>
        <img className="intro-portrait" src={PORTRAIT} width={240} height={240} alt={`Portrait of ${profile.name}`} fetchPriority="high" decoding="async" />
      </div>

      <dl className="facts enter" style={step(4)}>
        <div><dt>Based in</dt><dd>{profile.location}</dd></div>
        <div><dt>Working since</dt><dd>Projects since 2025, freelance clients since early 2026</dd></div>
        <div><dt>Education</dt><dd>{edu.degree.replace('B.Tech in ', 'B.Tech, ')}, {edu.years.slice(-4)}</dd></div>
        <div><dt>Availability</dt><dd>{profile.availability}</dd></div>
      </dl>
    </section>
  );
}
