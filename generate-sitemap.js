// Generates public/sitemap.xml at build time.
// <lastmod> is only emitted when it can be derived from real data:
//   - blog posts: the date field in src/data/posts.ts
//   - static pages: the last git commit date of the source file(s) that render them
// If neither is available (e.g. a shallow clone with no history) <lastmod> is omitted rather than invented.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://gowrapavan.netlify.app';

const gitDate = (...files) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
  } catch { return undefined; }
};

const staticRoutes = [
  { loc: '/', priority: '1.0', files: ['src/pages/Home.tsx', 'src/data/projects.ts', 'src/data/profile.ts'] },
  { loc: '/projects', priority: '0.8', files: ['src/pages/Projects.tsx', 'src/data/projects.ts'] },
  { loc: '/posts', priority: '0.7', files: ['src/pages/Posts.tsx', 'src/data/posts.ts'] },
  { loc: '/logs', priority: '0.5', files: ['src/pages/Logs.tsx'] },
].map((r) => ({ ...r, lastmod: gitDate(...r.files) }));

const postsSrc = fs.readFileSync(path.join(root, 'src/data/posts.ts'), 'utf8');
const postRoutes = [];
for (const m of postsSrc.matchAll(/id:\s*["']([^"']+)["'][\s\S]*?date:\s*["']([^"']+)["']/g)) {
  const t = Date.parse(`${m[2]} UTC`);
  postRoutes.push({ loc: `/posts/${m[1]}`, priority: '0.6', lastmod: Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10) });
}

const projectsSrc = fs.readFileSync(path.join(root, 'src/data/projects.ts'), 'utf8');
const projectLastmod = gitDate('src/data/projects.ts', 'src/pages/ProjectDetail.tsx');
const projectRoutes = [...projectsSrc.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => ({ loc: `/projects/${m[1]}`, priority: '0.7', lastmod: projectLastmod }));

const routes = [...staticRoutes, ...projectRoutes, ...postRoutes];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>\n    <loc>${BASE_URL}${r.loc}</loc>${r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ''}\n    <priority>${r.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
fs.mkdirSync(path.join(root, 'public'), { recursive: true });
fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${routes.length} routes (${postRoutes.length} posts), ${routes.filter((r) => !r.lastmod).length} without lastmod`);
