<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { createSession } from '../lib/api'
import { isSupabaseConfigured } from '../lib/supabase'
import { t } from '../lib/i18n'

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
      <p class="text-sm font-bold uppercase tracking-[0.3em] text-amber-300">{{ t('heroKicker') }}</p>
      <h1 class="mx-auto mt-4 max-w-2xl font-serif text-4xl font-bold uppercase leading-tight sm:text-6xl">
        {{ t('heroTitle') }}
      </h1>
      <p class="mx-auto mt-4 max-w-xl leading-7 text-stone-300">
        {{ t('heroText') }}
      </p>
    </section>

    <section class="mt-6 grid gap-6 md:grid-cols-2">
      <div class="card">
        <h2 class="font-serif text-2xl font-bold">{{ t('admin') }}</h2>
        <p class="mt-2 leading-6 text-stone-600">{{ t('adminText') }}</p>
        <button class="btn-primary mt-5 w-full" :disabled="busy || !isSupabaseConfigured" @click="create">
          {{ busy ? t('creating') : t('createSession') }}
        </button>
      </div>

      <div class="card">
        <h2 class="font-serif text-2xl font-bold">{{ t('participant') }}</h2>
        <p class="mt-2 leading-6 text-stone-600">{{ t('participantText') }}</p>
        <form class="mt-5 flex gap-2" @submit.prevent="join">
          <input v-model="code" class="input text-center text-lg font-bold uppercase tracking-[0.25em]"
                 maxlength="6" placeholder="ABC123" autocomplete="off" />
          <button class="btn-primary shrink-0" :disabled="!code.trim()">{{ t('join') }}</button>
        </form>
      </div>
    </section>

    <p v-if="error" class="mt-4 rounded-2xl bg-red-50 p-4 text-red-800 ring-1 ring-red-200">{{ error }}</p>

    <ol class="mt-8 grid gap-4 text-center sm:grid-cols-3">
      <li class="card"><p class="text-3xl">1</p><p class="mt-1 font-semibold">{{ t('step1') }}</p><p class="text-sm text-stone-500">{{ t('step1sub') }}</p></li>
      <li class="card"><p class="text-3xl">2</p><p class="mt-1 font-semibold">{{ t('step2') }}</p><p class="text-sm text-stone-500">{{ t('step2sub') }}</p></li>
      <li class="card"><p class="text-3xl">3</p><p class="mt-1 font-semibold">{{ t('step3') }}</p><p class="text-sm text-stone-500">{{ t('step3sub') }}</p></li>
    </ol>
  </main>
</template>
