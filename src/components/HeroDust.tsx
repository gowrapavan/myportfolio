import { useEffect, useRef } from 'react';

// Small seeded PRNG: same dust layout on every load, no impure Math.random() during render.
const mulberry32 = (seed: number) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Soft "star dust" behind the portrait. A tiny 2D canvas (about 90 dots) replaces the old 180,000-point WebGL scene.
 * The dot colour comes from the CSS variable --h-dust, so it follows the light/dark theme.
 * It pauses when off-screen and draws a single still frame for visitors who prefer reduced motion.
 */
export default function HeroDust() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 992 ? 45 : 90;
    const rand = mulberry32(20261112);
    const dots = Array.from({ length: count }, () => ({
      x: rand(), y: rand(), r: 0.6 + rand() * 1.5, speed: 0.01 + rand() * 0.03, phase: rand() * Math.PI * 2, tw: 0.4 + rand() * 1.2,
    }));

    let w = 0, h = 0, raf = 0, visible = true, rgb = '2,132,199', frame = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width)); h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      if (frame++ % 20 === 0) rgb = getComputedStyle(canvas).getPropertyValue('--h-dust').trim() || rgb; // follows the theme
      ctx.clearRect(0, 0, w, h);
      const t = time / 1000;
      for (const d of dots) {
        const y = (((d.y - (reduce ? 0 : t * d.speed * 0.1)) % 1) + 1) % 1;
        const a = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(t * d.tw + d.phase));
        ctx.beginPath();
        ctx.fillStyle = `rgba(${rgb},${reduce ? 0.45 : a})`;
        ctx.arc(d.x * w, y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(canvas);

    // theme switch: redraw the still frame straight away
    const mo = new MutationObserver(() => { frame = 0; if (reduce) draw(0); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (reduce) draw(0); else raf = requestAnimationFrame(loop);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); };
  }, []);

  return <canvas ref={ref} className="hero-dust" aria-hidden="true" />;
}
