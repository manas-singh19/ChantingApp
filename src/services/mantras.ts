/** Mantra list — global built-ins plus the user's custom mantras. */
import { supabase } from '../lib/supabase';
import { MANTRAS, Mantra } from '../data/mock';

export async function listMantras(): Promise<Mantra[]> {
  if (!supabase) return MANTRAS;

  const { data, error } = await supabase
    .from('mantras')
    .select('name, devanagari')
    .order('created_at', { ascending: true });

  if (error || !data || data.length === 0) return MANTRAS;
  return data.map(m => ({ name: m.name, devanagari: m.devanagari ?? '' }));
}

export async function addMantra(name: string, devanagari: string): Promise<void> {
  if (!supabase) return;
  const { data: auth } = await supabase.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return;
  await supabase.from('mantras').insert({ name, devanagari, user_id: uid });
}
