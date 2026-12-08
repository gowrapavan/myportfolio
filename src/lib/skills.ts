import type { Project } from '../data/projects';
import type { Post } from '../data/posts';

/** Lower-case, drop "(…)" notes and trailing version numbers: "Next.js 14" → "next.js", "Supabase (PostgreSQL)" → "supabase". */
export const norm = (s: string) =>
  s.toLowerCase().replace(/\([^)]*\)/g, '').replace(/\s+v?\d+(\.\d+)*\s*$/, '').trim();

/**
 * Skills whose name differs from the wording used in project stacks. Each entry is a judgement call that the
 * project data supports; "@github" means "the project has a public repository".
 */
const ALIASES: Record<string, string[]> = {
  'rest apis': ['api'],
  'web scraping': ['playwright'],
  'ci/cd': ['github actions'],
  'git & github': ['@github'],
};

/** Projects whose stack (or repository) evidences the skill. */
export function projectsUsing(skill: string, projects: Project[]): Project[] {
  const key = norm(skill);
  const needles = ALIASES[key] ?? [key];
  return projects.filter((p) =>
    needles.some((n) =>
      n === '@github'
        ? Boolean(p.github)
        : p.tech.some((t) => {
            const tn = norm(t);
            return n === 'api' ? /\bapi\b/.test(tn) : tn === n || tn.startsWith(`${n} `) || tn.startsWith(`${n}.`);
          }),
    ),
  );
}

/** Posts tagged with the skill (case-insensitive exact match on the tag). */
export const postsTagged = (skill: string, posts: Post[]): Post[] => {
  const key = norm(skill);
  return posts.filter((p) => p.tags.some((t) => norm(t) === key));
};

/** Flatten skill groups in display order, dropping repeats (Vite is listed under both Front end and Tools). */
export function dedupeGroups<T extends { key: string; items: readonly string[] }>(groups: T[]): T[] {
  const seen = new Set<string>();
  return groups.map((g) => ({
    ...g,
    items: g.items.filter((i) => {
      const k = norm(i);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    }),
  }));
}
