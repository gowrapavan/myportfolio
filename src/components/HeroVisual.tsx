import type { CSSProperties } from 'react';
import { heroTech } from './heroTech';
import { profile } from '../data/profile';

// GitHub serves the avatar at the requested size; 640px stays sharp inside the bezel on high-DPI screens.
const PORTRAIT = 'https://avatars.githubusercontent.com/u/160145497?v=4&s=640';

// Outward "network" lines (angle in degrees, length in % of the stage).
const NET = [-38, 14, 62, 118, 196, 252].map((deg, i) => {
  const rad = (deg * Math.PI) / 180;
  const len = 47 + (i % 3) * 1.2;
  return { x: 50 + Math.cos(rad) * len, y: 50 + Math.sin(rad) * len, i };
});

/** Portrait with a glowing backlight, a bezel, two orbit rings with technology nodes and faint network lines. */
export default function HeroVisual() {
  return (
    <div className="hero-visual rise" style={{ '--d': '200ms' } as CSSProperties}>
      <div className="stage">
        <div className="hero-glow" aria-hidden="true" />

        <svg className="net" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          {NET.map((n) => (
            <g key={n.i} style={{ animationDelay: `${n.i * 0.7}s` }} className="net-line">
              <line x1="50" y1="50" x2={n.x} y2={n.y} />
              <circle cx={n.x} cy={n.y} r="0.7" />
            </g>
          ))}
        </svg>

        <div className="ring ring-outer" aria-hidden="true"><span className="sat sat-a" /><span className="sat sat-b" /></div>

        <div className="ring ring-inner">
          {heroTech.map((t, i) => {
            const angle = (i / heroTech.length) * 360;
            return (
              <div key={t.name} className="slot" style={{ '--a': `${angle}deg` } as CSSProperties}>
                <div className="node" title={t.name}>
                  <span className="node-chip">
                    <img src={t.icon} alt={t.name} width={20} height={20} loading="lazy" decoding="async" className={t.mono ? 'mono' : undefined}
                      onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
                  </span>
                  <span className="node-tip">{t.name}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="core">
          <div className="core-in">
            <img src={PORTRAIT} alt={`Portrait of ${profile.name}`} width={640} height={640} fetchPriority="high" decoding="async" />
          </div>
        </div>
      </div>
    </div>
  );
}
