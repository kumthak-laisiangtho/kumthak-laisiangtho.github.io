<script setup>
import { computed, onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import Avatar from '../components/Avatar.vue'
import { useSession } from '../composables/useSession'
import { displayUrl, joinUrl, removeParticipant, saveOrder, updateSession } from '../lib/api'

const props = defineProps({ code: { type: String, required: true } })
const code = props.code.toUpperCase()
const { session, participants, current, drawnCount, loading, error, refresh, start } = useSession(code)

const qr = ref('')
const copied = ref('')
const busy = ref(false)
const actionError = ref('')

const nextWaiting = computed(() => participants.value.find((p) => !p.has_drawn) ?? null)
const allDrawn = computed(() => participants.value.length > 0 && drawnCount.value === participants.value.length)

onMounted(async () => {
  await start()
  qr.value = await QRCode.toDataURL(joinUrl(code), { width: 360, margin: 2 })
})

async function copy(text, label) {
  await navigator.clipboard.writeText(text)
  copied.value = label
  setTimeout(() => (copied.value = ''), 1800)
}

async function run(fn) {
  busy.value = true
  actionError.value = ''
  try {
    await fn()
    await refresh()
  } catch (e) {
    actionError.value = e.message
  } finally {
    busy.value = false
  }
}

const startDrawing = () =>
  run(async () => {
    const first = nextWaiting.value
    if (!first) return
    await updateSession(session.value.id, { status: 'drawing', current_participant_id: first.id })
  })

// Advance to the next person who has not drawn yet (skips anyone already done).
const nextPerson = () =>
  run(async () => {
    const idx = participants.value.findIndex((p) => p.id === current.value?.id)
    const after = participants.value.slice(idx + 1).find((p) => !p.has_drawn)
    const wrap = participants.value.find((p) => !p.has_drawn && p.id !== current.value?.id)
    const next = after ?? wrap
    if (!next) {
      await updateSession(session.value.id, { status: 'finished', current_participant_id: null })
    } else {
      await updateSession(session.value.id, { status: 'drawing', current_participant_id: next.id })
    }
  })

const finish = () => run(() => updateSession(session.value.id, { status: 'finished', current_participant_id: null }))
const backToLobby = () => run(() => updateSession(session.value.id, { status: 'lobby', current_participant_id: null }))

function move(index, dir) {
  const list = [...participants.value]
  const target = index + dir
  if (target < 0 || target >= list.length) return
  ;[list[index], list[target]] = [list[target], list[index]]
  participants.value = list // instant feedback; Realtime confirms for everyone
  run(() => saveOrder(list))
}

function remove(p) {
  if (!confirm(`Ta bort ${p.name} från sessionen?`)) return
  run(async () => {
    if (session.value.current_participant_id === p.id) {
      await updateSession(session.value.id, { current_participant_id: null })
    }
    await removeParticipant(p.id)
  })
}
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 pb-16">
    <p v-if="loading" class="py-16 text-center text-stone-500">Laddar session…</p>
    <div v-else-if="error || !session" class="card mx-auto max-w-lg text-center">
      <p class="font-bold">Sessionen hittades inte</p>
      <p class="mt-1 text-stone-600">{{ error || `Ingen session med koden ${code}.` }}</p>
      <RouterLink to="/" class="btn-primary mt-4">Till startsidan</RouterLink>
    </div>

    <template v-else>
      <section class="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div class="card text-center">
          <p class="text-sm font-bold uppercase tracking-widest text-stone-500">Sessionskod</p>
          <p class="mt-1 text-5xl font-extrabold tracking-[0.15em]">{{ code }}</p>
          <img v-if="qr" :src="qr" alt="QR-kod till deltagarlänken" class="mx-auto mt-4 h-52 w-52 rounded-2xl ring-1 ring-stone-200" />
          <p class="mt-2 break-all text-xs text-stone-500">{{ joinUrl(code) }}</p>
          <div class="mt-4 grid gap-2">
            <button class="btn-secondary" @click="copy(joinUrl(code), 'join')">{{ copied === 'join' ? 'Kopierad ✓' : 'Kopiera deltagarlänk' }}</button>
            <button class="btn-secondary" @click="copy(displayUrl(code), 'display')">{{ copied === 'display' ? 'Kopierad ✓' : 'Kopiera projektorlänk' }}</button>
            <a class="btn-secondary" :href="displayUrl(code)" target="_blank" rel="noopener">Öppna projektorvy ↗</a>
          </div>
          <p class="mt-4 text-sm text-stone-500">{{ participants.length }} anmälda • {{ drawnCount }} har dragit</p>
        </div>

        <div class="space-y-6">
          <div class="card">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h1 class="font-serif text-3xl font-bold">Admin</h1>
              <span class="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
                {{ session.status === 'lobby' ? 'Väntrum' : session.status === 'drawing' ? 'Lottning pågår' : 'Avslutad' }}
              </span>
            </div>

            <div v-if="session.status === 'drawing' && current" class="mt-4 flex items-center gap-4 rounded-3xl bg-stone-900 p-4 text-white">
              <Avatar :participant="current" size-class="h-16 w-16 text-xl" />
              <div>
                <p class="text-sm uppercase tracking-widest text-amber-300">Nu är det</p>
                <p class="text-2xl font-bold">{{ current.name }}</p>
                <p class="text-sm text-stone-300">{{ current.has_drawn ? `Har dragit: ${current.verse_ref}` : 'Väntar på dragning på sin enhet…' }}</p>
              </div>
            </div>
            <p v-else-if="allDrawn" class="mt-4 rounded-3xl bg-emerald-50 p-4 font-semibold text-emerald-900">Alla har dragit sitt årsord 🎉</p>

            <div class="mt-5 flex flex-wrap gap-2">
              <button v-if="session.status === 'lobby'" class="btn-primary" :disabled="busy || !participants.length" @click="startDrawing">
                Starta lottningen
              </button>
              <button v-if="session.status === 'drawing'" class="btn-primary text-lg" :disabled="busy" @click="nextPerson">
                Nästa person →
              </button>
              <button v-if="session.status === 'drawing'" class="btn-secondary" :disabled="busy" @click="finish">Avsluta</button>
              <button v-if="session.status !== 'lobby'" class="btn-secondary" :disabled="busy" @click="backToLobby">Tillbaka till väntrum</button>
            </div>
            <p v-if="actionError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ actionError }}</p>
          </div>

          <div class="card">
            <h2 class="font-serif text-2xl font-bold">Deltagare i turordning</h2>
            <p v-if="!participants.length" class="mt-3 text-stone-500">Ingen har anmält sig ännu. Dela QR-koden eller länken.</p>
            <ul class="mt-4 divide-y divide-stone-100">
              <li v-for="(p, i) in participants" :key="p.id" class="flex items-center gap-3 py-3"
                  :class="{ 'rounded-2xl bg-amber-50 px-2 ring-1 ring-amber-200': current?.id === p.id }">
                <span class="w-7 text-center font-bold text-stone-400">{{ i + 1 }}</span>
                <Avatar :participant="p" />
                <div class="min-w-0 flex-1">
                  <p class="truncate font-semibold">{{ p.name }}</p>
                  <p class="truncate text-sm text-stone-500">{{ p.has_drawn ? p.verse_ref : 'Har inte dragit ännu' }}</p>
                </div>
                <span v-if="current?.id === p.id" class="rounded-full bg-amber-600 px-2 py-1 text-xs font-bold text-white">PÅ TUR</span>
                <div class="flex shrink-0 gap-1">
                  <button class="btn-secondary !px-2.5 !py-1.5" :disabled="busy || i === 0" title="Flytta upp" @click="move(i, -1)">↑</button>
                  <button class="btn-secondary !px-2.5 !py-1.5" :disabled="busy || i === participants.length - 1" title="Flytta ner" @click="move(i, 1)">↓</button>
                  <button class="btn-secondary !px-2.5 !py-1.5 !text-red-700" :disabled="busy" title="Ta bort" @click="remove(p)">✕</button>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>
