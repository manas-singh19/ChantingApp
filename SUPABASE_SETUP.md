# Connecting Supabase

The app ships working against local **mock data**, so it runs with zero setup.
To connect a real database, follow the steps below — about 3 minutes. The
moment real credentials are in `src/config/env.ts`, every screen switches from
mock data to live Supabase automatically (auth, reads, and writes).

---

## 1. Create a Supabase project

1. Go to **[supabase.com](https://supabase.com)** → **Start your project** → sign in (GitHub or email).
2. Click **New project**.
   - **Name:** `chanting` (anything)
   - **Database Password:** generate one and save it somewhere (you won't paste it into the app, but keep it for the dashboard)
   - **Region:** closest to you
   - **Plan:** Free
3. Click **Create new project** and wait ~1 minute for it to provision.

---

## 2. Create the tables (run the schema)

1. In the left sidebar, open **SQL Editor** → **+ New query**.
2. Open [`supabase/schema.sql`](./supabase/schema.sql) from this repo, copy **all** of it, and paste it into the editor.
3. Click **Run** (or ⌘/Ctrl + Enter). You should see *"Success. No rows returned."*

This creates the `profiles`, `mantras`, `sessions`, and `practices` tables, the
Row Level Security policies, an auto-profile trigger on sign-up, and seeds the
built-in mantras.

---

## 3. Get your two values (the "key")

1. In the sidebar, open **Project Settings** (gear icon) → **API**
   (on newer dashboards this is split into **Data API** + **API Keys**).
2. Copy these two:

   | Value | Looks like |
   |---|---|
   | **Project URL** | `https://abcdefghijklmn.supabase.co` |
   | **anon / public** key (a.k.a. **Publishable key**) | `eyJhbGci…` (or `sb_publishable_…`) |

> The anon key is a **public client key** — it's meant to live in the app.
> Row Level Security (from step 2) is what actually protects your data.

---

## 4. Paste them into the app

Open [`src/config/env.ts`](./src/config/env.ts) and replace the two placeholder lines:

```ts
// before
export const SUPABASE_URL = 'YOUR_SUPABASE_URL';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// after (your real values)
export const SUPABASE_URL = 'https://abcdefghijklmn.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

Save the file. The app auto-detects real credentials via the
`isSupabaseConfigured` flag in the same file and flips from mock → live.

---

## 5. Reload the app

- **iOS Simulator:** press **⌘R** (or tap **R** twice) to reload.
- **Android emulator:** press **R** twice, or run `npm run android`.

Now **Sign in / Create account** use real Supabase Auth. Create an account →
your profile row is created automatically → the app reads and writes your live
data.

---

## Two gotchas

- **Confirmation email** — by default Supabase emails a sign-up confirmation
  link. For quick testing, turn it off at **Authentication → Sign In / Providers
  → Email → uncheck "Confirm email"**, then Save. Otherwise, confirm via the
  emailed link before signing in.
- **Empty at first** — a brand-new account has no sessions, so stats show `0`.
  To populate it like the mockups: sign up first, then edit the email in
  [`supabase/seed.sql`](./supabase/seed.sql) and run it in the SQL Editor.

---

## How it's wired (for reference)

| Piece | Location |
|---|---|
| Credentials + `isSupabaseConfigured` flag | `src/config/env.ts` |
| Supabase client (AsyncStorage sessions, auto-refresh, RN polyfills) | `src/lib/supabase.ts` |
| Domain types | `src/lib/database.types.ts` |
| Auth (sign in / up / out, session resume) | `src/context/AuthContext.tsx` |
| Data services (fall back to mock when unconfigured) | `src/services/*.ts` |
| Live-data hooks | `src/hooks/useAsync.ts` |
| SQL schema + RLS + trigger + seed | `supabase/schema.sql` |
| Optional sample data | `supabase/seed.sql` |

**Security note:** the anon key is safe to ship, but if you'd prefer not to
commit it, add `src/config/env.ts` to `.gitignore` and keep your own local copy.
