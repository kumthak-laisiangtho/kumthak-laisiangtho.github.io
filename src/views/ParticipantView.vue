<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import Avatar from '../components/Avatar.vue'
import CardDesigner from '../components/CardDesigner.vue'
import { useSession } from '../composables/useSession'
import { addParticipant, drawVerse, updateParticipantPhoto } from '../lib/api'
import { compressImage } from '../lib/image'
import { localizeVerse, verseVersions, verses } from '../data/verses'
import { lang, t } from '../lib/i18n'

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
const myVerse = computed(() => localizeVerse(me.value, lang.value))

const name = ref('')
const avatar = ref('')
const joining = ref(false)
const formError = ref('')
const photoLoading = ref(false)
const rawPhoto = ref('') // uncropped photo while choosing which part to show
const cropping = ref(false)
const cropZoom = ref(1)
const cropX = ref(0) // offset as fraction of the frame, -0.5..0.5
const cropY = ref(0)
let dragStart = null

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
  event.target.value = '' // allow picking the same file again
  if (!file) return
  formError.value = ''
  photoLoading.value = true
  try {
    rawPhoto.value = await compressImage(file, { maxSize: 1080 })
    cropZoom.value = 1
    cropX.value = 0
    cropY.value = 0
    cropping.value = true
  } catch (e) {
    formError.value = e.message === 'photo-heic' ? t('photoHeic') : t('photoError')
  } finally {
    photoLoading.value = false
  }
}

function onCropDrag(event) {
  if (!dragStart) return
  const size = event.currentTarget.clientWidth || 192
  cropX.value = Math.max(-0.5, Math.min(0.5, dragStart.x + (event.clientX - dragStart.clientX) / size))
  cropY.value = Math.max(-0.5, Math.min(0.5, dragStart.y + (event.clientY - dragStart.clientY) / size))
}
function startCropDrag(event) {
  dragStart = { clientX: event.clientX, clientY: event.clientY, x: cropX.value, y: cropY.value }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}
