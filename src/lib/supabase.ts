import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Generate or retrieve a session ID for anonymous likes
export function getSessionId(): string {
  let sessionId = localStorage.getItem('nextsound_session_id');
  if (!sessionId) {
    const array = new Uint8Array(12);
    crypto.getRandomValues(array);
    sessionId = 'session_' + Array.from(array, b => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem('nextsound_session_id', sessionId);
  }
  return sessionId;
}
