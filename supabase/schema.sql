-- Run once in the Supabase SQL editor (Dashboard → SQL Editor → New query).
-- One row per user holding all revision progress as JSON.

create table if not exists public.revise_state (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.revise_state enable row level security;

-- A signed-in user can only ever see and change their own row.
create policy "revise_state: read own" on public.revise_state
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "revise_state: insert own" on public.revise_state
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "revise_state: update own" on public.revise_state
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "revise_state: delete own" on public.revise_state
  for delete to authenticated
  using ((select auth.uid()) = user_id);
