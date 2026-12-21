-- Run once in a new Supabase project using the dashboard SQL editor.
-- The whole transaction rolls back if either table name is already in use.
begin;

create table public.payai_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision integer not null check (revision > 0),
  backup jsonb not null check (
    jsonb_typeof(backup) = 'object'
    and backup ? 'version' and backup ->> 'version' = '2'
    and backup ? 'newtab' and jsonb_typeof(backup -> 'newtab') = 'object'
    and octet_length(backup::text) <= 12582912
  )
);
create table public.payai_maps (
  user_id uuid primary key references auth.users(id) on delete cascade,
  pack jsonb not null check (
    jsonb_typeof(pack) = 'object' and octet_length(pack::text) <= 10485760
  )
);

alter table public.payai_progress enable row level security;
alter table public.payai_maps enable row level security;
revoke all on public.payai_progress, public.payai_maps from public, anon, authenticated;
grant usage on schema public to authenticated;
grant select, insert on public.payai_progress, public.payai_maps to authenticated;
grant update (revision, backup) on public.payai_progress to authenticated;
grant update (pack) on public.payai_maps to authenticated;

create policy payai_own_progress on public.payai_progress
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy payai_own_map on public.payai_maps
  for all to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
