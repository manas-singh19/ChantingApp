/**
 * Mock content for the v1 UI. Mirrors the sample data in the design handoff so
 * every screen renders with the same copy as the mockups.
 */

export interface Mantra {
  name: string;
  devanagari: string;
}

export const MANTRAS: Mantra[] = [
  { name: 'Om Namah Shivaya', devanagari: 'ॐ नमः शिवाय' },
  { name: 'Gayatri Mantra', devanagari: 'ॐ भूर्भुवः स्वः…' },
  { name: 'Hare Krishna', devanagari: 'हरे कृष्ण हरे कृष्ण…' },
  { name: 'Om Mani Padme Hum', devanagari: 'ॐ मणि पद्मे हूँ' },
];

export const USER = {
  name: 'Arjun Sharma',
  firstName: 'Arjun',
  email: 'arjun@example.com',
  initials: 'AS',
  memberSince: 'March 2026',
  preferredMantra: 'Om Namah Shivaya',
  dailyTarget: 108,
};

export const STATS = {
  today: 184,
  streak: 12,
  allTime: '8,412',
  malas: 77,
};

export interface SessionRow {
  mantra: string;
  meta: string;
  count: number;
}

export const PREVIOUS_SESSIONS: SessionRow[] = [
  { mantra: 'Om Namah Shivaya', meta: 'Yesterday · 24 min', count: 216 },
  { mantra: 'Hare Krishna', meta: 'Jul 2 · 15 min', count: 108 },
];

export const SELECTED_DAY_SESSIONS: SessionRow[] = [
  { mantra: 'Om Namah Shivaya', meta: '6:12 AM · 24 min · quiet room', count: 108 },
  { mantra: 'Om Namah Shivaya', meta: '8:40 PM · 41 min · some noise', count: 184 },
];

export interface Practice {
  badge: string;
  name: string;
  detail: string;
}

export const PRACTICES: Practice[] = [
  { badge: '10K', name: '10,000 Chants', detail: 'At your own pace · no time limit' },
  { badge: '108', name: 'One Mala a Day', detail: '108 chants daily · builds your streak' },
  { badge: '21', name: '21-Day Streak', detail: 'Chant every day for three weeks' },
];

export const LANGUAGES = [
  { label: 'English', sub: '' },
  { label: 'हिन्दी', sub: 'Hindi' },
  { label: 'संस्कृतम्', sub: 'Sanskrit' },
  { label: 'தமிழ்', sub: 'Tamil' },
];

/** Calendar heatmap intensity per day for the History month (0 = future). */
export const HISTORY_MONTH: { day: number; level: number }[] = [
  { day: 1, level: 1 },
  { day: 2, level: 2 },
  { day: 3, level: 3 },
  { day: 4, level: 4 },
  { day: 5, level: 2 },
  { day: 6, level: 0 },
  { day: 7, level: 0 },
  { day: 8, level: 0 },
  { day: 9, level: 0 },
  { day: 10, level: 0 },
  { day: 11, level: 0 },
  { day: 12, level: 0 },
];

export const WEEK_BARS = [
  { day: 'M', h: 38, level: 2 },
  { day: 'T', h: 52, level: 2 },
  { day: 'W', h: 30, level: 2 },
  { day: 'T', h: 64, level: 3 },
  { day: 'F', h: 80, level: 4 },
  { day: 'S', h: 44, level: 2 },
  { day: 'S', h: 12, level: 1 },
];
