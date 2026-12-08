import GithubSlugger from 'github-slugger';
import type { Post } from '../data/posts';

/** Strip inline markdown so the text matches what rehype-slug sees in the rendered heading. */
const plain = (s: string) =>
  s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '').trim();

export interface Heading { id: string; text: string }

/** h2 headings of a markdown body (ignores fenced code), with ids identical to rehype-slug's. */
export function headingsOf(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  let fenced = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*```/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) { const text = plain(m[1]); out.push({ id: slugger.slug(text), text }); }
  }
  return out;
}

const MONTHS = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
/** "Nov 12, 2026" → { year, month } without relying on Date.parse quirks (e.g. "Oct 05, 2025"). */
export function dateParts(date: string): { year: number; month: number; day: number } {
  const m = /^([A-Za-z]{3})[a-z]*\.?\s+(\d{1,2}),\s*(\d{4})$/.exec(date.trim());
  if (!m) return { year: 0, month: 0, day: 0 };
  return { year: +m[3], month: MONTHS.indexOf(m[1].toLowerCase()) + 1, day: +m[2] };
}

/** Group posts by year, keeping the order they have in the data (newest first). */
export function byYear(posts: Post[]): { year: number; posts: Post[] }[] {
  const groups: { year: number; posts: Post[] }[] = [];
  for (const p of posts) {
    const year = dateParts(p.date).year;
    const g = groups.find((x) => x.year === year);
    if (g) g.posts.push(p); else groups.push({ year, posts: [p] });
  }
  return groups;
}

/** Topic → number of posts, most used first. */
export function topicCounts(posts: Post[]): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const p of posts) for (const t of p.tags) map.set(t, (map.get(t) ?? 0) + 1);
  return [...map].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
