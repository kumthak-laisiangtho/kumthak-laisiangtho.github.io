<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Avatar from '../components/Avatar.vue'
import CardDesigner from '../components/CardDesigner.vue'
import { useSession } from '../composables/useSession'
import { addParticipant, drawVerse } from '../lib/api'
import { compressImage } from '../lib/image'
import { verses } from '../data/verses'

const props = defineProps({ code: { type: String, default: '' } })
const router = useRouter()
const codeInput = ref((props.code || '').toUpperCase())
const code = computed(() => (props.code || '').toUpperCase())

const { session, participants, current, loading, error, refresh, start } = useSession(code.value)

const myId = ref(localStorage.getItem(`arsord-me-${code.value}`) || '')
const me = computed(() => participants.value.find((p) => p.id === myId.value) ?? null)
const isMyTurn = computed(
  () => session.value?.status === 'drawing' && current.value?.id === myId.value && !me.value?.has_drawn,
)
const showDesigner = computed(() => Boolean(me.value?.has_drawn && revealed.value))

const name = ref('')
const avatar = ref('')
const joining = ref(false)
const formError = ref('')

const drawing = ref(false)
const revealed = ref(false)
const flicker = ref(null)
const drawError = ref('')

onMounted(async () => {
  if (!code.value) return
  await start()
  if (me.value?.has_drawn) revealed.value = true
})
watch(me, (p) => {
  if (p?.has_drawn && !drawing.value) revealed.value = true
})

function goToCode() {
  const c = codeInput.value.trim().toUpperCase()
  if (c) router.push({ name: 'join', params: { code: c } })
}

async function onPhoto(event) {
  const file = event.target.files?.[0]
  if (!file) return
  formError.value = ''
  try {
    avatar.value = await compressImage(file)
  } catch (e) {
    formError.value = e.message
  }
}

async function join() {
  if (!name.value.trim() || !session.value) return
  joining.value = true
  formError.value = ''
  try {
    const p = await addParticipant(session.value.id, { name: name.value, avatarUrl: avatar.value })
    myId.value = p.id
    localStorage.setItem(`arsord-me-${code.value}`, p.id)
    await refresh()
  } catch (e) {
    formError.value = e.message
  } finally {
    joining.value = false
  }
}

