import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../src/data/projects';
import { posts } from '../src/data/posts';
import { profile } from '../src/data/profile';
import { norm, projectsUsing, postsTagged, dedupeGroups } from '../src/lib/skills';
import { headingsOf, dateParts, byYear, topicCounts } from '../src/lib/posts';
import { search, score, type PaletteItem } from '../src/lib/palette';
import { hostLabel, liveOptions, orient, orientText, shouldAsk } from '../src/lib/hosts';

test('norm drops notes and versions', () => {
  assert.equal(norm('Next.js 14'), 'next.js');
  assert.equal(norm('Supabase (PostgreSQL)'), 'supabase');
  assert.equal(norm('Groq (Llama 3.1)'), 'groq');
});

test('skills are evidenced by real project stacks', () => {
  const names = (s: string) => projectsUsing(s, projects).map((p) => p.slug);
  assert.ok(names('TypeScript').includes('goal4u'));
  assert.ok(names('Next.js').includes('pnp-ecommerce'));          // "Next.js" and "Next.js 14" stacks both count
  assert.ok(names('Groq').includes('ai-developer-logger'));
  assert.ok(names('Web scraping').includes('goal4u-data'));       // alias → Playwright
  assert.ok(names('Git & GitHub').includes('goal4u'));            // alias → public repo
  assert.ok(!names('Git & GitHub').includes('hand-gesture-recognition')); // no public repository
  assert.deepEqual(names('Anthropic'), []);                        // listed skill with no project: stays blank, not invented
});

test('posts tagged with a skill', () => {
  assert.ok(postsTagged('Playwright', posts).length >= 1);
  assert.equal(postsTagged('COBOL', posts).length, 0);
});

test('dedupe keeps the first occurrence only', () => {
  const g = dedupeGroups([{ key: 'a', items: ['Vite', 'React'] }, { key: 'b', items: ['vite', 'Git'] }]);
  assert.deepEqual(g[1].items, ['Git']);
});

test('every profile entry has a span', () => {
  for (const e of [...profile.experience, ...profile.education]) assert.match((e as any).from, /^\d{4}-\d{2}$/);
});

test('headings ignore fenced code and match slugger ids', () => {
  const md = '## One\ntext\n```\n## not a heading\n```\n## `Two` and **three**\n## One';
  assert.deepEqual(headingsOf(md).map((h) => h.id), ['one', 'two-and-three', 'one-1']);
});

test('every post parses a date and has headings or none', () => {
  for (const p of posts) assert.ok(dateParts(p.date).year >= 2024, `${p.id}: ${p.date}`);
  assert.equal(byYear(posts).reduce((n, g) => n + g.posts.length, 0), posts.length);
  assert.ok(topicCounts(posts)[0].count >= 1);
});

const items: PaletteItem[] = [
  { id: 'a', group: 'Projects', label: 'Goal4U Data Pipeline', keywords: 'python actions' },
  { id: 'b', group: 'Projects', label: 'AI Twin' },
  { id: 'c', group: 'Go to', label: 'Skills' },
  { id: 'd', group: 'Writing', label: 'Handling Rate Limits', keywords: 'APIs' },
];
test('palette ranks prefix over substring and groups results', () => {
  assert.equal(score(items[1], 'ai'), 80);
  assert.ok(score(items[0], 'pipe') > 0);
  assert.ok(score(items[0], 'gdp') > 0);                 // acronym
  assert.equal(score({ id: 'x', group: 'Actions', label: 'Open GitHub profile' }, 'pipe'), 0); // loose letter order must not match
  assert.equal(score(items[0], 'zzz'), 0);
  assert.deepEqual(search(items, 'ai').map((i) => i.id), ['b']);
  assert.deepEqual(search(items, '').map((i) => i.group), ['Go to', 'Projects', 'Projects', 'Writing']);
  assert.deepEqual(search(items, 'python').map((i) => i.id), ['a']); // keyword match
});

test('hostLabel names the hosting platform', () => {
  assert.equal(hostLabel('https://goal4u.netlify.app/'), 'Netlify');
  assert.equal(hostLabel('https://goal4u.vercel.app'), 'Vercel');
  assert.equal(hostLabel('https://gowra-api.onrender.com/docs'), 'Render');
  assert.equal(hostLabel('https://www.example.com/x'), 'example.com');
  assert.equal(hostLabel('not a url'), 'website');
});
test('liveOptions lists the main address first and skips empty ones', () => {
  assert.deepEqual(liveOptions('https://a.netlify.app', 'https://a.vercel.app').map((o) => o.label), ['Netlify', 'Vercel']);
  assert.deepEqual(liveOptions('https://a.netlify.app').map((o) => o.label), ['Netlify']);
  assert.deepEqual(liveOptions(), []);
});
test('shouldAsk: only after 5 seconds away and before 30 minutes', () => {
  const v = { title: 'X', url: 'https://x', t: 1_000_000 };
  assert.equal(shouldAsk(null, 1_010_000), false);
  assert.equal(shouldAsk(v, 1_002_000), false); // came back after 2 s: too soon
  assert.equal(shouldAsk(v, 1_006_000), true);
  assert.equal(shouldAsk(v, 1_000_000 + 31 * 60_000), false); // stale
});
test('every project mirror is a different host from its main link', async () => {
  const { projects } = await import('../src/data/projects');
  for (const p of projects.filter((x) => x.mirror)) {
    assert.ok(p.link, `${p.slug} has a mirror but no link`);
    assert.notEqual(new URL(p.link!).host, new URL(p.mirror!).host);
  }
});

test('links follow the host the portfolio is opened on', () => {
  const p = { link: 'https://a.netlify.app/', mirror: 'https://a.vercel.app/' };
  assert.deepEqual(orient(p, 'gowrapavan.vercel.app'), { link: p.mirror, mirror: p.link });
  assert.deepEqual(orient(p, 'gowrapavan.netlify.app'), p);
  assert.deepEqual(orient(p, 'localhost'), p);
  assert.deepEqual(orient({ link: 'https://x.onrender.com' }, 'gowrapavan.vercel.app'), { link: 'https://x.onrender.com' });
  assert.equal(orientText('See https://a.netlify.app/x', 'gowrapavan.vercel.app', ['a']), 'See https://a.vercel.app/x');
  assert.equal(orientText('See https://a.netlify.app/x', 'gowrapavan.netlify.app', ['a']), 'See https://a.netlify.app/x');
});
