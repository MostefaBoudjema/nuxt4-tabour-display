<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const timeStr = ref('')
const dateStr = ref('')
let timer: any = null

const updateClock = () => {
  const now = new Date()
  timeStr.value = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  dateStr.value = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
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
  <div class="flex items-center gap-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700/50 shadow-inner">
    <div class="text-right">
      <div class="text-2xl font-black font-mono tracking-wider text-amber-400">
        {{ timeStr }}
      </div>
      <div class="text-xs font-semibold text-slate-400 tracking-wide uppercase">
        {{ dateStr }}
      </div>
    </div>
    <i class="fa-regular fa-clock text-amber-400 text-xl"></i>
  </div>
</template>

