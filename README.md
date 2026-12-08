# Gowra Pavan Kumar — Portfolio

**Full-Stack Developer | AI Automation Engineer | Product Builder**
Live: <https://gowrapavan.netlify.app/> · GitHub: [@gowrapavan](https://github.com/gowrapavan) · [LinkedIn](https://www.linkedin.com/in/gowrapavan)

A React + TypeScript portfolio with a blog, a verified project registry, an AI chatbot ("AI Twin") and an automated developer log. The two AI features are the engineering showcase; both are built so that **no secret ever reaches the browser**.

## Architecture

```
                        ┌──────────────────────── Netlify ────────────────────────┐
 Browser ──POST /api/chat──▶ Netlify Function (netlify/functions/chat.mts)         │
 (React SPA)            │     validate → rate-limit → build prompt (server-side)   │
                        │     ├─▶ Supabase view dev_logs_public (anon key, read)   │
                        │     └─▶ Groq API (GROQ_API_KEY, server env only)         │
                        └──────────────────────────────────────────────────────────┘

 git push (main) ─▶ GitHub Action (.github/workflows/dev-logger.yml)
                      scripts/generate-log.mjs: read diff from git → exclude/redact → truncate
                      → Groq summary (validated JSON) → Supabase dev_logs (service role, CI only)
                      Raw diffs are never stored. Only the chatbot reads these summaries.
                      (/logs is a separate app, Gowra Logs, embedded in an iframe; it does not use Supabase.)
```

## Stack
React 19, TypeScript, Vite 7, React Router 7, react-markdown + rehype-slug, Netlify Functions, Supabase (PostgreSQL + RLS), Groq (Llama 3.1 8B), GitHub Actions. Styling is plain CSS driven by design tokens (`src/styles/tokens.css`); see `DESIGN.md`. Fonts (IBM Plex Sans, Plex Mono) are self-hosted in `public/fonts`.

## Directory structure
```
src/data/profile.ts     single source of truth: name, headline, links, skills (UI, SEO, chatbot)
src/data/projects.ts    verified project registry (+ featured subset and chatbot context)
src/data/posts.ts       blog posts
src/pages/              Home, Projects, ProjectDetail, Posts, Post, Logs, Goal4u, Ziloplay
src/components/         Shell (top bar + mobile menu), CommandPalette, Intro, ProjectList, Skills, Career, ChatBot, SEO, ...
src/lib/                pure logic with tests: skills evidence, palette search, post headings
src/styles/             tokens.css (the design system) and base.css
netlify/functions/      chat.mts  (AI Twin backend)
scripts/generate-log.mjs  dev logger (runs in CI)
supabase/migrations/    RLS + public view for dev_logs
generate-sitemap.js     build-time sitemap (real dates only)
tests/                  node:test suites for the function and the logger
```

## Project images
Each project shows, in order of preference: its `image` (a **1200px-wide WebP** in `public/projects/`), a diagram built from its `flow` steps in `src/data/projects.ts`, or a typographic card made from its title and stack. There is no stock imagery. Projects without a screenshot today: `ai-developer-logger` (shows its flow diagram) and `goal4u-prototype` (typographic card). To add one: put `public/projects/<slug>.webp` and set `image: '/projects/<slug>.webp'`. Convert with e.g. `cwebp -q 80 -resize 1200 0 shot.png -o public/projects/<slug>.webp`. Article pages only render images that are local files (your own screenshots), never remote stock photos.

## Design system and layout
`DESIGN.md` explains the idea (a calm, conventional portfolio), the tokens and the rules for using them. In short: one shell (`Shell.tsx`: a sticky top bar, with a menu sheet below 1000px), one content width (`--content-max`), one section pattern (`.sec` + `.sec-head`), 4px spacing, three radii, one shadow. Ctrl/Cmd+K opens the command palette (`CommandPalette.tsx`, data from `data/*`). Home sections use the structure their content needs: a list with a preview pane (projects), an evidence matrix (skills), a time-proportional timeline (career), an index (writing), a table (certificates).

## Local setup
```bash
npm install
cp .env.example .env     # fill in GROQ_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY
npm run dev              # UI + chatbot: a dev-only Vite plugin serves /api/chat from netlify/functions/chat.mts
# optional, closer to production (needs netlify-cli and ~2 GB free RAM):
npx netlify dev
npm test                 # function + logger tests
npm run typecheck:functions && npm run build
```

