<script setup>
import { computed, onMounted, ref } from 'vue'
import QRCode from 'qrcode'
import Avatar from '../components/Avatar.vue'
import { useSession } from '../composables/useSession'
import { addParticipant, displayUrl, drawVerse, joinUrl, removeParticipant, saveOrder, updateSession } from '../lib/api'
import { compressImage } from '../lib/image'
import CardDesigner from '../components/CardDesigner.vue'
import { lang, t } from '../lib/i18n'
import { localizeVerse } from '../data/verses'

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

const setDisplayLang = (seconds) =>
  run(() => updateSession(session.value.id, { display_lang_seconds: seconds }))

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

// People without a phone/computer: admin registers them, draws for them,
// and can design/save their card here.
const manualName = ref('')
const manualPhoto = ref('')
const cardFor = ref(null)
async function onManualPhoto(e) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  try { manualPhoto.value = await compressImage(file, { maxSize: 720 }) }
  catch { actionError.value = t('photoError') }
}
const addManual = () => run(async () => {
  if (!manualName.value.trim()) return
  await addParticipant(session.value.id, { name: manualName.value, avatarUrl: manualPhoto.value })
  manualName.value = ''
  manualPhoto.value = ''
})
const drawForCurrent = () => run(() => drawVerse(session.value.id, current.value.id))

