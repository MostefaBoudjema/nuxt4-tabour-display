<script setup lang="ts">
import type { UpcomingTicket } from '~/stores/queue'
import UiTicketCard from '~/components/ui/UiTicketCard.vue'

interface GroupLine {
  name: string
  color?: string | null
  doctors: string[]
  tickets: UpcomingTicket[]
}

defineProps<{
  groups: GroupLine[]
}>()
</script>

<template>
  <section class="col-span-5 h-full min-h-0 overflow-hidden flex flex-col">
    <!-- Multi-column container: each group is its own vertical column line -->
    <div
      v-if="groups.length > 0"
      class="flex-1 grid gap-3 overflow-hidden h-full min-h-0"
      :style="{ gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))` }"
    >
      <!-- Vertical Group Column Line -->
      <div
        v-for="grp in groups"
        :key="grp.name"
        class="h-full min-h-0 p-3 rounded-2xl bg-[#0e1829]/95 border border-[#1a2b47] flex flex-col overflow-hidden shadow-sm"
      >
        <!-- Group Header -->
        <div class="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#1b2b46]/70 shrink-0">
          <div class="flex items-center gap-2 min-w-0">
            <span
              class="w-3 h-3 rounded-full shrink-0 shadow-sm"
              :style="{ backgroundColor: grp.color || '#6366f1' }"
            ></span>
            <div class="min-w-0">
              <span class="text-xs font-black uppercase tracking-wider text-white block truncate">
                {{ grp.name }}
              </span>
              <span
                v-if="grp.doctors.length > 0"
                class="text-[9px] text-slate-400 font-medium block truncate"
              >
                {{ grp.doctors.join(', ') }}
              </span>
            </div>
          </div>
          <span
            class="text-[10px] font-mono font-black px-2 py-0.5 rounded-full shrink-0 border"
            :style="grp.color
              ? { backgroundColor: `${grp.color}20`, borderColor: `${grp.color}40`, color: grp.color }
              : { backgroundColor: '#1e293b', borderColor: '#334155', color: '#94a3b8' }"
          >
            {{ grp.tickets.length }}
          </span>
        </div>

        <!-- Tickets list -->
        <div
          v-if="grp.tickets.length > 0"
          class="flex-1 flex flex-col gap-2 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar pr-0.5"
        >
          <UiTicketCard
            v-for="t in grp.tickets"
            :key="t.id"
            :number="t.number"
            :doctor-name="t.doctor_name"
            :room-name="t.room_name"
            :group="t.group"
            :group-color="t.group_color"
            :patient-name="t.patient_name"
            :priority="t.priority"
          />
        </div>

        <!-- Empty state for this line -->
        <div
          v-else
          class="flex-1 rounded-xl bg-[#0a1220]/50 border border-[#1b2b46]/30 flex flex-col items-center justify-center p-3 text-center text-xs text-slate-500 italic"
        >
          <i class="fa-regular fa-clock text-slate-600 text-lg mb-1.5"></i>
          <span>{{ $t('empty_queue') }}</span>
        </div>
      </div>
    </div>

    <!-- Empty state: no groups at all -->
    <div
      v-else
      class="h-full rounded-2xl bg-[#0e1829] border border-[#1a2b47] flex flex-col items-center justify-center text-slate-500 text-sm p-6 text-center"
    >
      <i class="fa-regular fa-calendar-check text-4xl mb-3 text-slate-600"></i>
      <span class="font-medium text-slate-400">{{ $t('no_upcoming') }}</span>
    </div>
  </section>
</template>
