// Finds (and with --delete removes) files in src/ that are not part of this version of the site.
// Why: copying a new version over an old folder leaves the old files behind, and `tsc -b` then fails on them
// (for example Navbar.tsx importing react-icons). Usage:  node scripts/clean-stale-src.mjs          (list only)
//                                                        node scripts/clean-stale-src.mjs --delete (remove)
import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const manifest = new Set(JSON.parse(readFileSync(new URL('./src-manifest.json', import.meta.url), 'utf8')));
const walk = (dir) => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const lower = new Set([...manifest].map((m) => m.toLowerCase()));
const all = walk('src').map((p) => relative('.', p).split('\\').join('/'));
// A file whose name differs from a current file only by upper/lower case is the SAME file on Windows and macOS: never delete it, tell the user to rename it.
const sameNameDifferentCase = all.filter((p) => !manifest.has(p) && lower.has(p.toLowerCase()));
for (const f of sameNameDifferentCase) console.log(`  WARNING: ${f} differs only by letter case from a file this version uses; rename it (git mv) instead of deleting.`);
const stale = all.filter((p) => !manifest.has(p) && !lower.has(p.toLowerCase()));
if (!stale.length) { console.log('No stale files in src/.'); process.exit(0); }
console.log(`${stale.length} file(s) in src/ that this version does not use:`);
for (const f of stale) console.log('  ' + f);
if (process.argv.includes('--delete')) { for (const f of stale) rmSync(f, { force: true }); console.log('Deleted.'); }
else console.log('Run again with --delete to remove them.');
