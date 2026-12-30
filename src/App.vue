<script setup>
import { isSupabaseConfigured } from './lib/supabase'
import { lang, languages, setLang, t } from './lib/i18n'
</script>

<template>
  <div class="min-h-screen">
    <div class="animated-bg" aria-hidden="true"><div class="orb orb-1"></div><div class="orb orb-2"></div><div class="orb orb-3"></div><div class="twinkles"></div></div>
    <header class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
      <RouterLink to="/" class="font-serif text-lg font-bold uppercase tracking-wide sm:text-2xl">{{ t('appTitle') }}</RouterLink>
      <div class="flex items-center gap-3">
        <RouterLink to="/dashboard" class="btn-secondary !px-3 !py-1.5 text-sm">📊 {{ t('dashboard') }}</RouterLink>
        <span class="hidden text-sm text-stone-500 lg:block">{{ t('tagline') }}</span>
        <nav class="flex rounded-full bg-white p-1 shadow-sm ring-1 ring-stone-200" aria-label="Language">
          <button v-for="l in languages" :key="l.id"
                  class="rounded-full px-3 py-1.5 text-sm font-semibold transition"
                  :class="lang === l.id ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'"
                  @click="setLang(l.id)">{{ l.label }}</button>
        </nav>
      </div>
    </header>

    <div v-if="!isSupabaseConfigured" class="mx-auto max-w-3xl px-4 pb-6">
      <div class="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
        <p class="font-bold">{{ t('notConfigured') }}</p>
        <p class="mt-1 text-sm leading-6">
          Kör <code class="rounded bg-white px-1">schema.sql</code> i Supabase SQL Editor, kopiera
          <code class="rounded bg-white px-1">.env.example</code> till <code class="rounded bg-white px-1">.env</code>
          och fyll i <code class="rounded bg-white px-1">VITE_SUPABASE_URL</code> och
          <code class="rounded bg-white px-1">VITE_SUPABASE_ANON_KEY</code>. Starta sedan om <code class="rounded bg-white px-1">npm run dev</code>.
        </p>
      </div>
    </div>

    <RouterView />
  </div>
</template>
