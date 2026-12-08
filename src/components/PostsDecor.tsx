import { useState } from 'react';

// Purely decorative layers for the Posts pages. No large images: CSS shapes + small inline SVGs.

/** Soft organic shapes behind the whole layout (sits behind the navbar zone too). */
export const PostsBackdrop = () => (
  <div className="pp-bg" aria-hidden="true">
    <span className="pp-bg-shape pp-bg-tl" />
    <span className="pp-bg-shape pp-bg-green" />
    <span className="pp-bg-shape pp-bg-bl" />
    <span className="pp-bg-shape pp-bg-br" />
  </div>
);

/**
 * Hero art: pale-blue blob, dot grid, lime strokes and the laptop.
 * The laptop is the transparent PNG at public/posts-laptop.png. Until that file exists, a drawn laptop is shown instead.
 */
export const HeroIllustration = () => {
  const [missing, setMissing] = useState(false);
  return (
    <div className="pp-art" aria-hidden="true">
      <span className="pp-art-blob" />
      <span className="pp-art-dots" />
      <svg className="pp-art-strokes" viewBox="0 0 40 48" focusable="false">
        <g stroke="#a8e632" strokeWidth="4.5" strokeLinecap="round" fill="none">
          <path d="M26 4 L31 18" />
          <path d="M14 14 L24 26" />
          <path d="M4 30 L18 34" />
        </g>
      </svg>
      {missing ? (
        <svg className="pp-art-laptop" viewBox="0 0 280 200" focusable="false">
          <defs>
            <linearGradient id="pp-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#16255a" /><stop offset="1" stopColor="#0b1538" /></linearGradient>
            <linearGradient id="pp-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#cddcf5" /></linearGradient>
          </defs>
          <ellipse cx="150" cy="186" rx="104" ry="8" fill="#0284c7" opacity="0.14" />
          <path d="M52 140 L252 124 L262 138 Q263 148 252 150 L66 168 Q52 169 49 157 Z" fill="url(#pp-base)" stroke="#bcd0f0" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M130 152 L190 146" stroke="#b3c7ea" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 22 L246 8 L238 128 L60 140 Z" fill="url(#pp-screen)" stroke="#0284c7" strokeWidth="7" strokeLinejoin="round" />
          <g stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M128 56 L106 78 L126 100" /><path d="M184 52 L206 74 L186 96" /><path d="M164 46 L146 106" />
          </g>
        </svg>
      ) : (
        <img className="pp-art-laptop" src="/posts-laptop.png" alt="" decoding="async" onError={() => setMissing(true)} />
      )}
    </div>
  );
};
