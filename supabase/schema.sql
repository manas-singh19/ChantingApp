-- ═══════════════════════════════════════════════════════════════════════
--  chanting · Supabase schema
-- ═══════════════════════════════════════════════════════════════════════
--  Run this once in the Supabase dashboard → SQL Editor → New query → Run.
--  It creates the tables, Row Level Security policies, an auto-profile
--  trigger on sign-up, and seeds the default mantras.
-- ═══════════════════════════════════════════════════════════════════════

-- ── profiles ─────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id                uuid primary key references auth.users (id) on delete cascade,
  full_name         text,
  email             text,
  avatar_initials   text,
  preferred_mantra  text    not null default 'Om Namah Shivaya',
  daily_target      integer not null default 108,
  language          text    not null default 'English',
  background_sound  text    not null default 'Temple bell',
  haptic_on         boolean not null default true,
  ripple_on         boolean not null default true,
  reminder_on       boolean not null default true,
  reminder_time     text    not null default '06:00',
  grace_days_banked integer not null default 2,
  created_at        timestamptz not null default now()
);

-- ── mantras (user_id null = built-in/global; else a user's custom mantra) ─
create table if not exists public.mantras (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid references auth.users (id) on delete cascade,
  name       text not null,
  devanagari text,
  created_at timestamptz not null default now()
);

-- ── sessions ─────────────────────────────────────────────────────────────
create table if not exists public.sessions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  mantra           text not null,
  count            integer not null default 0,
  malas            integer not null default 0,
  duration_seconds integer not null default 0,
  noise_note       text,
  started_at       timestamptz not null default now(),
  created_at       timestamptz not null default now()
);
create index if not exists sessions_user_started_idx
  on public.sessions (user_id, started_at desc);

-- ── practices ────────────────────────────────────────────────────────────
create table if not exists public.practices (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  name          text not null,
  mantra        text,
  goal_type     text not null default 'Total count',  -- Total count | Daily count | Streak
  target        integer,
  duration_days integer,
  reminder_on   boolean not null default true,
  reminder_time text    not null default '06:00',
  is_active     boolean not null default false,
  progress      integer not null default 0,
  created_at    timestamptz not null default now()
);

-- ── Row Level Security ───────────────────────────────────────────────────
alter table public.profiles  enable row level security;
alter table public.mantras   enable row level security;
alter table public.sessions  enable row level security;
alter table public.practices enable row level security;

-- profiles: a user sees & edits only their own row
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);
drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

-- mantras: everyone can read the global set + their own; write only their own
drop policy if exists "mantras_select" on public.mantras;
create policy "mantras_select" on public.mantras
  for select using (user_id is null or auth.uid() = user_id);
drop policy if exists "mantras_insert_own" on public.mantras;
create policy "mantras_insert_own" on public.mantras
  for insert with check (auth.uid() = user_id);
drop policy if exists "mantras_modify_own" on public.mantras;
create policy "mantras_modify_own" on public.mantras
  for update using (auth.uid() = user_id);
drop policy if exists "mantras_delete_own" on public.mantras;
create policy "mantras_delete_own" on public.mantras
  for delete using (auth.uid() = user_id);

-- sessions & practices: full CRUD only on your own rows
drop policy if exists "sessions_all_own" on public.sessions;
create policy "sessions_all_own" on public.sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "practices_all_own" on public.practices;
create policy "practices_all_own" on public.practices
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ── Auto-create a profile row when a user signs up ───────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  name text := coalesce(new.raw_user_meta_data ->> 'full_name', '');
begin
  insert into public.profiles (id, full_name, email, avatar_initials)
  values (
    new.id,
    nullif(name, ''),
    new.email,
    upper(
      left(split_part(name, ' ', 1), 1) ||
      coalesce(left(nullif(split_part(name, ' ', 2), ''), 1), '')
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Seed the built-in mantras (global, user_id null) ─────────────────────
insert into public.mantras (name, devanagari, user_id) values
  ('Om Namah Shivaya',  'ॐ नमः शिवाय',        null),
  ('Gayatri Mantra',    'ॐ भूर्भुवः स्वः…',    null),
  ('Hare Krishna',      'हरे कृष्ण हरे कृष्ण…', null),
  ('Om Mani Padme Hum', 'ॐ मणि पद्मे हूँ',     null)
on conflict do nothing;
