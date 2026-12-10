<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'

const store = useQueueStore()
</script>

<template>
  <div class="h-full flex flex-col justify-center items-center p-8 rounded-3xl transition-all duration-500 relative overflow-hidden shadow-2xl"
       :class="[
         store.isFlashing ? 'bg-amber-500/20 ring-8 ring-amber-400 scale-[1.02]' : 'bg-slate-800/90 border-2 border-slate-700/80',
         store.currentCall?.priority ? 'border-red-500/60 shadow-red-500/10' : ''
       ]">
    <!-- Background Glow -->
    <div class="absolute -top-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-24 -right-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div v-if="store.currentCall" class="text-center z-10 w-full flex flex-col items-center">
      <!-- Priority Badge -->
      <div v-if="store.currentCall.priority" class="mb-4 inline-flex items-center gap-2 px-4 py-1.5 bg-red-600 text-white rounded-full font-black text-sm tracking-widest uppercase shadow-lg animate-pulse">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <span>{{ $t('urgent') }}</span>
      </div>

      <div class="text-slate-400 font-extrabold tracking-widest text-xl uppercase mb-2">
        {{ $t('now_calling') }}
      </div>

      <!-- Main Number -->
      <div class="my-2 flex items-center justify-center">
        <span class="text-8xl lg:text-9xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 drop-shadow-[0_10px_20px_rgba(245,158,11,0.3)]">
          #{{ store.currentCall.number }}
        </span>
      </div>

      <!-- Optional Patient Name -->
      <div v-if="store.currentCall.patient_name" class="text-2xl font-bold text-slate-100 mb-6">
        {{ store.currentCall.patient_name }}
      </div>

      <!-- Room & Doctor Info Box -->
      <div class="mt-4 grid grid-cols-2 gap-4 w-full max-w-lg">
        <div class="bg-slate-900/80 border border-slate-700/80 rounded-2xl p-4 text-center shadow-lg">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            <i class="fa-solid fa-door-open mr-1 text-amber-400"></i>
            {{ $t('room') }}
          </div>
          <div class="text-3xl font-black text-amber-400">
            {{ store.currentCall.room }}
          </div>
        </div>

        <div class="bg-slate-900/80 border border-slate-700/80 rounded-2xl p-4 text-center shadow-lg">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            <i class="fa-solid fa-user-doctor mr-1 text-blue-400"></i>
            {{ $t('doctor') }}
          </div>
          <div class="text-2xl font-bold text-slate-200 truncate">
            {{ store.currentCall.doctor_name }}
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center z-10 py-12">
      <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-900/50 flex items-center justify-center border border-slate-700/60 text-slate-600 text-4xl">
        <i class="fa-regular fa-bell"></i>
      </div>
      <p class="text-2xl font-bold text-slate-400">{{ $t('no_active_call') }}</p>
    </div>
  </div>
</template>

