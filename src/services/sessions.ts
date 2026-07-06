/** Sessions: stats, history, weekly insights, and CRUD. Mock fallback. */
import { supabase } from '../lib/supabase';
import type { Session } from '../lib/database.types';
import {
  STATS,
  PREVIOUS_SESSIONS,
  SELECTED_DAY_SESSIONS,
  HISTORY_MONTH,
  WEEK_BARS,
  SessionRow,
} from '../data/mock';

/* ── formatting helpers ─────────────────────────────────────────────── */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const dayKey = (d: Date) => startOfDay(d).getTime();

function fmtDuration(sec: number) {
  return `${Math.max(1, Math.round(sec / 60))} min`;
}
function fmtDay(iso: string) {
  const d = new Date(iso);
  const today = dayKey(new Date());
  const diff = Math.round((today - dayKey(d)) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}
function heatLevel(count: number) {
  if (count <= 0) return 0;
  if (count < 54) return 1;
  if (count < 108) return 2;
  if (count < 216) return 3;
  return 4;
}

async function userId(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

async function fetchAll(): Promise<Session[]> {
  if (!supabase) return [];
  const uid = await userId();
  if (!uid) return [];
  const { data } = await supabase
    .from('sessions')
    .select('*')
    .eq('user_id', uid)
    .order('started_at', { ascending: false });
  return data ?? [];
}

/* ── stats ──────────────────────────────────────────────────────────── */
export interface Stats {
  todayCount: number;
  streak: number;
  allTimeCount: number;
  allTime: string; // formatted with commas
  malas: number;
}

export async function getStats(): Promise<Stats> {
  if (!supabase)
    return {
      todayCount: STATS.today,
      streak: STATS.streak,
      allTimeCount: 8412,
      allTime: STATS.allTime,
      malas: STATS.malas,
    };

  const sessions = await fetchAll();
  const today = dayKey(new Date());

  let todayCount = 0;
  let allTimeCount = 0;
  let malas = 0;
  const days = new Set<number>();
  for (const s of sessions) {
    allTimeCount += s.count;
    malas += s.malas;
    const k = dayKey(new Date(s.started_at));
    days.add(k);
    if (k === today) todayCount += s.count;
  }

  // streak: consecutive days ending today (or yesterday) with a session
  let streak = 0;
  let cursor = today;
  if (!days.has(today) && days.has(today - 86400000)) cursor = today - 86400000;
  while (days.has(cursor)) {
    streak += 1;
    cursor -= 86400000;
  }

  return {
    todayCount,
    streak,
    allTimeCount,
    allTime: allTimeCount.toLocaleString('en-US'),
    malas,
  };
}

/* ── recent / day lists ─────────────────────────────────────────────── */
const toRow = (s: Session): SessionRow & { id: string } => ({
  id: s.id,
  mantra: s.mantra,
  meta: `${fmtDay(s.started_at)} · ${fmtDuration(s.duration_seconds)}`,
  count: s.count,
});

export async function getRecentSessions(
  limit = 2,
): Promise<(SessionRow & { id?: string })[]> {
  if (!supabase) return PREVIOUS_SESSIONS;
  const sessions = await fetchAll();
  if (sessions.length === 0) return [];
  return sessions.slice(0, limit).map(toRow);
}

export async function getDaySessions(date = new Date()): Promise<{
  label: string;
  total: number;
  rows: (SessionRow & { id?: string })[];
}> {
  const label = date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  if (!supabase) {
    const total = SELECTED_DAY_SESSIONS.reduce((a, s) => a + s.count, 0);
    return { label, total, rows: SELECTED_DAY_SESSIONS };
  }

  const sessions = await fetchAll();
  const key = dayKey(date);
  const day = sessions.filter(s => dayKey(new Date(s.started_at)) === key);
  const total = day.reduce((a, s) => a + s.count, 0);
  const rows = day.map(s => ({
    id: s.id,
    mantra: s.mantra,
    meta: `${fmtTime(s.started_at)} · ${fmtDuration(s.duration_seconds)}${
      s.noise_note ? ` · ${s.noise_note}` : ''
    }`,
    count: s.count,
  }));
  return { label, total, rows };
}

/* ── month heatmap ──────────────────────────────────────────────────── */
export async function getMonthHeat(
  year: number,
  month: number,
): Promise<{ byDay: Record<number, number>; today: number }> {
  const now = new Date();
  const today =
    now.getFullYear() === year && now.getMonth() === month ? now.getDate() : -1;

  if (!supabase) {
    const byDay: Record<number, number> = {};
    HISTORY_MONTH.forEach(d => {
      byDay[d.day] = d.level;
    });
    return { byDay, today: 4 };
  }

  const sessions = await fetchAll();
  const totals: Record<number, number> = {};
  for (const s of sessions) {
    const d = new Date(s.started_at);
    if (d.getFullYear() === year && d.getMonth() === month) {
      totals[d.getDate()] = (totals[d.getDate()] ?? 0) + s.count;
    }
  }
  const byDay: Record<number, number> = {};
  Object.keys(totals).forEach(k => {
    byDay[+k] = heatLevel(totals[+k]);
  });
  return { byDay, today };
}

/* ── weekly insights ────────────────────────────────────────────────── */
export interface WeekInsights {
  total: string;
  bars: { day: string; h: number; level: number }[];
  daysPracticed: number;
  avgMinutes: number;
}

export async function getWeekInsights(): Promise<WeekInsights> {
  if (!supabase)
    return {
      total: '1,286',
      bars: WEEK_BARS,
      daysPracticed: 6,
      avgMinutes: 26,
    };

  const sessions = await fetchAll();
  const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const today = startOfDay(new Date());
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7)); // this week's Monday

  const perDay = new Array(7).fill(0);
  let weekMinutes = 0;
  let weekSessions = 0;
  let total = 0;
  const practicedDays = new Set<number>();

  for (const s of sessions) {
    const d = startOfDay(new Date(s.started_at));
    const idx = Math.round((d.getTime() - monday.getTime()) / 86400000);
    if (idx >= 0 && idx < 7) {
      perDay[idx] += s.count;
      weekMinutes += s.duration_seconds / 60;
      weekSessions += 1;
      total += s.count;
      practicedDays.add(idx);
    }
  }

  const max = Math.max(1, ...perDay);
  const bars = perDay.map((count, i) => ({
    day: labels[i],
    h: Math.max(8, Math.round((count / max) * 80)),
    level: heatLevel(count),
  }));

  return {
    total: total.toLocaleString('en-US'),
    bars,
    daysPracticed: practicedDays.size,
    avgMinutes: weekSessions ? Math.round(weekMinutes / weekSessions) : 0,
  };
}

/* ── writes ─────────────────────────────────────────────────────────── */
export interface SessionInput {
  mantra: string;
  count: number;
  malas: number;
  durationSeconds: number;
  noiseNote?: string;
}

export async function createSession(input: SessionInput): Promise<void> {
  if (!supabase) return;
  const uid = await userId();
  if (!uid) return;
  await supabase.from('sessions').insert({
    user_id: uid,
    mantra: input.mantra,
    count: input.count,
    malas: input.malas,
    duration_seconds: input.durationSeconds,
    noise_note: input.noiseNote ?? null,
  });
}

export async function updateSession(
  id: string,
  patch: { mantra?: string; count?: number },
): Promise<void> {
  if (!supabase) return;
  await supabase.from('sessions').update(patch).eq('id', id);
}

export async function deleteSession(id: string): Promise<void> {
  if (!supabase) return;
  await supabase.from('sessions').delete().eq('id', id);
}
