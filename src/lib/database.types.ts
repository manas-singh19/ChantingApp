/**
 * Types for the Supabase schema (see supabase/schema.sql). Hand-written to
 * match the tables 1:1. If you later run `supabase gen types typescript`,
 * you can replace this file with the generated output.
 */

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_initials: string | null;
  preferred_mantra: string;
  daily_target: number;
  language: string;
  background_sound: string;
  haptic_on: boolean;
  ripple_on: boolean;
  reminder_on: boolean;
  reminder_time: string;
  grace_days_banked: number;
  created_at: string;
}

export interface Mantra {
  id: string;
  user_id: string | null;
  name: string;
  devanagari: string | null;
  created_at: string;
}

export interface Session {
  id: string;
  user_id: string;
  mantra: string;
  count: number;
  malas: number;
  duration_seconds: number;
  noise_note: string | null;
  started_at: string;
  created_at: string;
}

export interface Practice {
  id: string;
  user_id: string;
  name: string;
  mantra: string | null;
  goal_type: string;
  target: number | null;
  duration_days: number | null;
  reminder_on: boolean;
  reminder_time: string;
  is_active: boolean;
  progress: number;
  created_at: string;
}

type Insertable<T, Optional extends keyof T> = Omit<T, Optional> &
  Partial<Pick<T, Optional>>;

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Insertable<Profile, 'created_at'>;
        Update: Partial<Profile>;
        Relationships: [];
      };
      mantras: {
        Row: Mantra;
        Insert: Insertable<Mantra, 'id' | 'created_at' | 'user_id'>;
        Update: Partial<Mantra>;
        Relationships: [];
      };
      sessions: {
        Row: Session;
        Insert: Insertable<Session, 'id' | 'created_at' | 'started_at'>;
        Update: Partial<Session>;
        Relationships: [];
      };
      practices: {
        Row: Practice;
        Insert: Insertable<Practice, 'id' | 'created_at'>;
        Update: Partial<Practice>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
