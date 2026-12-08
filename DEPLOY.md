# Deploy checklist (Netlify)

1. Push this folder to your GitHub repo (or drag it into Netlify). Build command `npm run build`, publish folder `dist` (already in netlify.toml).
2. Netlify > Site settings > Environment variables. Server-side only, never names starting with VITE_:
   - `GROQ_API_KEY` (required for the AI Twin)
   - `GEMINI_API_KEY` (optional backup)
   - `SUPABASE_URL` and `SUPABASE_ANON_KEY` (used to read the dev logs)
   - Do NOT set `GROQ_MODEL` unless you want to force one model (llama-3.1-8b-instant does not work with your key).
3. Redeploy after saving variables (Deploys > Trigger deploy > Clear cache and deploy).
4. GitHub repo > Settings > Secrets (for the dev-logger workflow): `GROQ_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
5. After it is live, check:
   - https://YOUR-SITE/api/chat answers POST requests (open the AI Twin and ask "Is he available for freelance work?")
   - /sitemap.xml lists /projects/getflowersdaily and not goal4u-prototype
   - the portrait loads, and Dev logs, Goal4U and ZiloPlay pages open inside their frames
   - on your phone: home, projects, one article, the chat
