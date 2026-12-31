<script setup>
import { computed, reactive, ref, watch } from 'vue'
import html2canvas from 'html2canvas'
import { initials } from '../lib/image'
import { lang, t } from '../lib/i18n'
import { localizeVerse, verseVersions } from '../data/verses'

const props = defineProps({ participant: { type: Object, required: true } })

const themes = [
  { id: 'sand', name: 'Varm sand', bg: 'linear-gradient(160deg,#fdf6e9 0%,#f3dfba 55%,#e7c48d 100%)', ink: '#4a3419', accent: '#b07d2b', ring: 'rgba(176,125,43,.45)' },
  { id: 'gold', name: 'Guld', bg: 'linear-gradient(155deg,#3a2a12 0%,#7a5a1e 55%,#c9a24b 100%)', ink: '#fff8e6', accent: '#f2d492', ring: 'rgba(242,212,146,.6)' },
  { id: 'midnight', name: 'Midnatt', bg: 'linear-gradient(165deg,#0b1026 0%,#1b2450 60%,#33407e 100%)', ink: '#eef1ff', accent: '#c7d2fe', ring: 'rgba(199,210,254,.55)' },
  { id: 'nature', name: 'Naturgrön', bg: 'linear-gradient(160deg,#eef6ec 0%,#cfe5c8 55%,#93bd8b 100%)', ink: '#213d24', accent: '#4d7c4f', ring: 'rgba(77,124,79,.45)' },
  { id: 'minimal', name: 'Ljus minimalism', bg: 'linear-gradient(180deg,#ffffff 0%,#f4f4f5 100%)', ink: '#27272a', accent: '#a1a1aa', ring: 'rgba(39,39,42,.18)' },
  { id: 'rose', name: 'Rosé', bg: 'linear-gradient(160deg,#fff1f2 0%,#fbcfe8 55%,#f9a8d4 100%)', ink: '#500724', accent: '#be185d', ring: 'rgba(190,24,93,.4)' },
  { id: 'ocean', name: 'Hav', bg: 'linear-gradient(165deg,#082f49 0%,#0369a1 60%,#38bdf8 100%)', ink: '#f0f9ff', accent: '#bae6fd', ring: 'rgba(186,230,253,.55)' },
  { id: 'plum', name: 'Plommon', bg: 'linear-gradient(160deg,#2e1065 0%,#6d28d9 55%,#c084fc 100%)', ink: '#faf5ff', accent: '#e9d5ff', ring: 'rgba(233,213,255,.55)' },
  { id: 'forest', name: 'Skog', bg: 'linear-gradient(165deg,#052e16 0%,#166534 60%,#4ade80 100%)', ink: '#f0fdf4', accent: '#bbf7d0', ring: 'rgba(187,247,208,.5)' },
  { id: 'sky', name: 'Himmel', bg: 'linear-gradient(180deg,#e0f2fe 0%,#bae6fd 55%,#fef9c3 100%)', ink: '#0c2d48', accent: '#0284c7', ring: 'rgba(2,132,199,.4)' },
  { id: 'sunrise', bg: "linear-gradient(180deg,rgba(60,30,0,.25),rgba(60,30,0,.55)), url('https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#fffbeb', accent: '#fde68a', ring: 'rgba(255,255,255,.55)' },
  { id: 'mountain', bg: "linear-gradient(180deg,rgba(10,25,40,.20),rgba(10,25,40,.55)), url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#ffffff', accent: '#bae6fd', ring: 'rgba(255,255,255,.55)' },
  { id: 'woods', bg: "linear-gradient(180deg,rgba(5,35,15,.25),rgba(5,35,15,.60)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#f0fdf4', accent: '#bbf7d0', ring: 'rgba(255,255,255,.55)' },
  { id: 'beach', bg: "linear-gradient(180deg,rgba(0,60,90,.15),rgba(0,60,90,.50)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#ffffff', accent: '#e0f2fe', ring: 'rgba(255,255,255,.55)' },
  { id: 'flowers', bg: "linear-gradient(180deg,rgba(80,10,40,.20),rgba(80,10,40,.50)), url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#fff1f2', accent: '#fbcfe8', ring: 'rgba(255,255,255,.55)' },
  { id: 'stars', bg: "linear-gradient(180deg,rgba(5,10,35,.25),rgba(5,10,35,.55)), url('https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#eef2ff', accent: '#c7d2fe', ring: 'rgba(255,255,255,.55)' },
  { id: 'rhododendron', bg: "linear-gradient(180deg,rgba(80,7,36,.25),rgba(80,7,36,.60)), url('https://images.pexels.com/photos/12442676/pexels-photo-12442676.jpeg?auto=compress&w=900') center/cover", ink: '#fff1f2', accent: '#fbcfe8', ring: 'rgba(255,255,255,.55)' },
  { id: 'weaving', bg: "linear-gradient(180deg,rgba(40,10,0,.30),rgba(40,10,0,.62)), url('https://images.pexels.com/photos/26729576/pexels-photo-26729576/free-photo-of-a-woman-weaving-fabric-using-a-loom.jpeg?auto=compress&w=900') center/cover", ink: '#fff7ed', accent: '#fdba74', ring: 'rgba(255,255,255,.55)' },
  { id: 'zomiWeave', bg: 'linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.55)), repeating-linear-gradient(90deg,#7f1d1d 0 46px,#111827 46px 58px,#f5f0e6 58px 66px,#b45309 66px 74px,#14532d 74px 92px,#111827 92px 104px)', ink: '#fff7ed', accent: '#fcd34d', ring: 'rgba(255,255,255,.5)' },
  { id: 'zomiHills', bg: 'linear-gradient(180deg,rgba(60,30,0,.45),rgba(0,0,0,.15) 45%,rgba(0,0,0,.35)), url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27800%27%20height%3D%271000%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27s%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23fde68a%27%2F%3E%3Cstop%20offset%3D%27.45%27%20stop-color%3D%27%23f59e0b%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%237c2d12%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%27800%27%20height%3D%271000%27%20fill%3D%27url%28%23s%29%27%2F%3E%3Ccircle%20cx%3D%27400%27%20cy%3D%27330%27%20r%3D%2795%27%20fill%3D%27%23fff7d6%27%20opacity%3D%27.9%27%2F%3E%3Cpath%20d%3D%27M0%20560%20L180%20420%20L360%20540%20L540%20400%20L800%20560%20L800%201000%20L0%201000Z%27%20fill%3D%27%23365314%27%20opacity%3D%27.75%27%2F%3E%3Cpath%20d%3D%27M0%20700%20L220%20560%20L430%20690%20L620%20550%20L800%20680%20L800%201000%20L0%201000Z%27%20fill%3D%27%231a2e05%27%20opacity%3D%27.88%27%2F%3E%3Cpath%20d%3D%27M0%20850%20L260%20720%20L520%20850%20L800%20730%20L800%201000%20L0%201000Z%27%20fill%3D%27%230c1a02%27%2F%3E%3C%2Fsvg%3E") center/cover', ink: '#fffbeb', accent: '#fde68a', ring: 'rgba(255,255,255,.55)' },
  { id: 'terraces', bg: 'linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.45)), repeating-linear-gradient(175deg,#365314 0 34px,#4d7c0f 34px 62px,#84cc16 62px 84px,#3f6212 84px 110px)', ink: '#f7fee7', accent: '#d9f99d', ring: 'rgba(255,255,255,.5)' },
  { id: 'bamboo', bg: 'linear-gradient(180deg,rgba(0,0,0,.2),rgba(0,0,0,.5)), repeating-linear-gradient(90deg,#14532d 0 26px,#166534 26px 34px,#052e16 34px 44px,#15803d 44px 70px)', ink: '#f0fdf4', accent: '#bbf7d0', ring: 'rgba(255,255,255,.5)' },
  { id: 'cherry', bg: "linear-gradient(180deg,rgba(255,241,242,.35),rgba(255,228,230,.55)), url('https://images.unsplash.com/photo-1522383225653-ed111181a951?w=900&q=80&auto=format&fit=crop') center/cover", ink: '#500724', accent: '#be185d', ring: 'rgba(255,255,255,.6)' },
]
const designs = ['classic', 'arch', 'frame', 'banner', 'side', 'polaroid', 'minimal']
const fonts = [
  { id: 'serif', name: 'Serif', family: '"Playfair Display", Georgia, serif' },
  { id: 'sans', name: 'Sans-serif', family: 'Inter, system-ui, sans-serif' },
  { id: 'hand', name: 'Handstil', family: '"Dancing Script", cursive' },
]
const colors = ['#ffffff', '#fff8e6', '#4a3419', '#27272a', '#b07d2b', '#7c2d12', '#1e3a5f', '#365314']

const opt = reactive({
  themeId: 'sand',
  design: 'classic',
  orientation: 'portrait',
  fontId: 'serif',
  textColor: '', // empty = theme ink
  shape: 'circle', // circle | rounded
  portraitSize: 150, // px in the 400px-wide preview
  portraitZoom: 1,
  portraitX: 50, // object-position %
  portraitY: 30,
  nameSize: 26,
  verseSize: 19,
  textOffsetY: 0,
})

const verse = computed(() => localizeVerse(props.participant, lang.value))
// Long verses must still fit the card: shrink text/portrait automatically.
watch(verse, (v) => {
  const len = v.text.length
  opt.verseSize = len > 240 ? 14.5 : len > 190 ? 15.5 : len > 140 ? 16.5 : len > 100 ? 17.5 : 18.5
  opt.portraitSize = len > 200 ? 100 : len > 140 ? 115 : 132
}, { immediate: true })
// Guaranteed fit: effective sizes are capped by verse length + orientation,
// so title, name, verse and reference always stay inside the frame.
const fit = computed(() => {
  const len = verse.value.text.length
  const land = opt.orientation === 'landscape'
  const verseCap = land
    ? (len > 260 ? 13 : len > 210 ? 14 : len > 160 ? 15 : len > 110 ? 16.5 : 18)
    : (len > 260 ? 13.5 : len > 210 ? 14.5 : len > 160 ? 15.5 : len > 110 ? 17 : 18.5)
  const base = land ? 560 : 400 // design width; sizes scale with actual card width (cqw)
  const scaled = (px) => `calc(${px} * 100cqw / ${base})`
  return {
    verseSize: scaled(Math.min(opt.verseSize, verseCap)),
    portraitSize: scaled(Math.min(opt.portraitSize, land ? (len > 200 ? 118 : 148) : 190)),
    portraitHeight: scaled(Math.min(opt.portraitSize, land ? (len > 200 ? 118 : 148) : 190) * (opt.design === 'banner' && !land ? 1.15 : opt.design === 'arch' ? 1.25 : 1)),
    nameSize: scaled(Math.min(opt.nameSize, land ? 24 : 30)),
  }
})
const theme = computed(() => themes.find((x) => x.id === opt.themeId))
const themeName = (id) => t('themes')[id] ?? id
const designName = (id) => t('designs')[id] ?? id
const fontName = (id) => t('fonts')[id] ?? id
const font = computed(() => fonts.find((f) => f.id === opt.fontId))
const ink = computed(() => opt.textColor || theme.value.ink)
const cardRef = ref(null)
const saving = ref(false)
const saveError = ref('')

async function saveJpg() {
  saving.value = true
  saveError.value = ''
  try {
    const canvas = await html2canvas(cardRef.value, {
      scale: 3, // 400x500 preview -> 1200x1500 JPG
      useCORS: true,
      backgroundColor: null,
      logging: false,
    })
    const filename = `new-year-bible-verse-2027-${props.participant.name.trim().toLowerCase().replace(/\s+/g, '-')}.jpg`
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.92))
    const file = new File([blob], filename, { type: 'image/jpeg' })
    // Phones: native share sheet (save to photos / share). Desktop: download.
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: t('cardTitle') })
    } else {
      const link = document.createElement('a')
      link.download = filename
      link.href = URL.createObjectURL(blob)
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 4000)
    }
  } catch (e) {
    if (e?.name !== 'AbortError') saveError.value = t('saveError')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,540px)_1fr]">
    <!-- Live preview (this exact node becomes the JPG) -->
    <div class="mx-auto w-full" :class="opt.orientation === 'landscape' ? 'max-w-[560px]' : 'max-w-[400px]'">
      <div ref="cardRef" class="card-frame relative w-full overflow-hidden rounded-[28px] shadow-2xl" :class="opt.orientation === 'landscape' ? 'aspect-[16/9]' : 'aspect-[4/5]'"
           :style="{ background: theme.bg, color: ink, fontFamily: font.family }">
        <!-- subtle ornament -->
        <div v-if="!['banner','minimal','polaroid'].includes(opt.design)" class="pointer-events-none absolute inset-3 rounded-[22px] border" :style="{ borderColor: theme.ring }" />
        <div v-if="opt.design === 'frame'" class="pointer-events-none absolute inset-5 rounded-[18px] border-2" :style="{ borderColor: theme.ring }" />
        <div v-if="!theme.bg.includes('url(')" class="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25" :style="{ background: theme.accent }" />
        <div v-if="!theme.bg.includes('url(')" class="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full opacity-20" :style="{ background: theme.accent }" />

        <div class="relative flex h-full items-center px-7 pb-6 pt-6"
             :class="opt.design === 'side' || opt.orientation === 'landscape' ? 'flex-row gap-5 text-left' : 'flex-col text-center'"
             :style="opt.design === 'polaroid' ? { background: 'rgba(255,255,255,.92)', margin: '14px', borderRadius: '10px', color: '#27272a', transform: `translateY(${opt.textOffsetY}px)` } : { transform: `translateY(${opt.textOffsetY}px)` }">
          <div class="flex shrink-0 flex-col items-center" :class="{ 'w-full': opt.design === 'banner' && opt.orientation !== 'landscape' }">
          <p v-if="opt.design !== 'minimal'" class="mb-2 text-center text-xs font-bold uppercase tracking-[0.35em]" :style="{ color: theme.accent }">✦ ✦ ✦</p>
          <div class="overflow-hidden"
               :style="{
                 width: opt.design === 'banner' && opt.orientation !== 'landscape' ? '100%' : fit.portraitSize,
                 height: fit.portraitHeight,
                 borderRadius: opt.design === 'banner' ? '20px' : opt.design === 'polaroid' ? '6px' : opt.design === 'arch' ? '9999px 9999px 24px 24px' : opt.shape === 'circle' ? '9999px' : '28px',
                 border: '3px solid rgba(255,255,255,.9)',
                 boxShadow: '0 10px 30px rgba(0,0,0,.28)',
               }">
            <img v-if="participant.avatar_url" :src="participant.avatar_url" :alt="participant.name"
                 class="h-full w-full object-cover"
                 :style="{ objectPosition: `${opt.portraitX}% ${opt.portraitY}%`, transform: `scale(${opt.portraitZoom})` }" />
            <div v-else class="flex h-full w-full items-center justify-center text-5xl font-bold"
                 :style="{ background: theme.accent, color: theme.bg.includes('#0b1026') || theme.id === 'gold' ? '#1c1917' : '#ffffff' }">
              {{ initials(participant.name) }}
            </div>
          </div>
          </div>

          <div class="min-w-0 flex-1">
          <p class="mt-4 text-[11px] font-bold uppercase tracking-[0.14em]" :style="{ color: theme.accent }">{{ t('cardTitle') }}</p>
          <h3 class="mt-1 font-bold leading-tight" :style="{ fontSize: fit.nameSize }">{{ participant.name }}</h3>

          <div class="my-3 h-px w-24" :class="opt.design === 'side' || opt.orientation === 'landscape' ? '' : 'mx-auto'" :style="{ background: theme.accent }" />

          <p class="leading-snug" :style="{ fontSize: fit.verseSize }">”{{ verse.text }}”</p>
          <p class="mt-2.5 text-[13px] font-semibold uppercase tracking-widest" :style="{ color: theme.accent }">{{ verse.ref }} · {{ verseVersions[lang] }}</p>
          </div>
        </div>
      </div>

      <button class="btn-primary mt-4 w-full !py-4 text-lg" :disabled="saving" @click="saveJpg">
        {{ saving ? t('creatingImage') : t('saveJpg') }}
      </button>
      <p v-if="saveError" class="mt-2 rounded-2xl bg-red-50 p-3 text-sm text-red-800">{{ saveError }}</p>
    </div>

    <!-- Controls -->
    <div class="card space-y-6">
      <div>
        <p class="label">{{ t('design') }}</p>
        <div class="flex flex-wrap gap-2">
          <button v-for="d in designs" :key="d" class="btn-secondary !px-3 !py-2 text-sm"
                  :class="{ '!bg-stone-900 !text-white': opt.design === d }"
                  @click="opt.design = d">{{ designName(d) }}</button>
        </div>
      </div>
      <div>
        <p class="label">{{ t('orientation') }}</p>
        <div class="flex gap-2">
          <button class="btn-secondary flex-1" :class="{ '!bg-stone-900 !text-white': opt.orientation === 'portrait' }" @click="opt.orientation = 'portrait'">▯ {{ t('portrait') }}</button>
          <button class="btn-secondary flex-1" :class="{ '!bg-stone-900 !text-white': opt.orientation === 'landscape' }" @click="opt.orientation = 'landscape'">▭ {{ t('landscape') }}</button>
        </div>
      </div>
      <div>
        <p class="label">{{ t('theme') }}</p>
        <div class="flex flex-wrap gap-2">
          <button v-for="t in themes" :key="t.id" class="rounded-2xl px-3 py-2 text-sm font-semibold ring-2 transition"
                  :style="{ background: t.bg, color: t.ink, '--tw-ring-color': opt.themeId === t.id ? '#b45309' : 'transparent' }"
                  @click="opt.themeId = t.id">{{ themeName(t.id) }}</button>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <p class="label">{{ t('font') }}</p>
          <div class="flex gap-2">
            <button v-for="f in fonts" :key="f.id" class="btn-secondary flex-1 !px-2"
                    :class="{ '!bg-stone-900 !text-white': opt.fontId === f.id }"
                    :style="{ fontFamily: f.family }" @click="opt.fontId = f.id">{{ fontName(f.id) }}</button>
          </div>
        </div>
        <div>
          <p class="label">{{ t('frame') }}</p>
          <div class="flex gap-2">
            <button class="btn-secondary flex-1" :class="{ '!bg-stone-900 !text-white': opt.shape === 'circle' }" @click="opt.shape = 'circle'">{{ t('circle') }}</button>
            <button class="btn-secondary flex-1" :class="{ '!bg-stone-900 !text-white': opt.shape === 'rounded' }" @click="opt.shape = 'rounded'">{{ t('rounded') }}</button>
          </div>
        </div>
      </div>

      <div>
        <p class="label">{{ t('textColor') }}</p>
        <div class="flex flex-wrap items-center gap-2">
          <button class="btn-secondary !px-3 !py-1.5 text-sm" :class="{ '!bg-stone-900 !text-white': !opt.textColor }" @click="opt.textColor = ''">{{ t('themeColor') }}</button>
          <button v-for="c in colors" :key="c" class="h-9 w-9 rounded-full ring-2 ring-stone-300 transition"
                  :style="{ background: c, '--tw-ring-color': opt.textColor === c ? '#b45309' : undefined }"
                  :aria-label="`Textfärg ${c}`" @click="opt.textColor = c" />
          <input v-model="opt.textColor" type="color" class="h-9 w-12 cursor-pointer rounded-lg border border-stone-300 bg-white" :aria-label="t('ownColor')" />
        </div>
      </div>

      <div class="grid gap-x-6 gap-y-4 sm:grid-cols-2">
        <label class="block"><span class="label">{{ t('portraitSize') }}</span>
          <input v-model.number="opt.portraitSize" type="range" min="90" max="210" class="w-full accent-amber-700" /></label>
        <label class="block"><span class="label">{{ t('portraitZoom') }}</span>
          <input v-model.number="opt.portraitZoom" type="range" min="1" max="2.2" step="0.05" class="w-full accent-amber-700" /></label>
        <label class="block"><span class="label">{{ t('portraitX') }}</span>
          <input v-model.number="opt.portraitX" type="range" min="0" max="100" class="w-full accent-amber-700" /></label>
        <label class="block"><span class="label">{{ t('portraitY') }}</span>
          <input v-model.number="opt.portraitY" type="range" min="0" max="100" class="w-full accent-amber-700" /></label>
        <label class="block"><span class="label">{{ t('nameSize') }}</span>
          <input v-model.number="opt.nameSize" type="range" min="20" max="44" class="w-full accent-amber-700" /></label>
        <label class="block"><span class="label">{{ t('verseSize') }}</span>
          <input v-model.number="opt.verseSize" type="range" min="14" max="28" class="w-full accent-amber-700" /></label>
        <label class="block sm:col-span-2"><span class="label">{{ t('textHeight') }}</span>
          <input v-model.number="opt.textOffsetY" type="range" min="-24" max="24" class="w-full accent-amber-700" /></label>
      </div>
    </div>
  </div>
</template>
