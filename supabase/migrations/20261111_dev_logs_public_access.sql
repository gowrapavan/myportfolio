-- Dev logs: public read access limited to approved, non-sensitive columns.
-- Run in the Supabase SQL editor. Idempotent.
--
-- Note: the embedded /logs page (Gowra Logs) does not use this database. Only the AI Twin
-- function and the GitHub Action do.

create table if not exists public.dev_logs (
  id uuid primary key default gen_random_uuid(),
  content text not null,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.dev_logs add column if not exists git_diff   text;          -- legacy; no longer written
alter table public.dev_logs add column if not exists commit_sha text;
alter table public.dev_logs add column if not exists repo       text;
alter table public.dev_logs add column if not exists category   text;
alter table public.dev_logs add column if not exists is_public  boolean not null default true;

-- One log per commit: lets the CI job insert idempotently.
create unique index if not exists dev_logs_commit_sha_key on public.dev_logs (commit_sha) where commit_sha is not null;

-- 1. Row Level Security ON. With no policy for a role, that role sees nothing.
alter table public.dev_logs enable row level security;
alter table public.dev_logs force row level security;

-- 2. Strip every default privilege from the public-facing roles.
revoke all on public.dev_logs from anon, authenticated;

-- 3. Public read goes through a narrow view (approved fields only). The view runs with its
--    owner's rights on purpose; it is the single, reviewed door into this table.
drop view if exists public.dev_logs_public;
create view public.dev_logs_public as
  select id, content as summary, category, created_at
  from public.dev_logs
  where is_public;
grant select on public.dev_logs_public to anon, authenticated;

-- 4. The service role (GitHub Action) bypasses RLS and is the only writer. No insert/update/delete
--    policy exists for anon or authenticated, so they cannot write.

-- 5. Semantic-search helper (only if you created it earlier): not callable by the public.
do $$ begin
  if exists (select 1 from pg_proc where proname = 'match_dev_logs') then
    execute 'revoke execute on function public.match_dev_logs(vector, double precision, integer) from public, anon, authenticated';
  end if;
end $$;

-- OPTIONAL, recommended: raw diffs stored by the old workflow may contain secrets.
-- update public.dev_logs set git_diff = null;

-- Verify (run as anon via the REST API, expect: 401/permission denied for the first, rows for the second):
--   GET /rest/v1/dev_logs?select=git_diff
--   GET /rest/v1/dev_logs_public?select=summary&limit=3
