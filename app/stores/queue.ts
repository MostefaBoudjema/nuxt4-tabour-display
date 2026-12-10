import { defineStore } from 'pinia'

export interface CurrentCall {
  id: number
  number: number
  room: string
  doctor_name: string
  group?: string | null
  group_color?: string | null
  priority: boolean
  patient_name: string | null
}

export interface DoctorRoom {
  id: number
  name: string
  specialty: string | null
  room_name: string
  group: string | null
  group_color?: string | null
  waiting_count: number
  current_ticket: {
    id: number
    number: number
    priority: boolean
    status: string
    patient_name: string | null
  } | null
}

export interface UpcomingTicket {
  id: number
  number: number
  priority: boolean
  doctor_name: string
  room_name: string
  group?: string | null
  group_color?: string | null
  patient_name: string | null
}

export interface QueueSettings {
  clinic_name: string
  tv_announcement: string
  tv_show_patient_names: boolean
  tv_upcoming_count: number
  call_sound_enabled: boolean
}

export const useQueueStore = defineStore('queue', {
  state: () => ({
    currentCall: null as CurrentCall | null,
    doctors: [] as DoctorRoom[],
    upcomingTickets: [] as UpcomingTicket[],
    notPresentTickets: [] as UpcomingTicket[],
    lateTickets: [] as UpcomingTicket[],
    settings: {
      clinic_name: 'Medical Clinic',
      tv_announcement: '',
      tv_show_patient_names: false,
      tv_upcoming_count: 5,
      call_sound_enabled: true,
    } as QueueSettings,
    isConnected: true,
    isFlashing: false,
  }),

  actions: {
    async loadSettings() {
      const config = useRuntimeConfig()
      try {
        const res = await $fetch<QueueSettings>(`${config.public.apiBase}/display/settings`, {
          headers: {
            'X-Display-Token': config.public.displayToken as string,
          },
        })
        this.settings = res
      } catch (err) {
        console.error('Failed to load display settings:', err)
      }
    },

    async loadQueue() {
      const config = useRuntimeConfig()
      try {
        const res = await $fetch<{
          current_call: CurrentCall | null
          doctors: DoctorRoom[]
          upcoming_tickets: UpcomingTicket[]
          not_present_tickets?: UpcomingTicket[]
          late_tickets?: UpcomingTicket[]
          tv_announcement: string
        }>(`${config.public.apiBase}/display/queue`, {
          headers: {
            'X-Display-Token': config.public.displayToken as string,
          },
        })

        this.currentCall = res.current_call
        this.doctors = res.doctors
        this.upcomingTickets = res.upcoming_tickets
        this.notPresentTickets = res.not_present_tickets || []
        this.lateTickets = res.late_tickets || []
        if (res.tv_announcement !== undefined) {
          this.settings.tv_announcement = res.tv_announcement
        }
      } catch (err) {
        console.error('Failed to load queue state:', err)
      }
    },

    triggerCallAnimation() {
      this.isFlashing = true
      setTimeout(() => {
        this.isFlashing = false
      }, 3000)
    },
  },
})
