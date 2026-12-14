/** Hosting names and the "did the site open?" bookkeeping. Pure functions, so they are easy to test. */

export interface LiveOption { label: string; url: string }

/** "Netlify", "Vercel" or the host name, for button text. */
export function hostLabel(url: string): string {
  try {
    const h = new URL(url).hostname.toLowerCase();
    if (h.endsWith('.netlify.app')) return 'Netlify';
    if (h.endsWith('.vercel.app')) return 'Vercel';
    if (h.endsWith('.onrender.com')) return 'Render';
    return h.replace(/^www\./, '');
  } catch {
    return 'website';
  }
}

/** The addresses a project can be opened from: the main one first, then the backup. */
export const liveOptions = (link?: string, mirror?: string): LiveOption[] =>
  [link, mirror].filter((u): u is string => Boolean(u)).map((url) => ({ label: hostLabel(url), url }));

/*
 * Which copy of a site to link to. The portfolio and its projects use the same name on Netlify and Vercel, so the
 * links follow the host the portfolio is opened on: a *.vercel.app page links to the Vercel copies, everything else
 * (Netlify, localhost, a custom domain) to the Netlify ones.
 */
export const siteHost = (): string => (typeof window === 'undefined' ? '' : window.location.hostname.toLowerCase());

const onVercel = (host: string) => host.endsWith('.vercel.app');

/** Puts the address for `host` in `link` and the other one in `mirror`. Without a `mirror` nothing changes. */
export function orient<T extends { link?: string; mirror?: string }>(item: T, host: string): T {
  const { link, mirror } = item;
  if (!link || !mirror) return item;
  const wanted = onVercel(host) ? 'Vercel' : 'Netlify';
  return hostLabel(mirror) === wanted && hostLabel(link) !== wanted ? { ...item, link: mirror, mirror: link } : item;
}

/** Rewrites Netlify addresses written in free text (chatbot replies) to their Vercel copies when on Vercel. */
export function orientText(text: string, host: string, names: string[]): string {
  if (!onVercel(host)) return text;
  return names.reduce((t, n) => t.replaceAll(`${n}.netlify.app`, `${n}.vercel.app`), text);
}

export interface Visit {
  /** Project name shown in the question. */
  title: string;
  /** The address that was opened. */
  url: string;
  /** The other address, offered if the first one did not load. */
  alt?: string;
  /** When it was opened (ms since 1970). */
  t: number;
}

const KEY = 'pending-visit';

/** Remember that this tab opened `url`. The time is taken here, when the click happens, not while a component renders. */
export function rememberVisit(v: Omit<Visit, 't'>): void {
  try { sessionStorage.setItem(KEY, JSON.stringify({ ...v, t: Date.now() })); } catch { /* storage blocked: the question is simply skipped */ }
}

export function peekVisit(): Visit | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Visit;
    return typeof v?.url === 'string' && typeof v?.title === 'string' && typeof v?.t === 'number' ? v : null;
  } catch {
    return null;
  }
}

export function clearVisit(): void {
  try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
}

/** Ask only when the visitor has been away long enough to have looked (5 s) and not so long that the question is stale (30 min). */
export const shouldAsk = (v: Visit | null, now: number, minMs = 5_000, maxMs = 30 * 60_000): v is Visit =>
  v !== null && now - v.t >= minMs && now - v.t <= maxMs;