async function draw() {
  if (!isMyTurn.value || drawing.value) return
  drawing.value = true
  drawError.value = ''
  // Suspense flicker while the real (unique) verse is saved in the background.
  const flickerTimer = setInterval(() => {
    flicker.value = verses[Math.floor(Math.random() * verses.length)]
  }, 110)
  try {
    const [result] = await Promise.all([
      drawVerse(session.value.id, myId.value),
      new Promise((r) => setTimeout(r, 1700)),
    ])
    clearInterval(flickerTimer)
    await refresh()
    revealed.value = true
    return result
  } catch (e) {
    clearInterval(flickerTimer)
    drawError.value = e.message
  } finally {
    drawing.value = false
    flicker.value = null
  }
}
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 pb-16">
    <!-- No code in URL yet -->
    <form v-if="!code" class="card mx-auto max-w-md text-center" @submit.prevent="goToCode">
      <h1 class="font-serif text-3xl font-bold">Gå med i session</h1>
      <p class="mt-2 text-stone-600">Skriv sessionskoden du fått av admin.</p>
      <input v-model="codeInput" class="input mt-5 text-center text-2xl font-bold uppercase tracking-[0.3em]" maxlength="6" placeholder="ABC123" />
      <button class="btn-primary mt-4 w-full" :disabled="!codeInput.trim()">Fortsätt</button>
    </form>

    <p v-else-if="loading" class="py-16 text-center text-stone-500">Laddar session {{ code }}…</p>

    <div v-else-if="error || !session" class="card mx-auto max-w-lg text-center">
      <p class="font-bold">Sessionen hittades inte</p>
      <p class="mt-1 text-stone-600">{{ error || `Kontrollera koden ${code} och försök igen.` }}</p>
      <RouterLink to="/" class="btn-primary mt-4">Till startsidan</RouterLink>
    </div>

    <!-- Registration -->
    <form v-else-if="!me" class="card mx-auto max-w-md" @submit.prevent="join">
      <h1 class="text-center font-serif text-3xl font-bold">Välkommen!</h1>
      <p class="mt-1 text-center text-stone-600">Session <strong class="tracking-widest">{{ code }}</strong> • {{ participants.length }} anmälda</p>

      <div class="mt-6 flex flex-col items-center">
        <img v-if="avatar" :src="avatar" alt="Din porträttbild" class="h-32 w-32 rounded-full object-cover shadow ring-4 ring-amber-200" />
        <div v-else class="flex h-32 w-32 items-center justify-center rounded-full bg-stone-200 text-4xl">📷</div>
        <label class="btn-secondary mt-4 cursor-pointer">
          {{ avatar ? 'Byt bild' : 'Ladda upp / ta bild' }}
          <input type="file" accept="image/*" capture="user" class="hidden" @change="onPhoto" />
        </label>
        <p class="mt-1 text-xs text-stone-500">Bilden komprimeras i webbläsaren. Den är valfri.</p>
      </div>

      <label class="mt-5 block">
        <span class="label">Ditt namn</span>
        <input v-model="name" class="input" maxlength="80" placeholder="För- och efternamn" autocomplete="name" />
      </label>
      <p v-if="formError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ formError }}</p>
      <button class="btn-primary mt-5 w-full !py-4 text-lg" :disabled="joining || !name.trim()">
        {{ joining ? 'Registrerar…' : 'Registrera mig' }}
      </button>
    </form>

    <!-- After drawing: designer -->
    <section v-else-if="showDesigner">
      <div class="animate-reveal mx-auto mb-6 max-w-2xl text-center">
        <p class="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">Ditt årsord 2027, {{ me.name }}</p>
        <p class="mt-2 font-serif text-2xl leading-snug sm:text-3xl">”{{ me.verse_text }}”</p>
        <p class="mt-2 font-semibold text-stone-500">{{ me.verse_ref }}</p>
        <p class="mt-3 text-stone-600">Gör kortet till ditt eget nedan och spara det som JPG.</p>
      </div>
      <CardDesigner :participant="me" />
    </section>

    <!-- Waiting / turn -->
    <section v-else class="mx-auto max-w-2xl text-center">
      <div class="card">
        <Avatar :participant="me" size-class="mx-auto h-28 w-28 text-4xl" />
        <h1 class="mt-3 font-serif text-3xl font-bold">{{ me.name }}</h1>

        <template v-if="drawing">
          <p class="animate-floaty mt-6 text-6xl">✨</p>
          <p class="mt-3 min-h-16 font-serif text-xl italic text-stone-600">”{{ flicker?.text }}”</p>
          <p class="font-semibold text-amber-700">Ditt årsord dras…</p>
        </template>

        <template v-else-if="isMyTurn">
          <p class="mt-4 text-lg font-semibold text-amber-800">Det är din tur! 🎉</p>
          <button class="btn-primary mt-4 w-full !py-5 !text-2xl" @click="draw">Slumpa mitt årsord</button>
        </template>

        <template v-else-if="session.status === 'lobby'">
          <p class="mt-4 text-lg text-stone-600">Väntar på att admin ska starta lottningen…</p>
        </template>

        <template v-else-if="session.status === 'drawing'">
          <p class="mt-4 text-lg text-stone-600">
            Nu är det <strong>{{ current?.name }}</strong> som står på tur.
          </p>
          <p class="text-stone-500">Din tur kommer snart — håll den här sidan öppen.</p>
        </template>

        <template v-else>
          <p class="mt-4 text-lg text-stone-600">Lottningen är avslutad. Tack för att du var med!</p>
        </template>

        <p v-if="drawError" class="mt-4 rounded-2xl bg-red-50 p-3 text-red-800">{{ drawError }}</p>
      </div>

      <div class="card mt-6 text-left">
        <h2 class="font-serif text-xl font-bold">Anmälda ({{ participants.length }})</h2>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
          <li v-for="p in participants" :key="p.id" class="flex items-center gap-3 rounded-2xl bg-stone-50 p-2"
              :class="{ 'ring-2 ring-amber-400': current?.id === p.id }">
            <Avatar :participant="p" size-class="h-10 w-10 text-sm" />
            <span class="min-w-0 flex-1 truncate font-medium">{{ p.name }}{{ p.id === me.id ? ' (du)' : '' }}</span>
            <span v-if="p.has_drawn" class="text-emerald-600" title="Har dragit">✓</span>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
