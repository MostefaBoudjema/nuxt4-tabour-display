<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name?: string
  gender?: 'male' | 'female'
}>()

const isFemale = computed(() => {
  if (props.gender === 'female') return true
  if (props.gender === 'male') return false
  const n = (props.name || '').toLowerCase()
  return n.includes('amina') || n.includes('sarah') || n.includes('fatima') || n.includes('nour') || n.includes('dr. amina')
})
</script>

<template>
  <div class="w-full h-full flex items-center justify-center">
    <!-- Female Doctor SVG -->
    <svg
      v-if="isFemale"
      viewBox="0 0 100 100"
      class="w-full h-full object-cover"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="50" fill="#132a42" />
      <!-- Hair background -->
      <path d="M26 48C26 30 35 20 50 20C65 20 74 30 74 48C74 58 71 68 70 72C67 72 63 60 63 60L37 60C37 60 33 72 30 72C29 68 26 58 26 48Z" fill="#2d1d18" />
      <!-- Neck -->
      <rect x="44" y="52" width="12" height="15" rx="3" fill="#e8be9e" />
      <!-- Face -->
      <ellipse cx="50" cy="42" rx="14" ry="17" fill="#f5cfb3" />
      <!-- Hair front/part -->
      <path d="M36 34C38 27 45 23 50 24C55 23 62 27 64 34C64 34 58 30 50 31C42 30 36 34 36 34Z" fill="#3b2720" />
      <path d="M36 34C35 42 36 50 38 54C37 48 37 40 39 36" stroke="#2d1d18" stroke-width="2" stroke-linecap="round" />
      <path d="M64 34C65 42 64 50 62 54C63 48 63 40 61 36" stroke="#2d1d18" stroke-width="2" stroke-linecap="round" />
      <!-- Eyes & Eyebrows -->
      <ellipse cx="44.5" cy="41" rx="1.5" ry="2" fill="#2d1d18" />
      <ellipse cx="55.5" cy="41" rx="1.5" ry="2" fill="#2d1d18" />
      <path d="M42 37C44 36 47 37 47 37" stroke="#2d1d18" stroke-width="1.2" stroke-linecap="round" />
      <path d="M58 37C56 36 53 37 53 37" stroke="#2d1d18" stroke-width="1.2" stroke-linecap="round" />
      <!-- Smile -->
      <path d="M47 48C48 50 52 50 53 48" stroke="#c47a6c" stroke-width="1.4" stroke-linecap="round" />
      <!-- Inner scrub (Teal) -->
      <path d="M36 67L44 65L50 71L56 65L64 67L66 85H34L36 67Z" fill="#0d9488" />
      <!-- White Doctor Coat -->
      <path d="M34 67L22 84C22 84 26 98 50 98C74 98 78 84 78 84L66 67L58 75L50 82L42 75L34 67Z" fill="#f8fafc" />
      <path d="M42 75L34 67L30 84L40 92L46 79" fill="#e2e8f0" opacity="0.6" />
      <path d="M58 75L66 67L70 84L60 92L54 79" fill="#e2e8f0" opacity="0.6" />
      <!-- Stethoscope -->
      <path d="M40 68C39 74 41 84 45 87C47 88.5 49 88.5 50 88C52 87 52 82 52 82" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <path d="M60 68C61 74 59 84 55 87" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <circle cx="50" cy="88" r="3.5" fill="#94a3b8" stroke="#0284c7" stroke-width="1.5" />
    </svg>

    <!-- Male Doctor SVG -->
    <svg
      v-else
      viewBox="0 0 100 100"
      class="w-full h-full object-cover"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="50" fill="#132a42" />
      <!-- Hair background -->
      <path d="M32 36C32 24 40 18 50 18C60 18 68 24 68 36C68 39 67 43 67 43L33 43C33 43 32 39 32 36Z" fill="#3b2518" />
      <!-- Neck -->
      <rect x="44" y="52" width="12" height="15" rx="3" fill="#e2b492" />
      <!-- Face -->
      <path d="M36 38C36 32 42 30 50 30C58 30 64 32 64 38V50C64 57 58 62 50 62C42 62 36 57 36 50V38Z" fill="#f2c4a2" />
      <!-- Hair top volume -->
      <path d="M32 34C34 22 42 18 50 18C58 18 66 22 68 32C64 30 58 31 54 29C48 27 42 31 32 34Z" fill="#2a1a10" />
      <!-- Beard & Mustache -->
      <path d="M37 48C37 57 42 63 50 63C58 63 63 57 63 48C63 46 62 46 61 48C59 52 55 54 50 54C45 54 41 52 39 48C38 46 37 46 37 48Z" fill="#3b2518" />
      <path d="M43 49C46 51 54 51 57 49C55 51 45 51 43 49Z" fill="#2a1a10" />
      <!-- Eyes & Eyebrows -->
      <ellipse cx="43.5" cy="41" rx="1.5" ry="1.8" fill="#2a1a10" />
      <ellipse cx="56.5" cy="41" rx="1.5" ry="1.8" fill="#2a1a10" />
      <path d="M41 37C43 35.5 46 36 46 36" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round" />
      <path d="M59 37C57 35.5 54 36 54 36" stroke="#2a1a10" stroke-width="1.6" stroke-linecap="round" />
      <!-- Shirt (Light cyan) & Tie (Blue) -->
      <path d="M43 65L50 69L57 65L58 75L42 75L43 65Z" fill="#bae6fd" />
      <path d="M49 69L51 69L52 82L50 85L48 82L49 69Z" fill="#2563eb" />
      <!-- White Doctor Coat -->
      <path d="M34 65L22 83C22 83 26 98 50 98C74 98 78 83 78 83L66 65L58 73L50 80L42 73L34 65Z" fill="#f8fafc" />
      <path d="M42 73L34 65L30 83L40 91L46 77" fill="#e2e8f0" opacity="0.6" />
      <path d="M58 73L66 65L70 83L60 91L54 77" fill="#e2e8f0" opacity="0.6" />
      <!-- Stethoscope -->
      <path d="M40 66C39 72 41 82 45 85C47 86.5 49 86.5 50 86C52 85 52 80 52 80" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <path d="M60 66C61 72 59 82 55 85" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" fill="none" />
      <circle cx="50" cy="86" r="3.5" fill="#94a3b8" stroke="#0284c7" stroke-width="1.5" />
    </svg>
  </div>
</template>

