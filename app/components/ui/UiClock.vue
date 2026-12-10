<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const timeStr = ref('')
const dateStr = ref('')
let timer: any = null

const updateClock = () => {
  const now = new Date()
  timeStr.value = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  dateStr.value = now.toLocaleDateString('fr-FR', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()
}

onMounted(() => {
  updateClock()
  timer = setInterval(updateClock, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="flex items-center gap-2.5">
    <div class="text-right flex flex-col justify-center">
      <div class="text-xl lg:text-2xl font-black font-mono tracking-wider text-cyan-400 leading-none">
        {{ timeStr }}
      </div>
      <div class="text-[10px] font-semibold text-cyan-200/70 tracking-widest uppercase mt-1">
        {{ dateStr }}
      </div>
    </div>
    <i class="fa-regular fa-clock text-cyan-400 text-xl shrink-0"></i>
  </div>
</template>
