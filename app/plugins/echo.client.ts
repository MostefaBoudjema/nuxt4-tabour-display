import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import Swal from 'sweetalert2'
import { useQueueStore } from '~/stores/queue'
import { announceTicket, playChime } from '~/utils/sound'

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.server) return

  const config = useRuntimeConfig()
  const store = useQueueStore()

  // Make Pusher globally available as expected by Laravel Echo
  ;(window as any).Pusher = Pusher

  const echo = new Echo({
    broadcaster: 'reverb',
    key: config.public.reverbKey,
    wsHost: config.public.reverbHost,
    wsPort: Number(config.public.reverbPort) || 8080,
    wssPort: Number(config.public.reverbPort) || 8080,
    forceTLS: config.public.reverbScheme === 'https',
    enabledTransports: ['ws', 'wss'],
  })

  // Public display.queue channel
  echo.channel('display.queue')
    .listen('.QueueUpdated', () => {
      store.loadQueue()
    })
    .listen('.TicketCalled', async (e: any) => {
      await store.loadQueue()
      store.triggerCallAnimation()
      if (store.settings.call_sound_enabled) {
        announceTicket({
          number: e?.number ?? store.currentCall?.number ?? 0,
          patientName: store.currentCall?.patient_name,
          showPatientName: Boolean(store.settings.tv_show_patient_names),
        })
      }
    })

  // Connection monitoring
  echo.connector.pusher.connection.bind('state_change', (states: { current: string; previous: string }) => {
    if (states.current === 'connected') {
      store.isConnected = true
      store.loadQueue()
      Swal.close()
    } else if (states.current === 'unavailable' || states.current === 'failed' || states.current === 'disconnected') {
      store.isConnected = false
      if (states.previous === 'connected') {
        Swal.fire({
          icon: 'warning',
          title: 'Connection Lost',
          text: 'Attempting to reconnect to live server...',
          toast: true,
          position: 'top-end',
          showConfirmButton: false,
          timer: 5000,
        })
      }
    }
  })

  return {
    provide: {
      echo,
    },
  }
})
