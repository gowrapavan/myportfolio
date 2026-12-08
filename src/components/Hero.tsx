import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone, FaArrowRight } from 'react-icons/fa';
import { profile } from '../data/profile';
import HeroDust from './HeroDust';
import HeroVisual from './HeroVisual';
import HeroStrip from './HeroStrip';
import './Hero.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/**
 * First impression of the site. Uses the portfolio's own palette (sky blue, navy, slate) in both the light and the dark theme:
 * every colour below is a CSS variable defined in Hero.css and switched by html[data-theme].
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  // Pause every CSS animation while the hero is scrolled out of view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => { el.dataset.offscreen = entry.isIntersecting ? 'false' : 'true'; }, { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="hero" ref={rootRef} aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true" />
      <HeroDust />

      <div className="hero-main">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-status rise" style={delay(0)}>
              <span className="status-dot" aria-hidden="true" />
              Available for new opportunities
            </p>

            <h1 className="hero-name rise" style={delay(70)}>{profile.name}</h1>
            <p className="hero-role rise" style={delay(140)}>{profile.headline.replace(/ \| /g, ' · ')}</p>

            <p className="hero-desc rise" style={delay(210)}>
              I build robust, scalable, and SEO-friendly web applications, with a focus on performance, automation, and data-driven solutions.
            </p>

            <div className="hero-cta rise" style={delay(280)}>
              <Link to="/projects" className="hero-btn">
                View Projects <FaArrowRight aria-hidden="true" />
              </Link>
              <div className="hero-social">
                <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a>
                <a href={profile.links.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                <a href={profile.links.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                <a href={profile.phoneHref} aria-label="Phone"><FaPhone /></a>
              </div>
            </div>
          </div>

          <HeroVisual />
        </div>
      </div>

      <HeroStrip />
    </section>
  );
}
