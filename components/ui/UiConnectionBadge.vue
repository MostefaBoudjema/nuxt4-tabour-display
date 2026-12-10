<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'

const store = useQueueStore()
</script>

<template>
  <div class="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md transition-colors"
       :class="store.isConnected ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse'">
    <span class="w-2 h-2 rounded-full" :class="store.isConnected ? 'bg-emerald-400 animate-ping' : 'bg-red-400'"></span>
    <span>{{ store.isConnected ? $t('connected') : $t('reconnecting') }}</span>
  </div>
</template>

