<script setup>
import { isSupabaseConfigured } from './lib/supabase'
</script>

<template>
  <div class="min-h-screen">
    <header class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <RouterLink to="/" class="font-serif text-2xl font-bold tracking-tight">Årsord <span class="text-amber-700">2027</span></RouterLink>
      <span class="hidden text-sm text-stone-500 sm:block">Lotta • Ta emot • Spara ditt minneskort</span>
    </header>

    <div v-if="!isSupabaseConfigured" class="mx-auto max-w-3xl px-4 pb-6">
      <div class="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
        <p class="font-bold">Supabase är inte konfigurerat ännu</p>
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
