<script setup lang="ts">
const { locale, setLocale, locales } = useI18n()

const switchLocale = (code: string) => {
  setLocale(code as any)
  const isRtl = code === 'ar'
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  document.documentElement.lang = code
}
</script>

<template>
  <div class="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/50">
    <button
      v-for="l in (locales as any[])"
      :key="l.code"
      type="button"
      @click="switchLocale(l.code)"
      class="px-3 py-1 text-xs font-bold rounded-lg transition-all"
      :class="locale === l.code ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'">
      {{ l.name }}
    </button>
  </div>
</template>

