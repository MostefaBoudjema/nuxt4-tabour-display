
<template>
  <section class="col-span-5 h-full min-h-0 overflow-hidden flex flex-col">

    <!-- 4-column grid of room cards -->
    <div
      v-if="doctors.length > 0"
      class="flex-1 grid grid-cols-4 gap-3 overflow-hidden h-full min-h-0"
    >
      <!-- Room Card -->
      <div
        v-for="doc in doctors"
        :key="doc.id"
        class="h-full min-h-0 p-3 rounded-2xl bg-[#0e1829]/95 border border-[#1a2b47] flex flex-col overflow-hidden shadow-sm"
      >
        <!-- Card Header: room name -->
        <div class="flex items-center pb-2.5 mb-2.5 border-b border-[#1b2b46]/70 shrink-0">
          <div class="flex items-center gap-2 min-w-0">
            <div class="min-w-0">
              <span class="text-[8px] font-black uppercase tracking-wider text-slate-400 block truncate">
                {{ doc.room_name }}
              </span>
              <span class="text-xs font-black text-white block truncate">
                {{ doc.name }}
              </span>
            </div>
          </div>
        </div>

        <!-- Card Body: group + current ticket -->
        <div class="flex-1 flex flex-col items-center justify-center gap-2 min-h-0">
          <!-- Group badge -->
          <span
            v-if="doc.group"
            class="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-900/50 border border-indigo-500/30 text-indigo-300"
          >
            {{ doc.group }}
          </span>

          <!-- Current ticket -->
          <div class="text-center">
            <div
              v-if="doc.current_ticket"
              class="text-3xl font-black text-white leading-none"
            >
              #{{ doc.current_ticket.number }}
            </div>
            <div
              v-else
              class="text-3xl font-black text-slate-600 leading-none"
            >
              -
            </div>
          </div>
        </div>

        <!-- Status badge + waiting count (bottom) -->
        <div class="mt-2.5 pt-2.5 border-t border-[#1b2b46]/70 shrink-0 flex flex-col items-center gap-1.5">
          <template v-if="doc.current_ticket">
            <span
              v-if="doc.current_ticket.status === 'in_service'"
              class="text-[8px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border border-cyan-500/40 bg-cyan-950/30 text-cyan-400 shrink-0"
            >
              {{ $t('in_consultation') }}
            </span>
            <span
              v-else-if="doc.current_ticket.status === 'called'"
              class="text-[8px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border border-amber-500/40 bg-amber-950/30 text-amber-400 shrink-0"
            >
              {{ $t('in_progress') }}
            </span>
          </template>
          <span
            v-else
            class="text-[8px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full border border-slate-700 bg-slate-800/40 text-slate-500 shrink-0"
          >
            {{ $t('idle') }}
          </span>

          <!-- Waiting count (small) -->
          <div class="flex items-baseline gap-1">
            <span class="text-sm font-black text-white leading-none">
              {{ doc.waiting_count }}
            </span>
            <span class="text-[9px] font-medium text-slate-400 uppercase tracking-widest">
              {{ $t('waiting') }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state: no rooms -->
    <div
      v-else
      class="h-full rounded-2xl bg-[#0e1829] border border-[#1a2b47] flex flex-col items-center justify-center text-slate-500 text-sm p-6 text-center"
    >
      <i class="fa-solid fa-stethoscope text-4xl mb-3 text-slate-600"></i>
      <span class="font-medium text-slate-400">{{ $t('no_active_rooms') }}</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { DoctorRoom } from '~/stores/queue'

defineProps<{
  doctors: DoctorRoom[]
}>()
</script>
