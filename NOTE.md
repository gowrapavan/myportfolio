# portfolio-v27: fixes the AI Twin 403 on Vercel

Your site is live at gowrapavan.vercel.app, and the chat request `POST /api/chat` returned 403. The 403 is the chat's own origin check: it only accepted a fixed list of addresses (the Netlify site, Vercel's automatic deployment addresses, and anything in ALLOWED_ORIGINS). Your address gowrapavan.vercel.app is a custom name on your project, so it was not on the list.

## Fix
- The chat now also accepts requests from the same site that receives them: if the page was served from gowrapavan.vercel.app, a chat request with the origin https://gowrapavan.vercel.app is allowed, on any domain, with no setup. A page on another site still gets 403 (its origin would be the other site). Tested with your domain: your origin passes, https://evil.example is blocked.
- When a request is blocked, the Vercel runtime log now says which origin and host, so it is easy to see why.

## What to do
1. Copy v27 over your folder, then `git add -A`, `git commit -m "v27"`, `git push`. If you only want the minimal change, `netlify/functions/chat.mts` is the only source file that changed (plus the generated `api/chat.js`, rebuilt by `npm run build`).
2. In Vercel, Project > Settings > Environment Variables, make sure `GROQ_API_KEY` is set (and optionally `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`), then redeploy. Without a key the chat still shows "unavailable" (the function answers 503 and logs "neither GROQ_API_KEY nor GEMINI_API_KEY is configured").
3. Try the AI Twin again. If it fails, open Vercel > Logs, filter /api/chat and send me the lines starting with `chat:`.

## Checks
tsc, function type-check, eslint, 35 of 35 tests and the build pass. The bundled Vercel function was run locally with your domain.

Files touched: netlify/functions/chat.mts, api/chat.js (generated), tests/chat.test.mts, NOTE.md.
