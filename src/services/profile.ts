/** Profile + settings. Falls back to the mock USER when unconfigured. */
import { supabase } from '../lib/supabase';
import { USER } from '../data/mock';

export interface ProfileView {
  name: string;
  firstName: string;
  email: string;
  initials: string;
  memberSince: string;
  preferredMantra: string;
  dailyTarget: number;
  language: string;
  backgroundSound: string;
  hapticOn: boolean;
  rippleOn: boolean;
  reminderOn: boolean;
  graceDaysBanked: number;
}

const MOCK_PROFILE: ProfileView = {
  name: USER.name,
  firstName: USER.firstName,
  email: USER.email,
  initials: USER.initials,
  memberSince: USER.memberSince,
  preferredMantra: USER.preferredMantra,
  dailyTarget: USER.dailyTarget,
  language: 'English',
  backgroundSound: 'Temple bell',
  hapticOn: true,
  rippleOn: true,
  reminderOn: true,
  graceDaysBanked: 2,
};

function monthYear(iso: string | null): string {
  if (!iso) return USER.memberSince;
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function initialsFrom(name: string | null, email: string | null): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/);
    return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase();
  }
  return (email ?? '?').slice(0, 2).toUpperCase();
}

export async function getProfile(): Promise<ProfileView> {
  if (!supabase) return MOCK_PROFILE;

  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return MOCK_PROFILE;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', uid)
    .single();

  if (error || !data) return { ...MOCK_PROFILE, email: auth.user?.email ?? '' };

  const name = data.full_name ?? '';
  return {
    name: name || (data.email ?? ''),
    firstName: name.split(/\s+/)[0] || 'there',
    email: data.email ?? auth.user?.email ?? '',
    initials: data.avatar_initials || initialsFrom(name, data.email),
    memberSince: monthYear(data.created_at),
    preferredMantra: data.preferred_mantra,
    dailyTarget: data.daily_target,
    language: data.language,
    backgroundSound: data.background_sound,
    hapticOn: data.haptic_on,
    rippleOn: data.ripple_on,
    reminderOn: data.reminder_on,
    graceDaysBanked: data.grace_days_banked,
  };
}

export interface ProfilePatch {
  name?: string;
  email?: string;
  preferredMantra?: string;
  dailyTarget?: number;
  language?: string;
  backgroundSound?: string;
  hapticOn?: boolean;
  rippleOn?: boolean;
  reminderOn?: boolean;
}

export async function updateProfile(patch: ProfilePatch): Promise<void> {
  if (!supabase) return;
  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return;

  await supabase
    .from('profiles')
    .update({
      full_name: patch.name,
      email: patch.email,
      preferred_mantra: patch.preferredMantra,
      daily_target: patch.dailyTarget,
      language: patch.language,
      background_sound: patch.backgroundSound,
      haptic_on: patch.hapticOn,
      ripple_on: patch.rippleOn,
      reminder_on: patch.reminderOn,
    })
    .eq('id', uid);
}
