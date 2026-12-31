import { requireSupabase } from './supabase'
import { verses } from '../data/verses'

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no easily confused 0/O/1/I

export function generateCode(length = 6) {
  const bytes = new Uint8Array(length)
  crypto.getRandomValues(bytes)
  return [...bytes].map((b) => CODE_CHARS[b % CODE_CHARS.length]).join('')
}

export async function createSession() {
  const db = requireSupabase()
  for (let attempt = 0; attempt < 8; attempt++) {
    const code = generateCode(6)
    const { data, error } = await db
      .from('sessions')
      .insert({ code, status: 'lobby' })
      .select()
      .single()
    if (!error) return data
    if (error.code !== '23505') throw error // unique violation -> try a new code
  }
  throw new Error('Kunde inte skapa en unik sessionskod. Försök igen.')
}

export async function getSessionByCode(code) {
  const db = requireSupabase()
  const { data, error } = await db
    .from('sessions')
    .select('*')
    .eq('code', code.trim().toUpperCase())
    .maybeSingle()
  if (error) throw error
  return data
}

export async function listParticipants(sessionId) {
  const db = requireSupabase()
  const { data, error } = await db
    .from('participants')
    .select('*')
    .eq('session_id', sessionId)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true })
  if (error) throw error
  return data ?? []
}

export async function addParticipant(sessionId, { name, avatarUrl }) {
  const db = requireSupabase()
  const existing = await listParticipants(sessionId)
  const sortOrder = existing.length
    ? Math.max(...existing.map((p) => p.sort_order ?? 0)) + 1
    : 0
  const { data, error } = await db
    .from('participants')
    .insert({ session_id: sessionId, name: name.trim(), avatar_url: avatarUrl || null, sort_order: sortOrder })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateSession(sessionId, patch) {
  const db = requireSupabase()
  const { data, error } = await db.from('sessions').update(patch).eq('id', sessionId).select().single()
  if (error) throw error
  return data
}

export async function removeParticipant(participantId) {
  const db = requireSupabase()
  const { error } = await db.from('participants').delete().eq('id', participantId)
  if (error) throw error
}

export async function saveOrder(participants) {
  const db = requireSupabase()
  // Sequential updates keep sort_order unambiguous on every device.
  for (let i = 0; i < participants.length; i++) {
    const { error } = await db
      .from('participants')
      .update({ sort_order: i })
      .eq('id', participants[i].id)
    if (error) throw error
  }
}

// Draw one unused verse. The DB unique index is the final guard against
// duplicates; on a conflict we simply pick another unused verse and retry.
export async function drawVerse(sessionId, participantId) {
  const db = requireSupabase()
  for (let attempt = 0; attempt < 10; attempt++) {
    const all = await listParticipants(sessionId)
    const me = all.find((p) => p.id === participantId)
    if (me?.has_drawn && me.verse_ref) return me
    const used = new Set(all.map((p) => p.verse_ref).filter(Boolean))
    const pool = verses.filter((v) => !used.has(v.id))
    if (!pool.length) {
      throw new Error('Alla verser är redan utdelade i den här sessionen. Lägg till fler i src/data/verses.js.')
    }
    const pick = pool[Math.floor(Math.random() * pool.length)]
    const { data, error } = await db
      .from('participants')
      .update({ verse_text: pick.text.sv, verse_ref: pick.id, has_drawn: true })
      .eq('id', participantId)
      .eq('has_drawn', false)
      .select()
      .maybeSingle()
    if (!error && data) return data
    if (error && error.code !== '23505') throw error
    if (!data) {
      // Someone (or a double tap) already drew for this participant.
      const fresh = (await listParticipants(sessionId)).find((p) => p.id === participantId)
      if (fresh?.has_drawn) return fresh
    }
  }
  throw new Error('Dragningen krockade flera gånger. Försök igen.')
}

// Subscribe to both tables for one session; caller refetches on any change.
// Returns an unsubscribe function.
export function subscribeSession(sessionId, onChange) {
  const db = requireSupabase()
  const channel = db
    .channel(`arsord-${sessionId}`)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions', filter: `id=eq.${sessionId}` }, onChange)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'participants', filter: `session_id=eq.${sessionId}` }, onChange)
    // Refetch once subscribed, so a change made while connecting is not missed.
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') onChange()
    })
  return () => db.removeChannel(channel)
}

export function joinUrl(code) {
  // Hash routing keeps this working on GitHub Pages without rewrites.
  return `${window.location.origin}${window.location.pathname}#/join/${code}`
}
export function displayUrl(code) {
  return `${window.location.origin}${window.location.pathname}#/display/${code}`
}

export async function updateParticipantPhoto(participantId, avatarUrl) {
  const { error } = await requireSupabase().from('participants').update({ avatar_url: avatarUrl }).eq('id', participantId)
  if (error) throw error
}
