/**
 * ─────────────────────────────────────────────────────────────────────────
 *  Supabase credentials
 * ─────────────────────────────────────────────────────────────────────────
 *  Paste your project's values below. Find them in the Supabase dashboard →
 *  Project Settings → API:
 *    • Project URL   → SUPABASE_URL   (e.g. https://abcdefgh.supabase.co)
 *    • anon / public → SUPABASE_ANON_KEY
 *
 *  The anon key is a PUBLIC client key — it is safe to ship in the app. Row
 *  Level Security (see supabase/schema.sql) is what actually protects data.
 *
 *  Until you replace the placeholders, the app runs against local mock data
 *  (nothing breaks). As soon as real values are here, every screen switches
 *  to live Supabase data automatically.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const SUPABASE_URL = 'YOUR_SUPABASE_URL';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

/** True once real credentials have been filled in above. */
export const isSupabaseConfigured =
  SUPABASE_URL.startsWith('https://') &&
  SUPABASE_URL.includes('.supabase.co') &&
  SUPABASE_ANON_KEY.length > 20 &&
  SUPABASE_ANON_KEY !== 'YOUR_SUPABASE_ANON_KEY';