## Environment variables
| Where | Name | Purpose |
|---|---|---|
| Netlify (site settings) | `GROQ_API_KEY` | Groq key, used only by `chat.mts` |
| Netlify | `SUPABASE_URL`, `SUPABASE_ANON_KEY` | read the public `dev_logs_public` view |
| Netlify (optional) | `GROQ_MODEL` | override the default model |
| Netlify (optional) | `GEMINI_API_KEY`, `GEMINI_MODEL` | backup for the AI Twin: Gemini answers only when Groq cannot (default model gemini-2.5-flash) |
| GitHub → Settings → Secrets → Actions | `GROQ_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | dev logger only |

The browser needs **no** environment variables. Do not create any `VITE_*` secret.

## Deploying on Netlify
1. Import the repo; build command `npm run build`, publish dir `dist` (also in `netlify.toml`).
2. Add the Netlify variables above, then deploy. Functions in `netlify/functions` deploy automatically.
3. Set the canonical domain to `gowrapavan.netlify.app` (the SEO component, sitemap and `index.html` all use it).

## Supabase setup
Run `supabase/migrations/20261111_dev_logs_public_access.sql` in the SQL editor. It enables and forces RLS on `dev_logs`, revokes all privileges from `anon`/`authenticated`, and exposes only `id, summary, category, created_at` through the view `dev_logs_public`. Only the service role (the GitHub Action) can write. **If another app reads `dev_logs` directly with the anon key, switch it to the view first.** Verify as anon: `GET /rest/v1/dev_logs?select=git_diff` must fail; `GET /rest/v1/dev_logs_public?select=summary` must return rows.

## AI Twin: security model
- Key only in server env; system prompt, context and key never leave the function.
- Origin allow-list, JSON-only, body ≤ 8 KB, ≤ 10 messages, ≤ 500 chars each, roles limited to `user`/`assistant`, output capped at 450 tokens.
- Rate limiting: platform rule in `config.rateLimit` (20/min/IP) plus a per-instance limiter (8/min/IP, best effort on serverless).
- Prompt-injection posture: fixed rules, retrieved logs fenced as untrusted data, leak guard on output; the client escapes all model text before rendering.
- Context comes from `profile.ts`/`projects.ts`/`posts.ts`, so the bot can only describe what the site itself publishes.

## Dev logger
Triggered on push to `main`. The script reads the diff directly from git (never through `$GITHUB_ENV`), skips merge/empty/lockfile-only/binary changes, excludes `.env`/keys, redacts token patterns, caps the diff at 12k chars, retries Groq and Supabase with backoff, validates the JSON summary, strips URLs, and inserts idempotently (`commit_sha` unique). If the model fails, a warning is logged and the push is not failed.

## Security notes
If a Groq key was ever deployed as `VITE_GROQ_API_KEY`, it is public in old bundles. **Rotate it**, then set the new one only as `GROQ_API_KEY`.

## v5 changes

- **AI Twin**: answers are no longer cut off mid-sentence (token limit 450 → 700, plus a sentence-boundary trim if the model still hits the limit). The prompt now forbids echoing the visitor's question, answers numbered questions in order, and gets an explicit, honest "AI services" fact so it stops contradicting itself. The function falls back to a second Groq model if the first is retired, logs Groq's own error text in the terminal / Netlify logs, and the widget tells the visitor whether the problem is a missing key, a rejected key or a temporary outage. Starter questions appear in an empty chat.
- **Career & Education**: data now lives in `src/data/profile.ts`; both cards are equal height; the redundant "Career" pill is now "Background".
- **Skills**: rebuilt as six grouped cards whose chips are read from `profile.skills` (one source of truth).
- **Certificates**: restyled to the same card language as Career and Skills; the dark-mode hover bug is gone.
- **Accessibility**: skip-to-content link and visible keyboard focus on every page.

If the chat still says "unavailable", look at the terminal running `npm run dev`: a line starting `chat: Groq <status>` names the cause (401 = bad key, 429 = rate limit, 400/404 = model name).

## v6 changes

- **Posts page** rebuilt: same header, width and card style as the home sections; one search box plus topic filter chips (computed from the posts); newest first; whole card is the link; no duplicate sidebar list on the index, no decorative blob or laptop illustration. The sidebar remains on article pages, and the navbar's sidebar toggle now only appears there.
- **AI Twin**: new `ownerNotes` in `src/data/profile.ts`. Fill in your own answers (AI workflow, build style, growth areas, goals) and the bot will use them; empty entries are never guessed. Without them it says so once, shares relevant evidence, and gives your email once.

## v7 changes

- **Headings**: one shared heading for every section and page: solid sentence-case title, muted subtitle, hairline divider with a short accent segment. The pill label and the highlighted accent word are gone (Career, Skills, Certifications, Projects, Recent writing, Posts).
- **Posts page**: back to the original layout with the sidebar, background shapes and laptop illustration. Fixes only: text no longer runs into the illustration, brand blue matches the rest of the site, stale subtitle updated, max 3 tags per card, new heading.
- **Feel**: other routes are prefetched when the browser is idle, a slim progress bar shows while a page loads, themed thin scrollbars, no tap delay on touch devices.

## v8 changes (redesign)

See `DESIGN.md`. Structure and hierarchy were rebuilt rather than restyled: app shell, command palette, master-detail projects, skills evidence matrix, career timeline, writing index with topics, article page with outline. Removed: hero particles, orbit rings, glow, three.js and the 890 kB 404 scene, the laptop PNG and background blobs, stock thumbnails, generic certificate blurbs, and the unused `framer-motion`, `lenis`, `ai` and `react-icons` packages. Added: `src/lib/*` with tests, `src/data/certificates.ts`, `flow`/`short`/time-span fields in the data files.

## v10 changes (professional pass)

Top bar instead of the left rail; project rows with screenshots instead of the fixed-height list and preview pane; dated career list instead of the bar chart; one article column instead of two sidebars; counts and badges removed; body text 16px; AI Twin replies normalised (no cramped spaces); featured posts on the home page; posts sorted newest first.

## v11 changes

Dev logs iframe now fills the page; new "gowra-api" post and project (from https://gowra-api.onrender.com/llms.txt); project pages gained details taken from the Goal4U, ZiloPlay and Gowra Studio READMEs; the seven posts that shared one date are spread across Aug 31 to Nov 23, 2026.

## v15 changes

Mobile pass (smaller type scale and tighter spacing under 600px, compact project rows, full-screen AI Twin, pinned Dev logs frame), Gemini as a backup for the AI Twin (set `GEMINI_API_KEY`), markdown tables in articles.

## v16 changes

No 1099 wording (availability is simply freelance, remote). AI Twin: network errors are logged with their cause, API keys are cleaned of quotes and spaces, the model that last answered is tried first, and availability, rate, location and contact questions are answered from profile data if no AI provider responds. If your local `.env` still has `GROQ_MODEL=llama-3.1-8b-instant` (it was in the old `.env.example`), delete that line: your Groq key cannot use that model.