async function applyCrop() {
  const img = await new Promise((resolve, reject) => {
    const el = new Image()
    el.onload = () => resolve(el)
    el.onerror = reject
    el.src = rawPhoto.value
  })
  const S = 720
  const scale = Math.max(S / img.naturalWidth, S / img.naturalHeight) * cropZoom.value
  const dw = img.naturalWidth * scale
  const dh = img.naturalHeight * scale
  const clamp = (v, d) => Math.max(S - d, Math.min(0, v))
  const dx = clamp((S - dw) / 2 + cropX.value * S, dw)
  const dy = clamp((S - dh) / 2 + cropY.value * S, dh)
  const canvas = document.createElement('canvas')
  canvas.width = S
  canvas.height = S
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, S, S)
  ctx.drawImage(img, dx, dy, dw, dh)
  let q = 0.85
  let dataUrl = canvas.toDataURL('image/jpeg', q)
  while (dataUrl.length > 350_000 && q > 0.45) {
    q -= 0.1
    dataUrl = canvas.toDataURL('image/jpeg', q)
  }
  avatar.value = dataUrl
  cropping.value = false
  // Already registered without a photo: save it straight to their participant row.
  if (me.value) {
    try {
      await updateParticipantPhoto(me.value.id, dataUrl)
      await refresh()
    } catch (e) {
      formError.value = e.message
    }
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
      <h1 class="font-serif text-3xl font-bold">{{ t('joinSession') }}</h1>
      <p class="mt-2 text-stone-600">{{ t('enterCode') }}</p>
      <input v-model="codeInput" class="input mt-5 text-center text-2xl font-bold uppercase tracking-[0.3em]" maxlength="6" placeholder="ABC123" />
      <button class="btn-primary mt-4 w-full" :disabled="!codeInput.trim()">{{ t('continue') }}</button>
    </form>

    <p v-else-if="loading" class="py-16 text-center text-stone-500">{{ t('loadingCode', { code }) }}</p>

    <div v-else-if="error || !session" class="card mx-auto max-w-lg text-center">
      <p class="font-bold">{{ t('sessionNotFound') }}</p>
      <p class="mt-1 text-stone-600">{{ error || t('checkCode', { code }) }}</p>
      <RouterLink to="/" class="btn-primary mt-4">{{ t('toHome') }}</RouterLink>
    </div>

    <!-- Finished session: code no longer usable -->
    <div v-else-if="!me && session.status === 'finished'" class="card mx-auto max-w-lg text-center">
      <p class="text-5xl">🎉</p>
      <p class="mt-3 font-serif text-2xl font-bold">{{ t('sessionClosed') }}</p>
      <p class="mt-2 text-stone-600">{{ t('sessionClosedText') }}</p>
      <RouterLink to="/" class="btn-primary mt-5">{{ t('toHome') }}</RouterLink>
    </div>

    <!-- Registration -->
    <form v-else-if="!me" class="card mx-auto max-w-md" @submit.prevent="join">
      <h1 class="text-center font-serif text-3xl font-bold">{{ t('welcome') }}</h1>
      <p class="mt-1 text-center text-stone-600">{{ t('sessionInfo', { code, n: participants.length }) }}</p>

      <div class="mt-6 flex flex-col items-center">
        <template v-if="cropping">
          <div class="relative h-48 w-48 touch-none select-none overflow-hidden rounded-full shadow ring-4 ring-amber-300"
               @pointerdown="startCropDrag" @pointermove="onCropDrag" @pointerup="dragStart = null" @pointercancel="dragStart = null">
            <img :src="rawPhoto" alt="" draggable="false" class="pointer-events-none h-full w-full object-cover"
                 :style="{ transform: `translate(${cropX * 100}%, ${cropY * 100}%) scale(${cropZoom})` }" />
          </div>
          <p class="mt-2 text-center text-sm text-stone-600">{{ t('cropHint') }}</p>
          <label class="mt-2 flex w-56 items-center gap-2 text-sm font-semibold text-stone-600">
            {{ t('cropZoom') }}
            <input v-model.number="cropZoom" type="range" min="1" max="3" step="0.05" class="flex-1 accent-amber-700" />
          </label>
          <button type="button" class="btn-primary mt-3" @click="applyCrop">{{ t('usePhoto') }}</button>
        </template>
        <img v-else-if="avatar" :src="avatar" alt="" class="h-32 w-32 rounded-full object-cover shadow ring-4 ring-amber-200" />
        <div v-else class="flex h-32 w-32 items-center justify-center rounded-full bg-stone-200 text-4xl">{{ photoLoading ? '⏳' : '📷' }}</div>
        <div class="mt-4 flex flex-wrap justify-center gap-2">
          <label class="btn-secondary cursor-pointer">
            {{ avatar ? t('changePhoto') : t('uploadPortrait') }}
            <input type="file" accept="image/*,.heic,.heif" class="hidden" @change="onPhoto" />
          </label>
          <label class="btn-secondary cursor-pointer">
            {{ t('takeSelfie') }}
            <input type="file" accept="image/*,.heic,.heif" capture="user" class="hidden" @change="onPhoto" />
          </label>
        </div>
        <p v-if="photoLoading" class="mt-2 text-sm font-semibold text-amber-700">{{ t('photoLoading') }}</p>
        <p v-else-if="avatar" class="mt-2 text-sm font-semibold text-emerald-700">{{ t('photoReady') }}
          <button v-if="rawPhoto" type="button" class="ml-2 font-normal text-stone-500 underline" @click="cropping = true">{{ t('adjustPhoto') }}</button>
          <button type="button" class="ml-2 font-normal text-stone-500 underline" @click="avatar = ''; rawPhoto = ''">{{ t('removePhoto') }}</button>
        </p>
        <p class="mt-1 text-xs text-stone-500">{{ t('photoHint') }}</p>
      </div>

      <label class="mt-5 block">
        <span class="label">{{ t('yourName') }}</span>
        <input v-model="name" class="input" maxlength="80" :placeholder="t('namePlaceholder')" autocomplete="name" />
      </label>
      <p v-if="formError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ formError }}</p>
      <button class="btn-primary mt-5 w-full !py-4 text-lg" :disabled="joining || photoLoading || cropping || !name.trim()">
        {{ joining ? t('registering') : t('registerMe') }}
      </button>
    </form>

    <!-- After drawing: designer -->
    <section v-else-if="showDesigner">
      <div class="animate-reveal mx-auto mb-6 max-w-2xl text-center">
        <p class="text-sm font-bold uppercase tracking-[0.3em] text-amber-700">{{ t('yourVerse', { name: me.name }) }}</p>
        <p class="mt-2 font-serif text-2xl leading-snug sm:text-3xl">”{{ myVerse.text }}”</p>
        <p class="mt-2 font-semibold text-stone-500">{{ myVerse.ref }} ({{ verseVersions[lang] }})</p>
        <p class="mt-3 text-stone-600">{{ t('designHint') }}</p>
      </div>

      <div v-if="me && !me.avatar_url" class="card mx-auto mb-6 max-w-md text-center">
        <p class="font-serif text-xl font-bold">{{ t('addPhotoLater') }}</p>
        <p class="mt-1 text-sm text-stone-600">{{ t('addPhotoLaterHint') }}</p>
        <template v-if="cropping">
          <div class="relative mx-auto mt-4 h-48 w-48 touch-none select-none overflow-hidden rounded-full shadow ring-4 ring-amber-300"
               @pointerdown="startCropDrag" @pointermove="onCropDrag" @pointerup="dragStart = null" @pointercancel="dragStart = null">
            <img :src="rawPhoto" alt="" draggable="false" class="pointer-events-none h-full w-full object-cover"
                 :style="{ transform: `translate(${cropX * 100}%, ${cropY * 100}%) scale(${cropZoom})` }" />
          </div>
          <p class="mt-2 text-sm text-stone-600">{{ t('cropHint') }}</p>
          <label class="mx-auto mt-2 flex w-56 items-center gap-2 text-sm font-semibold text-stone-600">
            {{ t('cropZoom') }}
            <input v-model.number="cropZoom" type="range" min="1" max="3" step="0.05" class="flex-1 accent-amber-700" />
          </label>
          <button type="button" class="btn-primary mt-3" @click="applyCrop">{{ t('usePhoto') }}</button>
        </template>
        <div v-else class="mt-4 flex flex-wrap justify-center gap-2">
          <label class="btn-secondary cursor-pointer">
            {{ t('uploadPortrait') }}
            <input type="file" accept="image/*,.heic,.heif" class="hidden" @change="onPhoto" />
          </label>
          <label class="btn-secondary cursor-pointer">
            {{ t('takeSelfie') }}
            <input type="file" accept="image/*,.heic,.heif" capture="user" class="hidden" @change="onPhoto" />
          </label>
        </div>
        <p v-if="photoLoading" class="mt-2 text-sm font-semibold text-amber-700">{{ t('photoLoading') }}</p>
        <p v-if="formError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ formError }}</p>
      </div>
      <CardDesigner :participant="me" />
    </section>

    <!-- Waiting / turn -->
    <section v-else class="mx-auto max-w-2xl text-center">

      <div v-if="me && !me.avatar_url" class="card mx-auto mb-6 max-w-md text-center">
        <p class="font-serif text-xl font-bold">{{ t('addPhotoLater') }}</p>
        <p class="mt-1 text-sm text-stone-600">{{ t('addPhotoLaterHint') }}</p>
        <template v-if="cropping">
          <div class="relative mx-auto mt-4 h-48 w-48 touch-none select-none overflow-hidden rounded-full shadow ring-4 ring-amber-300"
               @pointerdown="startCropDrag" @pointermove="onCropDrag" @pointerup="dragStart = null" @pointercancel="dragStart = null">
            <img :src="rawPhoto" alt="" draggable="false" class="pointer-events-none h-full w-full object-cover"
                 :style="{ transform: `translate(${cropX * 100}%, ${cropY * 100}%) scale(${cropZoom})` }" />
          </div>
          <p class="mt-2 text-sm text-stone-600">{{ t('cropHint') }}</p>
          <label class="mx-auto mt-2 flex w-56 items-center gap-2 text-sm font-semibold text-stone-600">
            {{ t('cropZoom') }}
            <input v-model.number="cropZoom" type="range" min="1" max="3" step="0.05" class="flex-1 accent-amber-700" />
          </label>
          <button type="button" class="btn-primary mt-3" @click="applyCrop">{{ t('usePhoto') }}</button>
        </template>
        <div v-else class="mt-4 flex flex-wrap justify-center gap-2">
          <label class="btn-secondary cursor-pointer">
            {{ t('uploadPortrait') }}
            <input type="file" accept="image/*,.heic,.heif" class="hidden" @change="onPhoto" />
          </label>
          <label class="btn-secondary cursor-pointer">
            {{ t('takeSelfie') }}
            <input type="file" accept="image/*,.heic,.heif" capture="user" class="hidden" @change="onPhoto" />
          </label>
        </div>
        <p v-if="photoLoading" class="mt-2 text-sm font-semibold text-amber-700">{{ t('photoLoading') }}</p>
        <p v-if="formError" class="mt-3 rounded-2xl bg-red-50 p-3 text-red-800">{{ formError }}</p>
      </div>
      <div class="card">
        <Avatar :participant="me" size-class="mx-auto h-28 w-28 text-4xl" />
        <h1 class="mt-3 font-serif text-3xl font-bold">{{ me.name }}</h1>

        <template v-if="drawing">
          <p class="animate-floaty mt-6 text-6xl">✨</p>
          <p class="mt-3 min-h-16 font-serif text-xl italic text-stone-600">”{{ flicker?.text[lang] }}”</p>
          <p class="font-semibold text-amber-700">{{ t('drawingNow') }}</p>
        </template>

        <template v-else-if="isMyTurn">
          <p class="mt-4 text-lg font-semibold text-amber-800">{{ t('yourTurn') }}</p>
          <button class="btn-primary mt-4 w-full !py-5 !text-2xl" @click="draw">{{ t('drawMine') }}</button>
        </template>

        <template v-else-if="session.status === 'lobby'">
          <p class="mt-4 text-lg text-stone-600">{{ t('waitingAdmin') }}</p>
        </template>

        <template v-else-if="session.status === 'drawing'">
          <p class="mt-4 text-lg text-stone-600">
            {{ t('nowTurnName', { name: current?.name }) }}
          </p>
          <p class="text-stone-500">{{ t('yourTurnSoon') }}</p>
        </template>

        <template v-else>
          <p class="mt-4 text-lg text-stone-600">{{ t('finishedThanks') }}</p>
        </template>

        <p v-if="drawError" class="mt-4 rounded-2xl bg-red-50 p-3 text-red-800">{{ drawError }}</p>
      </div>

      <div class="card mt-6 text-left">
        <h2 class="font-serif text-xl font-bold">{{ t('registered', { n: participants.length }) }}</h2>
        <ul class="mt-3 grid gap-2 sm:grid-cols-2">
          <li v-for="p in participants" :key="p.id" class="flex items-center gap-3 rounded-2xl bg-stone-50 p-2"
              :class="{ 'ring-2 ring-amber-400': current?.id === p.id }">
            <Avatar :participant="p" size-class="h-10 w-10 text-sm" />
            <span class="min-w-0 flex-1 truncate font-medium">{{ p.name }}{{ p.id === me.id ? ` (${t('you')})` : '' }}</span>
            <span v-if="p.has_drawn" class="text-emerald-600" title="Har dragit">✓</span>
          </li>
        </ul>
      </div>
    </section>
  </main>
</template>
