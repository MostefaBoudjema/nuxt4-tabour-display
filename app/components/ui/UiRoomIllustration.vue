<template>
  <div class="w-full h-full flex items-center justify-center p-1">
    <svg
      viewBox="0 0 80 60"
      class="w-full h-full object-contain"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Background wall frame / chart -->
      <rect x="25" y="6" width="18" height="20" rx="2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" />
      <line x1="29" y1="12" x2="39" y2="12" stroke="#64748b" stroke-width="1.5" stroke-linecap="round" />
      <line x1="29" y1="16" x2="37" y2="16" stroke="#0ea5e9" stroke-width="1.5" stroke-linecap="round" />
      <line x1="29" y1="20" x2="35" y2="20" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />

      <!-- Floor shadow -->
      <ellipse cx="40" cy="54" rx="32" ry="3.5" fill="#0f172a" opacity="0.3" />

      <!-- Bed legs & frame -->
      <line x1="18" y1="36" x2="18" y2="52" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
      <line x1="62" y1="36" x2="62" y2="52" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
      <line x1="18" y1="46" x2="62" y2="46" stroke="#475569" stroke-width="2" stroke-linecap="round" />

      <!-- Bed Base & Mattress (Teal / Cyan) -->
      <!-- Flat body section -->
      <path d="M26 34H66C67.1 34 68 34.9 68 36V39C68 40.1 67.1 41 66 41H26C24.9 41 24 40.1 24 39V36C24 34.9 24.9 34 26 34Z" fill="#14b8a6" />
      <!-- Elevated headrest -->
      <path d="M14 26L27 34L25 41L12 33C11.5 32.7 11.2 32.1 11.2 31.5C11.2 29.5 12.5 27 14 26Z" fill="#0d9488" />

      <!-- Pillow -->
      <ellipse cx="18" cy="28" rx="5" ry="3.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" transform="rotate(28 18 28)" />

      <!-- Paper roll line -->
      <line x1="24" y1="36" x2="66" y2="36" stroke="#f1f5f9" stroke-width="1.5" stroke-dasharray="3 2" />
    </svg>
  </div>
</template>

