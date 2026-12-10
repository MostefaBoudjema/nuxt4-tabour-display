
<template>
  <div class="h-screen w-screen bg-[#070d17] text-slate-100 flex flex-col justify-between overflow-hidden font-sans select-none">
    <!-- Top Header Bar -->
    <UiHeader />

    <!-- Main Content Area -->
    <main class="flex-1 p-5 grid grid-rows-[1.85fr_1fr] gap-4 overflow-hidden min-h-0">

      <!-- Top Row: Current Call (Left) + Upcoming Queue (Right) -->
      <div class="grid grid-cols-12 gap-4 h-full min-h-0 overflow-hidden">
        <!-- Now Calling Box (7 cols) -->
        <section class="col-span-7 h-full min-h-0 overflow-hidden">
          <UiCurrentCall />
        </section>

        <!-- Upcoming Tickets by Group Lines (5 cols) -->
        <UiUpcomingQueue :groups="upcomingByGroup" />
      </div>

      <!-- Bottom Row: Clinic Alerts (Left) + Room Status (Right) -->
      <div class="grid grid-cols-12 gap-4 h-full min-h-0 overflow-hidden">
        <UiClinicAlerts
          :late-tickets="store.lateTickets"
          :not-present-tickets="store.notPresentTickets"
        />
        <UiRoomStatus :doctors="store.doctors" />
      </div>

    </main>

    <!-- Bottom Announcements Bar -->
    <UiAnnouncementBar />
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useQueueStore, type UpcomingTicket } from '~/stores/queue'


const store = useQueueStore()
let pollTimer: ReturnType<typeof setInterval> | null = null

// Group upcoming tickets by doctor group (or individual doctor if no group)
const upcomingByGroup = computed(() => {
  const groups: Record<string, { name: string; color?: string | null; doctors: string[]; tickets: UpcomingTicket[] }> = {}

  // Initialize groups from active doctors so lines exist even if tickets are empty
  store.doctors.forEach(doc => {
    const groupKey = doc.group || `doc_${doc.id}`
    const groupName = doc.group || doc.name
    if (!groups[groupKey]) {
      groups[groupKey] = { name: groupName, color: doc.group_color, doctors: [], tickets: [] }
    }
    if (!groups[groupKey].doctors.includes(doc.name)) {
      groups[groupKey].doctors.push(doc.name)
    }
  })

  // Distribute upcoming tickets into their respective group line
  store.upcomingTickets.forEach(t => {
    const groupKey = t.group || (t.doctor_name ? `doc_${t.doctor_name}` : 'default')
    const groupName = t.group || t.doctor_name || 'General'

    if (!groups[groupKey]) {
      groups[groupKey] = {
        name: groupName,
        color: t.group_color,
        doctors: t.doctor_name ? [t.doctor_name] : [],
        tickets: [],
      }
    }
    groups[groupKey].tickets.push(t)
  })

  return Object.values(groups)
})

onMounted(async () => {
  await store.loadSettings()
  await store.loadQueue()

  pollTimer = setInterval(async () => {
    await store.loadQueue()
  }, 5000)
})

onUnmounted(() => {
  if (pollTimer) {
    clearInterval(pollTimer)
    pollTimer = null
  }
})
</script>
