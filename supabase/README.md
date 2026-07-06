# Supabase setup

The app works out of the box against local **mock data**. To connect a real
database, do the following once.

## 1. Create a project
- Go to [supabase.com](https://supabase.com) → **New project** (free tier is fine).
- Wait for it to provision.

## 2. Add the schema
- Open **SQL Editor → New query**, paste all of [`schema.sql`](./schema.sql), and **Run**.
- This creates the `profiles`, `mantras`, `sessions`, `practices` tables, Row
  Level Security policies, an auto-profile trigger on sign-up, and seeds the
  built-in mantras.

## 3. Add your credentials
- In the dashboard: **Project Settings → API**.
- Copy **Project URL** and the **anon / public** key into
  [`src/config/env.ts`](../src/config/env.ts):

  ```ts
  export const SUPABASE_URL = 'https://xxxx.supabase.co';
  export const SUPABASE_ANON_KEY = 'eyJhbGci...';
  ```

- The anon key is a **public** client key — it's safe in the app; RLS protects the data.
- Reload the app. Every screen now reads/writes live Supabase data, and
  Login / Sign-up / Log-out use Supabase Auth.

## 4. (Optional) sample data
- Sign up in the app first, then edit the email in [`seed.sql`](./seed.sql)
  and run it to populate example sessions + an active practice, so the
  Dashboard / History / Practices look populated like the design.

## Notes
- Email confirmations: by default Supabase Auth sends a confirmation email on
  sign-up. For quick testing, turn it off under **Authentication → Providers →
  Email → "Confirm email"**, or confirm via the emailed link.
- Password reset ("Forgot password?") emails a recovery link; configure the
  redirect URL under **Authentication → URL Configuration** if you wire a deep
  link for it.
