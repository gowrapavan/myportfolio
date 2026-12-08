export type PaletteGroup = 'Go to' | 'Projects' | 'Writing' | 'Actions';

export interface PaletteItem {
  id: string;
  group: PaletteGroup;
  label: string;
  /** Right-aligned hint (category, date, shortcut). */
  hint?: string;
  /** Extra words that should match but are not shown (tags, tech). */
  keywords?: string;
  /** Route to open; `#id` suffix scrolls to a home section. */
  to?: string;
  /** Handler id for actions that are not navigation. */
  action?: 'theme' | 'twin' | 'email' | 'github' | 'linkedin';
}

const GROUP_ORDER: PaletteGroup[] = ['Go to', 'Projects', 'Writing', 'Actions'];

/** Score one item against a query. 0 = no match. Prefix beats word start beats substring beats in-order letters. */
export function score(item: PaletteItem, query: string): number {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const label = item.label.toLowerCase();
  if (label === q) return 100;
  if (label.startsWith(q)) return 80;
  if (label.split(/[\s\-/:(),.]+/).some((w) => w.startsWith(q))) return 60;
  if (label.includes(q)) return 45;
  if (item.keywords?.toLowerCase().includes(q)) return 30;
  // every query word appears somewhere (label or keywords)
  const hay = `${label} ${item.keywords?.toLowerCase() ?? ''}`;
  const words = q.split(/\s+/);
  if (words.length > 1 && words.every((w) => hay.includes(w))) return 25;
  // acronym of the words ("gdp" → "Goal4U Data Pipeline")
  const initials = label.split(/[^a-z0-9]+/).filter(Boolean).map((w) => w[0]).join('');
  return q.length >= 3 && initials.includes(q) ? 10 : 0;
}

/** Filter, rank and group. Without a query, shows a short curated list per group. */
export function search(items: PaletteItem[], query: string, perGroup = 6): PaletteItem[] {
  const q = query.trim();
  const scored = items
    .map((item, order) => ({ item, s: score(item, q), order }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.order - b.order);
  const out: PaletteItem[] = [];
  for (const g of GROUP_ORDER) {
    const rows = scored.filter((x) => x.item.group === g).slice(0, q ? perGroup : g === 'Go to' || g === 'Actions' ? 99 : 4);
    out.push(...rows.map((x) => x.item));
  }
  return out;
}
