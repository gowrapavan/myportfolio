import { profile } from '../data/profile';

/** Quiet end-of-page block. Contact details come from data/profile.ts. */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <p className="footer-lead">{profile.availability}.</p>
        <p className="footer-line">
          <a className="link" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="link" href={profile.phoneHref}>{profile.phone}</a>
          <a className="link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
        <p className="footer-fine">© {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.</p>
      </div>
    </footer>
  );
}
