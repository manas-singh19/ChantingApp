/**
 * Supabase client, configured for React Native:
 *  - AsyncStorage persists the auth session across launches
 *  - autoRefreshToken keeps the session fresh (paused when app backgrounds)
 *  - detectSessionInUrl is off (no browser redirect flow on mobile)
 *
 * When credentials are still placeholders (`isSupabaseConfigured === false`)
 * we export `null` and the data services fall back to mock data, so the app
 * keeps running until real values are added to src/config/env.ts.
 */
import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from '../config/env';

// Untyped client: query results are cast to the hand-written domain types in
// src/lib/database.types.ts inside each service. (supabase-js's generic-schema
// inference is version-fragile; casting at the service boundary is simpler and
// keeps the app-facing types stable.)
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

// Refresh the auth token only while the app is in the foreground.
if (supabase) {
  AppState.addEventListener('change', state => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}

export { isSupabaseConfigured };