function remove(p) {
  if (!confirm(t('confirmRemove', { name: p.name }))) return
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
    <p v-if="loading" class="py-16 text-center text-stone-500">{{ t('loadingSession') }}</p>
    <div v-else-if="error || !session" class="card mx-auto max-w-lg text-center">
      <p class="font-bold">{{ t('sessionNotFound') }}</p>
      <p class="mt-1 text-stone-600">{{ error || t('noSessionWithCode', { code }) }}</p>
      <RouterLink to="/" class="btn-primary mt-4">{{ t('toHome') }}</RouterLink>
    </div>

    <template v-else>
      <section class="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div class="card text-center">
          <p class="text-sm font-bold uppercase tracking-widest text-stone-500">{{ t('sessionCode') }}</p>
          <p class="mt-1 text-5xl font-extrabold tracking-[0.15em]">{{ code }}</p>
          <img v-if="qr && session.status !== 'finished'" :src="qr" alt="QR-kod till deltagarlänken" class="mx-auto mt-4 h-52 w-52 rounded-2xl ring-1 ring-stone-200" />
          <p v-if="session.status !== 'finished'" class="mt-2 break-all text-xs text-stone-500">{{ joinUrl(code) }}</p>
          <div class="mt-4 grid gap-2">
            <button v-if="session.status !== 'finished'" class="btn-secondary" @click="copy(joinUrl(code), 'join')">{{ copied === 'join' ? t('copied') : t('copyJoinLink') }}</button>
            <button class="btn-secondary" @click="copy(displayUrl(code), 'display')">{{ copied === 'display' ? t('copied') : t('copyDisplayLink') }}</button>
            <a class="btn-secondary" :href="displayUrl(code)" target="_blank" rel="noopener">{{ t('openDisplay') }}</a>
          </div>
          <p class="mt-4 text-sm text-stone-500">{{ t('registeredDrawn', { n: participants.length, d: drawnCount }) }}</p>
        </div>

        <div class="space-y-6">
          <div class="card">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h1 class="font-serif text-3xl font-bold">{{ t('admin') }}</h1>
              <span class="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
                {{ session.status === 'lobby' ? t('statusLobby') : session.status === 'drawing' ? t('statusDrawing') : t('statusFinished') }}
              </span>
            </div>

            <div v-if="session.status === 'drawing' && current" class="mt-4 flex items-center gap-4 rounded-3xl bg-stone-900 p-4 text-white">
              <Avatar :participant="current" size-class="h-16 w-16 text-xl" />
              <div>
                <p class="text-sm uppercase tracking-widest text-amber-300">{{ t('nowTurn') }}</p>
                <p class="text-2xl font-bold">{{ current.name }}</p>
                <p class="text-sm text-stone-300">{{ current.has_drawn ? t('hasDrawnRef', { ref: localizeVerse(current, lang).ref }) : t('waitingDraw') }}</p>
              </div>
            </div>
            <p v-else-if="allDrawn" class="mt-4 rounded-3xl bg-emerald-50 p-4 font-semibold text-emerald-900">{{ t('allDrawn') }}</p>

            <div class="mt-5 flex flex-wrap gap-2">
              <button v-if="session.status === 'lobby'" class="btn-primary" :disabled="busy || !participants.length" @click="startDrawing">
                {{ t('startDrawing') }}
              </button>
              <button v-if="allDrawn && session.status !== 'finished'" class="btn-primary text-lg" :disabled="busy" @click="finish">
                {{ t('finishSession') }} 🎉
              </button>
              <button v-else-if="session.status === 'drawing'" class="btn-primary text-lg" :disabled="busy" @click="nextPerson">
                {{ t('nextPerson') }}
              </button>
              <button v-if="session.status === 'drawing' && current && !current.has_drawn" class="btn-secondary" :disabled="busy" @click="drawForCurrent">
                🎲 {{ t('drawFor', { name: current.name }) }}
              </button>
              <button v-if="session.status === 'drawing' && !allDrawn" class="btn-secondary" :disabled="busy" @click="finish">{{ t('finish') }}</button>
              <button v-if="session.status === 'drawing'" class="btn-secondary" :disabled="busy" @click="backToLobby">{{ t('backToLobby') }}</button>
            </div>
            <div class="mt-5 rounded-2xl bg-stone-50 p-4">
              <p class="label">🖥️ {{ t('displayLang') }}</p>
              <div class="flex flex-wrap gap-2">
                <button v-for="s in [0, 5, 10, 15, 30, 60]" :key="s" class="btn-secondary !px-3 !py-2 text-sm"
                        :class="{ '!bg-stone-900 !text-white': (session.display_lang_seconds ?? 10) === s }"
                        :disabled="busy" @click="setDisplayLang(s)">
                  {{ s === 0 ? t('displayLangOff') : t('displayLangSeconds', { s }) }}
                </button>
              </div>
            </div>
            <p v-if="session.status === 'finished'" class="mt-4 rounded-2xl bg-stone-100 p-3 font-semibold text-stone-700">🔒 {{ t('sessionClosedAdmin') }}</p>
            <p v-if="actionError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ actionError }}</p>
          </div>

          <div class="card">
            <h2 class="font-serif text-2xl font-bold">{{ t('participantsOrder') }}</h2>
            <p v-if="!participants.length" class="mt-3 text-stone-500">{{ t('noneYet') }}</p>
            <ul class="mt-4 divide-y divide-stone-100">
              <li v-for="(p, i) in participants" :key="p.id" class="flex items-center gap-3 py-3"
                  :class="{ 'rounded-2xl bg-amber-50 px-2 ring-1 ring-amber-200': current?.id === p.id }">
                <span class="w-7 text-center font-bold text-stone-400">{{ i + 1 }}</span>
                <Avatar :participant="p" />
                <div class="min-w-0 flex-1">
                  <p class="truncate font-semibold">{{ p.name }}</p>
                  <p class="truncate text-sm text-stone-500">{{ p.has_drawn ? localizeVerse(p, lang).ref : t('notDrawnYet') }}</p>
                </div>
                <span v-if="current?.id === p.id" class="rounded-full bg-amber-600 px-2 py-1 text-xs font-bold text-white">{{ t('onTurn') }}</span>
                <div class="flex shrink-0 gap-1">
                  <button v-if="p.has_drawn" class="btn-secondary !px-2.5 !py-1.5" :title="t('makeCard')" @click="cardFor = p">🎨</button>
                  <button class="btn-secondary !px-2.5 !py-1.5" :disabled="busy || i === 0" :title="t('moveUp')" @click="move(i, -1)">↑</button>
                  <button class="btn-secondary !px-2.5 !py-1.5" :disabled="busy || i === participants.length - 1" :title="t('moveDown')" @click="move(i, 1)">↓</button>
                  <button class="btn-secondary !px-2.5 !py-1.5 !text-red-700" :disabled="busy" :title="t('remove')" @click="remove(p)">✕</button>
                </div>
              </li>
            </ul>
          </div>

          <div v-if="session.status !== 'finished'" class="card">
            <h2 class="font-serif text-2xl font-bold">➕ {{ t('addManual') }}</h2>
            <p class="mt-1 text-sm text-stone-500">{{ t('addManualHint') }}</p>
            <div class="mt-4 flex flex-wrap items-center gap-3">
              <img v-if="manualPhoto" :src="manualPhoto" alt="" class="h-14 w-14 rounded-full object-cover ring-2 ring-amber-400" />
              <input v-model="manualName" class="input min-w-[180px] flex-1" :placeholder="t('namePlaceholder')" @keyup.enter="addManual" />
              <label class="btn-secondary cursor-pointer">
                🖼️ {{ t('photoOptional') }}
                <input type="file" accept="image/*,.heic,.heif" class="hidden" @change="onManualPhoto" />
              </label>
              <label class="btn-secondary cursor-pointer">
                {{ t('takeSelfie') }}
                <input type="file" accept="image/*" capture="user" class="hidden" @change="onManualPhoto" />
              </label>
              <button class="btn-primary" :disabled="busy || !manualName.trim()" @click="addManual">{{ t('addPerson') }}</button>
            </div>
          </div>

          <div v-if="cardFor" class="card">
            <div class="flex items-center justify-between gap-3">
              <h2 class="font-serif text-2xl font-bold">🎨 {{ t('cardFor', { name: cardFor.name }) }}</h2>
              <button class="btn-secondary !px-3 !py-1.5" @click="cardFor = null">✕</button>
            </div>
            <div class="mt-4"><CardDesigner :participant="cardFor" /></div>
          </div>
        </div>
      </section>
    </template>
  </main>
</template>
