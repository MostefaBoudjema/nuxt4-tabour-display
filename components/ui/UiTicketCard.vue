
<template>
  <div class="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shadow-md flex items-center justify-between transition-all hover:bg-slate-700/80"
       :class="priority ? 'border-red-500/60 bg-red-950/20' : ''">
    <div class="flex items-center gap-3">
      <div class="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl font-mono shadow-inner"
           :class="priority ? 'bg-red-500 text-white' : 'bg-amber-500 text-slate-950'">
        #{{ number }}
      </div>
      <div>
        <div v-if="patientName" class="font-bold text-white text-base leading-tight">
          {{ patientName }}
        </div>
        <div class="text-xs text-slate-400 font-medium">
          <span v-if="roomName" class="text-amber-400 font-bold mr-1">{{ roomName }}</span>
          <span v-if="doctorName">&bull; {{ doctorName }}</span>
        </div>
      </div>
    </div>

    <div v-if="priority" class="px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase bg-red-500/20 text-red-400 border border-red-500/30">
      {{ $t('urgent') }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  number: number
  priority?: boolean
  doctorName?: string
  roomName?: string
  patientName?: string | null
}>()
</script>
