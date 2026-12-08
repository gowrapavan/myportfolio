export interface NavItem { id?: string; to: string; label: string }

/** Sections of the home page, in the order they appear on it. Used for scroll tracking and the palette. */
export const SECTIONS: NavItem[] = [
  { id: 'home', to: '/', label: 'Overview' },
  { id: 'projects', to: '/#projects', label: 'Selected projects' },
  { id: 'skills', to: '/#skills', label: 'Skills' },
  { id: 'experience', to: '/#experience', label: 'Experience' },
  { id: 'posts', to: '/#posts', label: 'Writing' },
  { id: 'accomplishments', to: '/#accomplishments', label: 'Certificates' },
];

/** Pages that have their own route. */
export const PAGES: NavItem[] = [
  { to: '/projects', label: 'All projects' },
  { to: '/posts', label: 'All writing' },
  { to: '/logs', label: 'Dev logs' },
];

/** The top bar and the mobile menu: one list, six items. Sections scroll the home page; the rest are routes. */
const byId = (id: string) => SECTIONS.find((s) => s.id === id)!;
export const NAV: NavItem[] = [
  { to: '/projects', label: 'Projects' },
  byId('skills'),
  byId('experience'),
  { to: '/posts', label: 'Writing' },
  byId('accomplishments'),
  { to: '/logs', label: 'Dev logs' },
];
