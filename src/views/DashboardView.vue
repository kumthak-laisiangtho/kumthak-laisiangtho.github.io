<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { supabase } from '../lib/supabase'
import { verses } from '../data/verses'
import { t } from '../lib/i18n'

const MAX_CONNECTIONS = 200 // Supabase free plan realtime limit
const sessions = ref([])
const counts = ref({}) // session_id -> { total, drawn }
const updated = ref(null)
const error = ref('')
let timer = null
let channel = null

async function load() {
  if (!supabase) return
  try {
    const [s, p] = await Promise.all([
      supabase.from('sessions').select('id,code,status,created_at').order('created_at', { ascending: false }),
      supabase.from('participants').select('session_id,has_drawn'),
    ])
    if (s.error) throw s.error
    if (p.error) throw p.error
    sessions.value = s.data ?? []
    const c = {}
    for (const row of p.data ?? []) {
      c[row.session_id] ??= { total: 0, drawn: 0 }
      c[row.session_id].total++
      if (row.has_drawn) c[row.session_id].drawn++
    }
    counts.value = c
    updated.value = new Date()
    error.value = ''
  } catch (e) {
    error.value = e.message || String(e)
  }
}

const active = computed(() => sessions.value.filter((s) => s.status !== 'finished'))
const totalParticipants = computed(() =>
  active.value.reduce((n, s) => n + (counts.value[s.id]?.total ?? 0), 0))
const totalDrawn = computed(() =>
  active.value.reduce((n, s) => n + (counts.value[s.id]?.drawn ?? 0), 0))
// Estimate: each participant = 1 connection, plus admin + projector per active session, plus this dashboard.
const usedConnections = computed(() => totalParticipants.value + active.value.length * 2 + 1)
const placesLeft = computed(() => Math.max(0, MAX_CONNECTIONS - usedConnections.value))
const usedPct = computed(() => Math.min(100, Math.round((usedConnections.value / MAX_CONNECTIONS) * 100)))

onMounted(() => {
  load()
  timer = setInterval(load, 5000)
  if (supabase) {
    channel = supabase.channel('dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions' }, load)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'participants' }, load)
      .subscribe()
  }
})
onUnmounted(() => {
  clearInterval(timer)
  if (channel) supabase?.removeChannel(channel)
})
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 pb-16">
    <h1 class="mt-4 text-center font-serif text-4xl font-bold uppercase">📊 {{ t('dashboard') }}</h1>
    <p class="mt-2 text-center text-stone-500">
      {{ t('dashboardLive') }}<span v-if="updated"> · {{ updated.toLocaleTimeString() }}</span>
    </p>
    <p v-if="error" class="mt-4 rounded-2xl bg-red-50 p-3 text-center text-red-800">{{ error }}</p>

    <section class="card mt-8 text-center">
      <p class="text-sm font-bold uppercase tracking-[0.25em] text-amber-700">{{ t('placesLeft') }}</p>
      <p class="mt-1 font-serif text-7xl font-bold" :class="placesLeft < 20 ? 'text-red-400' : placesLeft < 60 ? 'text-amber-300' : 'text-emerald-300'">
        {{ placesLeft }}
      </p>
      <p class="text-stone-500">{{ t('ofMaxConnections', { max: MAX_CONNECTIONS }) }}</p>
      <div class="mx-auto mt-4 h-4 max-w-md overflow-hidden rounded-full bg-white/10">
        <div class="h-full rounded-full transition-all duration-700"
             :class="placesLeft < 20 ? 'bg-red-400' : placesLeft < 60 ? 'bg-amber-400' : 'bg-emerald-400'"
             :style="{ width: usedPct + '%' }" />
      </div>
      <p class="mt-2 text-sm text-stone-500">{{ t('connectionsUsed', { n: usedConnections, pct: usedPct }) }}</p>
    </section>

    <section class="mt-6 grid gap-4 sm:grid-cols-3">
      <div class="card text-center">
        <p class="font-serif text-4xl font-bold">{{ active.length }}</p>
        <p class="text-stone-500">{{ t('activeSessions') }}</p>
      </div>
      <div class="card text-center">
        <p class="font-serif text-4xl font-bold">{{ totalParticipants }}</p>
        <p class="text-stone-500">{{ t('participantsTotal') }}</p>
      </div>
      <div class="card text-center">
        <p class="font-serif text-4xl font-bold">{{ totalDrawn }}</p>
        <p class="text-stone-500">{{ t('drawnTotal') }}</p>
      </div>
    </section>

    <section class="card mt-6">
      <h2 class="font-serif text-2xl font-bold uppercase">{{ t('sessions') }}</h2>
      <p v-if="!sessions.length" class="mt-3 text-stone-500">{{ t('noSessions') }}</p>
      <ul v-else class="mt-4 space-y-3">
        <li v-for="s in sessions" :key="s.id" class="rounded-2xl bg-white/5 p-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-mono text-lg font-bold tracking-widest">{{ s.code }}</span>
            <span class="rounded-full px-3 py-1 text-xs font-bold uppercase"
                  :class="s.status === 'finished' ? 'bg-white/10 text-stone-400' : s.status === 'drawing' ? 'bg-amber-500/25 text-amber-200' : 'bg-emerald-500/25 text-emerald-200'">
              {{ t('status_' + s.status) }}
            </span>
          </div>
          <div class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-stone-500">
            <span>👥 {{ counts[s.id]?.total ?? 0 }} {{ t('participants') }}</span>
            <span>🎉 {{ counts[s.id]?.drawn ?? 0 }} {{ t('hasDrawn') }}</span>
            <span>📖 {{ Math.max(0, verses.length - (counts[s.id]?.total ?? 0)) }} {{ t('versesLeft') }}</span>
          </div>
          <div class="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div class="h-full bg-amber-400 transition-all duration-700"
                 :style="{ width: Math.min(100, ((counts[s.id]?.total ?? 0) / verses.length) * 100) + '%' }" />
          </div>
        </li>
      </ul>
      <p class="mt-4 text-xs text-stone-500">{{ t('dashboardNote') }}</p>
    </section>
  </main>
</template>
