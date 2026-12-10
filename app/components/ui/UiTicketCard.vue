

<template>
  <div
    class="p-2 rounded-xl bg-[#0e1829] border border-[#1b2b46] shadow-sm flex items-center gap-2.5 transition-all hover:border-cyan-500/30"
    :class="priority ? 'border-red-500/50 bg-red-950/20' : ''"
  >
    <!-- Group / Line Icon or Doctor Avatar (Circular) -->
    <div
      class="w-7 h-7 rounded-lg border shrink-0 overflow-hidden flex items-center justify-center font-bold text-xs shadow-inner"
      :style="groupColor ? { borderColor: `${groupColor}66`, backgroundColor: `${groupColor}1a`, color: groupColor } : { borderColor: '#1c4b6e', backgroundColor: '#122035', color: '#38bdf8' }"
    >
      <i class="fa-solid fa-user text-xs" v-if="group"></i>
      <UiDoctorAvatar v-else :name="doctorName" />
    </div>

    <!-- Ticket Info -->
    <div class="min-w-0 flex-1">
      <div class="flex items-center gap-1.5 font-mono font-black text-cyan-400 text-sm leading-tight">
        <span>#{{ number }}</span>

        <span v-if="priority" class="ml-0.5 text-[9px] font-sans font-bold text-red-400 uppercase tracking-wider">
          {{ $t('urgent') }}
        </span>
      </div>

      <div v-if="patientName" class="font-bold text-[11px] text-slate-100 truncate leading-snug">
        {{ patientName }}
      </div>

    </div>
  </div>
</template>
<script setup lang="ts">
// import UiDoctorAvatar from '~/components/ui/UiDoctorAvatar.vue'

defineProps<{
  number: number
  priority?: boolean
  doctorName?: string
  roomName?: string
  group?: string | null
  groupColor?: string | null
  patientName?: string | null
}>()
</script>