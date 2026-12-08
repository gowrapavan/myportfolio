// Technologies shown in the hero (orbit + stack strip). Every one comes from the skills list in data/profile.ts.
const ICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';

export interface HeroTech {
  name: string;
  icon: string;
  /** Single-colour black logo: inverted in dark mode so it stays visible. */
  mono?: boolean;
}

export const heroTech: HeroTech[] = [
  { name: 'React', icon: ICON_BASE + 'react/react-original.svg' },
  { name: 'Next.js', icon: ICON_BASE + 'nextjs/nextjs-original.svg', mono: true },
  { name: 'TypeScript', icon: ICON_BASE + 'typescript/typescript-original.svg' },
  { name: 'Node.js', icon: ICON_BASE + 'nodejs/nodejs-original.svg' },
  { name: 'Python', icon: ICON_BASE + 'python/python-original.svg' },
  { name: 'Supabase', icon: ICON_BASE + 'supabase/supabase-original.svg' },
  { name: 'GitHub Actions', icon: ICON_BASE + 'github/github-original.svg', mono: true },
];
