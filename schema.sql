-- ============================================================
-- Årsord 2027 — kör hela filen i Supabase SQL Editor
-- ============================================================
create extension if not exists pgcrypto;

create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9]{4,6}$'),
  status text not null default 'lobby'
    check (status in ('lobby', 'drawing', 'finished')),
  current_participant_id uuid,
  display_lang_seconds integer not null default 10,
  created_at timestamptz not null default now()
);

create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.sessions(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 80),
  -- Compressed JPEG data URL (base64). No Storage bucket needed.
  avatar_url text,
  verse_text text,
  verse_ref text,
  sort_order integer not null default 0,
  has_drawn boolean not null default false,
  created_at timestamptz not null default now()
);

-- current_participant_id points at a participant in the same app flow.
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'sessions_current_participant_fk'
  ) then
    alter table public.sessions
      add constraint sessions_current_participant_fk
      foreign key (current_participant_id)
      references public.participants(id) on delete set null;
  end if;
end $$;

create index if not exists participants_session_order_idx
  on public.participants (session_id, sort_order, created_at);

-- Hard guarantee: the same verse can never be drawn twice in one session,
-- even if two devices tap at exactly the same moment.
create unique index if not exists participants_unique_verse_per_session
  on public.participants (session_id, verse_ref)
  where verse_ref is not null;

-- ------------------------------------------------------------
-- Row Level Security
-- This is a no-login event app: the session code is the shared secret.
-- Anyone who knows a code can read/update that session, so only share
-- the code/link with your group and create a fresh session per event.
-- ------------------------------------------------------------
alter table public.sessions enable row level security;
alter table public.participants enable row level security;

drop policy if exists "arsord sessions select" on public.sessions;
drop policy if exists "arsord sessions insert" on public.sessions;
drop policy if exists "arsord sessions update" on public.sessions;
drop policy if exists "arsord sessions delete" on public.sessions;
create policy "arsord sessions select" on public.sessions for select to anon, authenticated using (true);
create policy "arsord sessions insert" on public.sessions for insert to anon, authenticated with check (true);
create policy "arsord sessions update" on public.sessions for update to anon, authenticated using (true) with check (true);
create policy "arsord sessions delete" on public.sessions for delete to anon, authenticated using (true);

drop policy if exists "arsord participants select" on public.participants;
drop policy if exists "arsord participants insert" on public.participants;
drop policy if exists "arsord participants update" on public.participants;
drop policy if exists "arsord participants delete" on public.participants;
create policy "arsord participants select" on public.participants for select to anon, authenticated using (true);
create policy "arsord participants insert" on public.participants for insert to anon, authenticated with check (true);
create policy "arsord participants update" on public.participants for update to anon, authenticated using (true) with check (true);
create policy "arsord participants delete" on public.participants for delete to anon, authenticated using (true);

-- ------------------------------------------------------------
-- Realtime: broadcast row changes to Admin / participants / projector.
-- ------------------------------------------------------------
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'sessions'
  ) then
    alter publication supabase_realtime add table public.sessions;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'participants'
  ) then
    alter publication supabase_realtime add table public.participants;
  end if;
exception when undefined_object then
  -- Older/local Supabase without the publication: enable Realtime for both
  -- tables under Database -> Replication in the dashboard instead.
  raise notice 'supabase_realtime publication not found; enable Realtime in dashboard';
end $$;
