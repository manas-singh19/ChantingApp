/** Practices: the built-in suggestions plus the user's active/custom ones. */
import { supabase } from '../lib/supabase';
import { PRACTICES, Practice as PresetPractice } from '../data/mock';

export interface ActivePractice {
  name: string;
  dayLabel: string; // "Day 4 of 7"
  progress: number; // 0..1
  progressLabel: string; // "408 of 756 chants"
  percentLabel: string; // "54%"
}

const MOCK_ACTIVE: ActivePractice = {
  name: '7-Day Sadhana',
  dayLabel: 'Day 4 of 7',
  progress: 0.54,
  progressLabel: '408 of 756 chants',
  percentLabel: '54%',
};

export function listPresets(): PresetPractice[] {
  return PRACTICES;
}

export async function getActivePractice(): Promise<ActivePractice | null> {
  if (!supabase) return MOCK_ACTIVE;

  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return null;

  const { data } = await supabase
    .from('practices')
    .select('*')
    .eq('user_id', uid)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!data) return null;

  const target = data.target ?? 0;
  const progress = target > 0 ? Math.min(1, data.progress / target) : 0;
  const dayNum = Math.min(
    data.duration_days ?? 0,
    Math.floor((Date.now() - new Date(data.created_at).getTime()) / 86400000) + 1,
  );

  return {
    name: data.name,
    dayLabel: data.duration_days ? `Day ${dayNum} of ${data.duration_days}` : 'Active',
    progress,
    progressLabel: `${data.progress.toLocaleString('en-US')} of ${target.toLocaleString(
      'en-US',
    )} chants`,
    percentLabel: `${Math.round(progress * 100)}%`,
  };
}

export interface PracticeInput {
  name: string;
  mantra: string;
  goalType: string;
  target?: number;
  durationDays?: number;
  reminderOn: boolean;
}

export async function createPractice(input: PracticeInput): Promise<void> {
  if (!supabase) return;
  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return;

  // make the newest practice the active one
  await supabase.from('practices').update({ is_active: false }).eq('user_id', uid);
  await supabase.from('practices').insert({
    user_id: uid,
    name: input.name,
    mantra: input.mantra,
    goal_type: input.goalType,
    target: input.target ?? null,
    duration_days: input.durationDays ?? null,
    reminder_on: input.reminderOn,
    is_active: true,
    progress: 0,
  });
}
