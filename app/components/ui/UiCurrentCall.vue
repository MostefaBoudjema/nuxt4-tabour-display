<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'
import UiDoctorAvatar from '~/components/ui/UiDoctorAvatar.vue'
import UiRoomIllustration from '~/components/ui/UiRoomIllustration.vue'

const store = useQueueStore()
</script>

<template>
  <div class="h-full flex flex-col justify-between bg-[#0e1829] border border-[#1a2b47] rounded-2xl p-5 shadow-sm transition-all duration-300">
    <!-- Header Title -->
    <div class="text-center">
      <h2 class="text-xs font-extrabold uppercase tracking-widest text-slate-400">
        {{ $t('now_calling') }}
      </h2>
    </div>

    <!-- Inner Glowing Frame -->
    <div
      class="flex-1 my-3 rounded-2xl border border-cyan-500/30 bg-[#0a1220]/80 p-5 flex flex-col items-center justify-between relative shadow-[0_0_30px_rgba(6,182,212,0.08)] transition-all duration-500 overflow-hidden"
      :class="store.isFlashing ? 'ring-4 ring-cyan-400 scale-[1.01] bg-cyan-950/20' : ''"
    >
      <!-- Subtitle -->
      <div class="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
        {{ $t('now_calling') }} 
      </div>

      <!-- Ticket Number Display (When Active Call Exists) -->
      <div v-if="store.currentCall" class="my-auto py-2 flex flex-col items-center justify-center">
        <div
          v-if="store.currentCall.priority"
          class="mb-2 px-3 py-0.5 rounded-full bg-red-600/90 text-white font-black text-[11px] uppercase tracking-widest animate-pulse flex items-center gap-1.5 shadow"
        >
          <i class="fa-solid fa-triangle-exclamation"></i>
          <span>{{ $t('urgent') }}</span>
        </div>

        <div class="font-mono font-black text-cyan-400 text-8xl lg:text-9xl tracking-tight drop-shadow-[0_0_30px_rgba(34,211,238,0.5)] select-none">
          #{{ store.currentCall.number }}
        </div>

        <div v-if="store.settings.tv_show_patient_names && store.currentCall.patient_name" class="text-base font-bold text-slate-200 mt-1">
          {{ store.currentCall.patient_name }}
        </div>
      </div>

      <!-- Empty State (When No Active Call) -->
      <div v-else class="my-auto py-4 flex flex-col items-center justify-center text-center">
        <div class="font-mono font-black text-slate-600 text-7xl lg:text-8xl tracking-tight select-none">
          --
        </div>
        <p class="text-xs text-slate-400 font-semibold mt-2">
          {{ $t('no_active_call') }}
        </p>
      </div>

      <!-- Room & Doctor Info Pills -->
      <div class="grid grid-cols-2 gap-3.5 w-full">
        <!-- Room Box -->
        <div class="bg-[#0d1727] border border-[#1b2b46] rounded-xl p-2.5 px-3 flex items-center gap-3">
          <div class="w-13 h-11 rounded-lg bg-[#122035] border border-slate-700/60 shrink-0 overflow-hidden flex items-center justify-center shadow-inner">
            <UiRoomIllustration />
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-0.5">
              <span class="w-1.5 h-1.5 rounded-xs bg-cyan-400 shrink-0"></span>
              <span>{{ $t('room') }}:</span>
            </div>
            <div class="text-sm lg:text-base font-black text-white uppercase truncate tracking-wide">
              {{ store.currentCall?.room || '--' }}
            </div>
          </div>
        </div>

        <!-- Doctor Box -->
        <div class="bg-[#0d1727] border border-[#1b2b46] rounded-xl p-2.5 px-3 flex items-center gap-3">
          <div class="w-11 h-11 rounded-full border-2 border-cyan-500/40 bg-[#122035] shrink-0 overflow-hidden flex items-center justify-center shadow-inner">
            <UiDoctorAvatar :name="store.currentCall?.doctor_name" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-0.5">
              <span class="w-1.5 h-1.5 rounded-xs bg-cyan-400 shrink-0"></span>
              <span>{{ $t('doctor') }}:</span>
            </div>
            <div class="text-sm lg:text-base font-black text-white uppercase truncate tracking-wide">
              {{ store.currentCall?.doctor_name || '--' }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
