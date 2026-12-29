<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import QRCode from 'qrcode'
import Avatar from '../components/Avatar.vue'
import { useSession } from '../composables/useSession'
import { joinUrl } from '../lib/api'
import { lang, languages, setLang, t } from '../lib/i18n'
import { localizeVerse, verseVersions } from '../data/verses'

const props = defineProps({ code: { type: String, required: true } })
const code = props.code.toUpperCase()
const { session, participants, current, drawnCount, loading, error, start } = useSession(code)
const qr = ref('')

let rotateTimer = null
function applyRotation() {
  clearInterval(rotateTimer)
  const seconds = session.value?.display_lang_seconds ?? 10
  if (!seconds) return // 0 = off, admin controls it
  rotateTimer = setInterval(() => {
    const idx = languages.findIndex((l) => l.id === lang.value)
    setLang(languages[(idx + 1) % languages.length].id)
  }, seconds * 1000)
}
watch(() => session.value?.display_lang_seconds, applyRotation)
onUnmounted(() => clearInterval(rotateTimer))

onMounted(async () => {
  await start()
  applyRotation()
  qr.value = await QRCode.toDataURL(joinUrl(code), { width: 420, margin: 2 })
})
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 pb-16 text-center">
    <p v-if="loading" class="py-20 text-stone-500">{{ t('loadingSession') }}</p>
    <p v-else-if="error || !session" class="py-20 font-semibold">{{ t('sessionNotFound') }} ({{ code }})</p>

    <template v-else>
      <p class="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">{{ t('appTitle') }} • {{ code }}</p>

      <section v-if="session.status === 'lobby'" class="mt-6">
        <h1 class="font-serif text-5xl font-bold sm:text-6xl">{{ t('welcomeAll') }}</h1>
        <p class="mt-3 text-xl text-stone-600">{{ t('scanQr', { code }) }}</p>
        <img v-if="qr" :src="qr" alt="QR-kod för registrering" class="mx-auto mt-6 h-72 w-72 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-stone-200" />
        <p class="mt-4 break-all text-stone-500">{{ joinUrl(code) }}</p>
      </section>

      <section v-else-if="session.status === 'drawing' && current" class="mt-8">
        <p class="text-xl font-bold uppercase tracking-[0.3em] text-amber-700">{{ t('nowTurn') }}</p>
        <Avatar :participant="current" size-class="mx-auto mt-5 h-48 w-48 text-6xl" />
        <h1 class="mt-4 font-serif text-6xl font-bold sm:text-7xl">{{ current.name }}</h1>
        <div v-if="current.has_drawn" class="animate-reveal mx-auto mt-6 max-w-3xl">
          <p class="font-serif text-3xl italic leading-snug sm:text-4xl">”{{ localizeVerse(current, lang).text }}”</p>
          <p class="mt-3 text-lg font-bold uppercase tracking-widest text-amber-700">{{ localizeVerse(current, lang).ref }} ({{ verseVersions[lang] }})</p>
        </div>
        <p v-else class="mt-5 animate-pulse text-2xl text-stone-600">{{ t('pressDraw') }}</p>
      </section>

      <section v-else class="mt-10">
        <h1 class="font-serif text-6xl font-bold">{{ t('thanksTonight') }}</h1>
        <p class="mt-3 text-xl text-stone-600">{{ t('drawnOf', { d: drawnCount, n: participants.length }) }}</p>
      </section>

      <ul v-if="participants.length" class="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
        <li v-for="p in participants" :key="p.id" class="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-sm ring-1 ring-stone-200"
            :class="{ 'ring-2 ring-amber-500': current?.id === p.id, 'opacity-60': p.has_drawn && current?.id !== p.id }">
          <Avatar :participant="p" size-class="h-9 w-9 text-xs" />
          <span class="font-medium">{{ p.name }}</span>
          <span v-if="p.has_drawn" class="text-emerald-600">✓</span>
        </li>
      </ul>
    </template>
  </main>
</template>
