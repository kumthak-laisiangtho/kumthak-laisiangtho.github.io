<script setup>
import { initials } from '../lib/image'
defineProps({
  participant: { type: Object, required: true },
  sizeClass: { type: String, default: 'h-14 w-14 text-lg' },
})
</script>

<template>
  <img v-if="participant.avatar_url" :src="participant.avatar_url" :alt="participant.name"
       class="shrink-0 rounded-full object-cover ring-2 ring-white shadow" :class="sizeClass" />
  <div v-else class="flex shrink-0 items-center justify-center rounded-full bg-amber-700 font-bold text-white shadow" :class="sizeClass">
    {{ initials(participant.name) }}
  </div>
</template>
