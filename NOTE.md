# portfolio-v26: fixes "Could not resolve ./skills.css" on Vercel

## What went wrong
Your new Vercel log gets past the old-files problem and fails with: Could not resolve "./skills.css" from src/components/Skills.tsx.
Cause: your repo has an old file named `Skills.css` (capital S) from the previous site. Windows treats `Skills.css` and `skills.css` as the same file, so when v24/v25 was copied over your folder, Git kept the old capital-S name. Vercel runs on Linux, where `Skills.css` and `skills.css` are different files, so it could not find `skills.css`.
The same thing happens with the project image: your repo has `GetFlowersDaily.webp` but the code asked for `getflowersdaily.webp`, so the GetFlowersDaily picture would have been missing after deploy.

## Fix
I gave the two files new names that cannot collide with anything old:
- `src/components/skills.css` is now `src/components/skill-list.css`
- `public/projects/getflowersdaily.webp` is now `public/projects/getflowersdaily-cover.webp`
I checked every file in v26 against every file in your uploaded zip: these were the only two names that differed only by letter case.

## How to deploy it
Copy v26 over your folder (overwrite), then `git add -A`, `git commit -m "v26"`, `git push`. In `git status` you should see the two new files. The old `Skills.css` and `GetFlowersDaily.webp` can stay, they are not used.

## Also changed
`scripts/clean-stale-src.mjs` no longer deletes a file whose name differs from a current file only by letter case (it warns instead), because on Windows that would delete the real file. This matters if you ran it with `--delete` before: if `src/components/Skills.css` was removed, v26 is not affected since it uses the new name.

## Checks
tsc, eslint, 34 of 34 tests and the build pass from a fresh unzip, also with all of your old leftover files added.
Files touched: src/components/Skills.tsx, src/components/skill-list.css (renamed), src/data/projects.ts, public/projects/getflowersdaily-cover.webp (renamed), scripts/clean-stale-src.mjs, scripts/src-manifest.json, NOTE.md.
