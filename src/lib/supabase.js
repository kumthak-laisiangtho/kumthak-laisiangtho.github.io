import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(
  url && anonKey && !url.includes('YOUR-PROJECT') && !anonKey.includes('YOUR-'),
)

export const supabase = isSupabaseConfigured ? createClient(url, anonKey) : null

export function requireSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase är inte konfigurerat. Kopiera .env.example till .env och fyll i VITE_SUPABASE_URL och VITE_SUPABASE_ANON_KEY.',
    )
  }
  return supabase
}
