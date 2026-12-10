<script setup lang="ts">
import type { UpcomingTicket } from '~/stores/queue'

defineProps<{
  lateTickets: UpcomingTicket[]
  notPresentTickets: UpcomingTicket[]
}>()
</script>

<template>
  <section class="col-span-7 bg-[#0e1829] border border-[#1a2b47] rounded-2xl p-4 flex flex-col justify-between shadow-sm min-h-0 overflow-hidden">
    <!-- Section Title -->
    <div class="text-[11px] font-black uppercase tracking-wider text-slate-300 flex items-center gap-2 mb-2 shrink-0">
      <i class="fa-solid fa-bell text-cyan-400 text-xs"></i>
      <span>{{ $t('clinic_alerts') }}</span>
    </div>

    <!-- Alerts Columns -->
    <div class="grid grid-cols-2 gap-3 flex-1 min-h-0">

      <!-- Late Tickets column -->
      <div class="flex flex-col justify-between">
        <!-- Header Pill -->
        <div class="bg-[#0a1220] border border-[#1b2b46] rounded-xl px-2.5 py-1.5 flex items-center justify-between text-amber-400 mb-2 shrink-0">
          <div class="flex items-center gap-1.5 text-[9px] lg:text-[10px] font-black uppercase tracking-wider truncate">
            <i class="fa-regular fa-clock text-amber-400 shrink-0"></i>
            <span class="truncate">{{ $t('late_tickets') }}</span>
          </div>
          <span class="w-4.5 h-4.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-black flex items-center justify-center border border-amber-500/30 shrink-0 ml-1">
            {{ lateTickets.length }}
          </span>
        </div>

        <!-- List or Placeholder Slots -->
        <div class="flex-1 flex flex-col justify-around gap-1.5 min-h-0">
          <template v-if="lateTickets.length > 0">
            <div
              v-for="lt in lateTickets.slice(0, 2)"
              :key="lt.id"
              class="h-7 px-2.5 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between text-amber-200 text-xs"
            >
              <span class="font-mono font-bold text-amber-400">#{{ lt.number }}</span>
              <span class="truncate text-[11px]">{{ lt.patient_name || lt.room_name || lt.doctor_name }}</span>
            </div>
          </template>
          <template v-else>
            <div class="h-7 rounded-xl bg-[#0a1220]/70 border border-[#1b2b46]/50"></div>
            <div class="h-7 rounded-xl bg-[#0a1220]/70 border border-[#1b2b46]/50"></div>
          </template>
        </div>
      </div>

      <!-- Not Present column -->
      <div class="flex flex-col justify-between">
        <!-- Header Pill -->
        <div class="bg-[#0a1220] border border-[#1b2b46] rounded-xl px-2.5 py-1.5 flex items-center justify-between text-slate-400 mb-2 shrink-0">
          <div class="flex items-center gap-1.5 text-[9px] lg:text-[10px] font-black uppercase tracking-wider truncate">
            <i class="fa-solid fa-user-slash text-slate-500 shrink-0"></i>
            <span class="truncate">{{ $t('not_present_tickets') }}</span>
          </div>
          <span class="w-4.5 h-4.5 rounded-full bg-slate-800 text-slate-400 text-[10px] font-black flex items-center justify-center border border-slate-700 shrink-0 ml-1">
            {{ notPresentTickets.length }}
          </span>
        </div>

        <!-- List or Placeholder Slots -->
        <div class="flex-1 flex flex-col justify-around gap-1.5 min-h-0">
          <template v-if="notPresentTickets.length > 0">
            <div
              v-for="np in notPresentTickets.slice(0, 2)"
              :key="np.id"
              class="h-7 px-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-between text-slate-300 text-xs opacity-70"
            >
              <span class="font-mono font-bold text-slate-400">#{{ np.number }}</span>
              <span class="truncate text-[11px]">{{ np.patient_name || np.room_name || np.doctor_name }}</span>
            </div>
          </template>
          <template v-else>
            <div class="h-7 rounded-xl bg-[#0a1220]/70 border border-[#1b2b46]/50"></div>
            <div class="h-7 rounded-xl bg-[#0a1220]/70 border border-[#1b2b46]/50"></div>
          </template>
        </div>
      </div>

    </div>
  </section>
</template>
