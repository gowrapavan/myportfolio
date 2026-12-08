/** 'YYYY-MM' → fractional year (2024-07 → 2024.5). */
export const ym = (s: string): number => {
  const [y, m] = s.split('-').map(Number);
  return y + ((m || 1) - 1) / 12;
};

export interface Span { from: string; to: string | null }

/** Position of a span on an axis as percentages, clamped to the axis. `now` is injectable for tests. */
export function place(span: Span, axisStart: number, axisEnd: number, now: number) {
  const total = axisEnd - axisStart;
  const a = Math.max(axisStart, ym(span.from));
  const b = Math.min(axisEnd, span.to ? ym(span.to) : now);
  const left = ((a - axisStart) / total) * 100;
  const width = Math.max(((b - a) / total) * 100, 1.2); // never thinner than a visible tick
  return { left, width };
}

export const fractionalNow = (d = new Date()) => d.getFullYear() + d.getMonth() / 12;
