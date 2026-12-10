<script setup lang="ts">
const { locale, setLocale, locales } = useI18n()

const switchLocale = (code: string) => {
  setLocale(code as any)
  const isRtl = code === 'ar'
  document.documentElement.dir = isRtl ? 'ltr' : 'ltr'
  document.documentElement.lang = code
}
</script>

<template>
  <div class="flex items-center gap-1 bg-[#132238] p-1 rounded-full border border-[#1e3252]/70 shadow-inner">
    <button
      v-for="l in (locales as any[])"
      :key="l.code"
      type="button"
      @click="switchLocale(l.code)"
      class="px-3.5 py-0.5 text-xs font-semibold rounded-full transition-all cursor-pointer"
      :class="locale === l.code ? 'bg-[#f59e0b] text-slate-950 font-extrabold shadow-sm' : 'text-slate-400 hover:text-slate-200'"
    >
      {{ l.name }}
    </button>
  </div>
</template>
