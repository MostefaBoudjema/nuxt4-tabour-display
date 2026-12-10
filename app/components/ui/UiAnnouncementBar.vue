<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'

const store = useQueueStore()
</script>

<template>
  <footer
    v-if="store.settings.tv_announcement"
    class="h-8 bg-[#070d17] border-t border-[#142338] flex items-center px-6 overflow-hidden relative shadow-lg shrink-0"
  >
    <div class="flex items-center gap-1.5 text-cyan-400 font-extrabold text-xs tracking-wider uppercase mr-3 z-10 bg-[#070d17] pr-2 shrink-0">
      <i class="fa-solid fa-bullhorn text-cyan-400 text-xs"></i>
      <span>Notice:</span>
    </div>

    <div class="flex-1 overflow-hidden whitespace-nowrap relative">
      <div class="inline-block animate-marquee text-slate-300 font-medium text-xs">
        {{ store.settings.tv_announcement }}
      </div>
    </div>
  </footer>
</template>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

.animate-marquee {
  display: inline-block;
  padding-left: 100%;
  animation: marquee 30s linear infinite;
}

[dir="rtl"] .animate-marquee {
  animation-direction: reverse;
}
</style>
