<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'

const store = useQueueStore()
</script>

<template>
  <div class="h-12 bg-slate-900 border-t border-slate-800 flex items-center px-6 overflow-hidden relative shadow-lg">
    <div class="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wider uppercase mr-4 z-10 bg-slate-900 pr-2">
      <i class="fa-solid fa-bullhorn animate-bounce"></i>
      <span>Notice:</span>
    </div>

    <div class="flex-1 overflow-hidden whitespace-nowrap relative">
      <div class="inline-block animate-marquee text-slate-200 font-medium text-base">
        {{ store.settings.tv_announcement || 'Welcome to the medical clinic. Please wait for your ticket number to be called.' }}
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

.animate-marquee {
  display: inline-block;
  padding-left: 100%;
  animation: marquee 25s linear infinite;
}

[dir="rtl"] .animate-marquee {
  animation-direction: reverse;
}
</style>

