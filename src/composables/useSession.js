import { computed, onBeforeUnmount, ref } from 'vue'
import { getSessionByCode, listParticipants, subscribeSession } from '../lib/api'

// Loads a session + participants and keeps both live via Supabase Realtime.
export function useSession(code) {
  const session = ref(null)
  const participants = ref([])
  const loading = ref(true)
  const error = ref('')
  let unsubscribe = null
  let debounce = null

  const current = computed(
    () => participants.value.find((p) => p.id === session.value?.current_participant_id) ?? null,
  )
  const drawnCount = computed(() => participants.value.filter((p) => p.has_drawn).length)

  async function refresh() {
    const s = await getSessionByCode(code)
    session.value = s
    participants.value = s ? await listParticipants(s.id) : []
    return s
  }

  async function start() {
    loading.value = true
    error.value = ''
    try {
      const s = await refresh()
      if (s && !unsubscribe) {
        unsubscribe = subscribeSession(s.id, () => {
          clearTimeout(debounce)
          debounce = setTimeout(() => refresh().catch(() => {}), 120)
        })
      }
    } catch (e) {
      error.value = e.message || 'Något gick fel.'
    } finally {
      loading.value = false
    }
  }

  onBeforeUnmount(() => {
    clearTimeout(debounce)
    unsubscribe?.()
  })

  return { session, participants, current, drawnCount, loading, error, refresh, start }
}
