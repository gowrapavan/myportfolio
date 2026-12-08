# portfolio-v25: the build now ignores old leftover files

Your new Vercel log shows v24 was deployed (api/chat.js was written) but the old files are still in your repo: Hero.tsx, Navbar.tsx, ProjectCard.tsx and Sidebar.tsx. They are not used by the site, but `tsc -b` checked every file in `src/`, so they stopped the build again.

## Fix
`tsconfig.app.json` now checks only the files the site actually imports (starting from `src/main.tsx`) instead of everything in `src/`. Old files lying around can no longer break the build or end up in the site.

If you do not want to upload the whole zip, make just this one change in your repo, in `tsconfig.app.json`:
replace `"include": ["src"]` with `"files": ["src/main.tsx"]`, then commit and push.

## Proof
I copied all 37 leftover files from your uploaded zip into a copy of v25, then ran `npm run build` and the tests: the build passes and 34 of 34 tests pass. The same copy with the old setting failed with your exact errors. v25 also passes type-check, lint, build and tests from a fresh unzip.

## Still recommended
Delete the old files from your repo to keep it tidy: `node scripts/clean-stale-src.mjs --delete`, then commit. Not required any more.

## Reminder for Vercel
Add `GROQ_API_KEY`, optionally `GEMINI_API_KEY`, `SUPABASE_URL` and `SUPABASE_ANON_KEY` in Project > Settings > Environment Variables, then redeploy. See DEPLOY.md.

Files touched: tsconfig.app.json, DEPLOY.md, NOTE.md.
