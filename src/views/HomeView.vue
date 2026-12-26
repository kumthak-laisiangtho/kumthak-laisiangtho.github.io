<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createSession } from '../lib/api'
import { isSupabaseConfigured } from '../lib/supabase'

const router = useRouter()
const code = ref('')
const busy = ref(false)
const error = ref('')

async function create() {
  busy.value = true
  error.value = ''
  try {
    const session = await createSession()
    localStorage.setItem(`arsord-admin-${session.code}`, '1')
    await router.push({ name: 'admin', params: { code: session.code } })
  } catch (e) {
    error.value = e.message
  } finally {
    busy.value = false
  }
}

function join() {
  const c = code.value.trim().toUpperCase()
  if (c) router.push({ name: 'join', params: { code: c } })
}
</script>

<template>
  <main class="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:pt-12">
    <section class="overflow-hidden rounded-[2rem] bg-stone-900 px-6 py-12 text-center text-white shadow-xl sm:px-12">
      <p class="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">Nyår • Hopp • Välsignelse</p>
      <h1 class="mx-auto mt-4 max-w-2xl font-serif text-4xl font-bold leading-tight sm:text-6xl">
        Ditt årsord för 2027 väntar
      </h1>
      <p class="mx-auto mt-4 max-w-xl leading-7 text-stone-300">
        Admin skapar en session, alla registrerar sig med namn och bild, och sedan drar var och en sin egen unika bibelvers — och designar sitt minneskort.
      </p>
    </section>

    <section class="mt-6 grid gap-6 md:grid-cols-2">
      <div class="card">
        <h2 class="font-serif text-2xl font-bold">Admin</h2>
        <p class="mt-2 leading-6 text-stone-600">Skapa en session och dela länken eller QR-koden med gruppen. Du styr turordningen.</p>
        <button class="btn-primary mt-5 w-full" :disabled="busy || !isSupabaseConfigured" @click="create">
          {{ busy ? 'Skapar…' : 'Skapa ny session' }}
        </button>
      </div>

      <div class="card">
        <h2 class="font-serif text-2xl font-bold">Deltagare</h2>
        <p class="mt-2 leading-6 text-stone-600">Har du fått en sessionskod? Skriv in den här, eller öppna länken du fått.</p>
        <form class="mt-5 flex gap-2" @submit.prevent="join">
          <input v-model="code" class="input text-center text-lg font-bold uppercase tracking-[0.25em]"
                 maxlength="6" placeholder="ABC123" autocomplete="off" />
          <button class="btn-primary shrink-0" :disabled="!code.trim()">Gå med</button>
        </form>
      </div>
    </section>

    <p v-if="error" class="mt-4 rounded-2xl bg-red-50 p-4 text-red-800 ring-1 ring-red-200">{{ error }}</p>

    <ol class="mt-8 grid gap-4 text-center sm:grid-cols-3">
      <li class="card"><p class="text-3xl">1</p><p class="mt-1 font-semibold">Registrera dig</p><p class="text-sm text-stone-500">Namn och porträttbild</p></li>
      <li class="card"><p class="text-3xl">2</p><p class="mt-1 font-semibold">Dra ditt årsord</p><p class="text-sm text-stone-500">När det är din tur</p></li>
      <li class="card"><p class="text-3xl">3</p><p class="mt-1 font-semibold">Designa kortet</p><p class="text-sm text-stone-500">Spara som JPG</p></li>
    </ol>
  </main>
</template>
