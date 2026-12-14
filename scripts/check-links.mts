// Checks every live address on the site (main links and Vercel/Netlify backups) and prints its status.
// Run it from your own computer:  npm run check:links
// A backup that answers 404 means that address does not exist yet: fix it in src/data/projects.ts (the `mirror` lines).
import { projects } from '../src/data/projects';

const extra = [
  { name: 'Dev logs (embedded)', url: 'https://gowralogs.netlify.app/dashboard' },
  { name: 'Dev logs backup', url: 'https://gowralogs.vercel.app/dashboard' },
];
const targets = [
  ...projects.flatMap((p) => [
    p.link?.startsWith('http') ? { name: p.title, url: p.link } : null,
    p.mirror ? { name: `${p.title} backup`, url: p.mirror } : null,
  ]),
  ...extra,
].filter((t): t is { name: string; url: string } => t !== null);

let bad = 0;
for (const t of targets) {
  try {
    const r = await fetch(t.url, { redirect: 'follow', signal: AbortSignal.timeout(20_000), headers: { 'user-agent': 'portfolio-link-check' } });
    const ok = r.status >= 200 && r.status < 400;
    if (!ok) bad++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${r.status}  ${t.name}  ${t.url}`);
  } catch (e) {
    bad++;
    console.log(`FAIL ---  ${t.name}  ${t.url}  (${e instanceof Error ? e.message : 'error'})`);
  }
}
console.log(bad ? `\n${bad} address(es) need attention.` : '\nAll addresses answered.');
process.exit(bad ? 1 : 0);
