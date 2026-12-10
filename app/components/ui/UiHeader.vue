<script setup lang="ts">
import { useQueueStore } from '~/stores/queue'
import UiClock from '~/components/ui/UiClock.vue'
import UiLanguageSwitcher from '~/components/ui/UiLanguageSwitcher.vue'

const store = useQueueStore()
</script>

<template>
  <header class="h-16 px-6 flex items-center justify-between border-b border-[#142338]/60 bg-[#070d17] shrink-0">
    <div class="flex items-center gap-3.5">
      <div class="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
        <img src="/favicon.svg" :alt="$t('logo_alt')" class="w-full h-full object-contain" />
      </div>
      <div>
        <h1 class="text-base lg:text-lg font-bold tracking-tight text-white leading-tight">
          {{ store.settings.clinic_name || $t('clinic_name') }}
        </h1>
      </div>
    </div>

    <div class="flex items-center gap-5">
      <UiLanguageSwitcher />
      <UiClock />
    </div>
  </header>
</template>
