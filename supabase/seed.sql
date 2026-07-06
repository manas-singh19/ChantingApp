-- ═══════════════════════════════════════════════════════════════════════
--  chanting · optional sample data
-- ═══════════════════════════════════════════════════════════════════════
--  Run AFTER schema.sql and AFTER you've signed up in the app, so the
--  Dashboard / History / Practices show populated content like the design.
--
--  1. Replace the email below with the account you signed up with.
--  2. Run in Supabase → SQL Editor.
-- ═══════════════════════════════════════════════════════════════════════

do $$
declare
  uid uuid;
begin
  select id into uid from auth.users where email = 'you@example.com' limit 1;
  if uid is null then
    raise notice 'No user with that email — sign up in the app first, then edit the email above.';
    return;
  end if;

  -- a few recent sessions across the last week
  insert into public.sessions (user_id, mantra, count, malas, duration_seconds, noise_note, started_at) values
    (uid, 'Om Namah Shivaya', 108, 1, 24 * 60, 'quiet room', now() - interval '0 day' + time '06:12'),
    (uid, 'Om Namah Shivaya', 184, 1, 41 * 60, 'some noise', now() - interval '0 day' + time '20:40'),
    (uid, 'Om Namah Shivaya', 216, 2, 24 * 60, 'quiet room', now() - interval '1 day' + time '06:30'),
    (uid, 'Hare Krishna',     108, 1, 15 * 60, 'quiet room', now() - interval '3 day' + time '07:00'),
    (uid, 'Gayatri Mantra',   108, 1, 22 * 60, 'quiet room', now() - interval '5 day' + time '06:45');

  -- an active practice
  insert into public.practices (user_id, name, mantra, goal_type, target, duration_days, is_active, progress)
  values (uid, '7-Day Sadhana', 'Om Namah Shivaya', 'Total count', 756, 7, true, 408);
end $$;
