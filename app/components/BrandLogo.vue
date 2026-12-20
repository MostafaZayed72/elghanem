<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  decorative: false,
})

const isEmblem = computed(() => props.size === 'lg' || props.size === 'xl')

const pillSizes: Record<'sm' | 'md', string> = {
  sm: 'h-10 w-auto',
  md: 'h-12 sm:h-13 w-auto',
}

const emblemSizes: Record<'lg' | 'xl', string> = {
  lg: 'h-52 w-52 sm:h-60 sm:w-60',
  xl: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]',
}
</script>

<template>
  <div class="relative inline-flex items-center justify-center">
    <div
      v-if="decorative"
      aria-hidden="true"
      class="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#F47920]/30 via-[#F47920]/10 to-white/5 blur-2xl"
    />

    <!-- Compact Header/Footer Pill Logo (matches attached brand badge) -->
    <img
      v-if="!isEmblem"
      src="/images/elghanem-logo.svg"
      alt="شعار شركة الغانم لنقل ورفع الأثاث"
      :class="[
        pillSizes[props.size as 'sm' | 'md'],
        'relative rounded-xl shadow-md shadow-black/20 transition-transform duration-300 hover:scale-[1.02]',
      ]"
      loading="eager"
    />

    <!-- Hero Circular Emblem Showcase -->
    <div
      v-else
      :class="[
        emblemSizes[props.size as 'lg' | 'xl'],
        'relative flex flex-col items-center justify-center rounded-full border-4 border-[#F47920] bg-[#121214] p-6 text-center shadow-2xl shadow-[#F47920]/20 ring-4 ring-[#F47920]/20',
      ]"
    >
      <div class="flex flex-col items-center justify-center">
        <!-- Truck Icon -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 130 68"
          fill="none"
          class="h-16 w-32 sm:h-20 sm:w-40"
          aria-hidden="true"
        >
          <!-- Speed lines -->
          <rect x="6" y="18" width="22" height="5" rx="2.5" fill="#F47920" />
          <rect x="0" y="30" width="28" height="5" rx="2.5" fill="#F47920" />
          <rect x="8" y="42" width="20" height="5" rx="2.5" fill="#F47920" />
          <!-- Cab -->
          <path d="M38 28C38 23.5817 41.5817 20 46 20H62V52H32V39L38 28Z" fill="#F47920" />
          <path d="M40 28L44 23H57V34H36L40 28Z" fill="#121214" />
          <!-- Cargo Box -->
          <rect x="66" y="8" width="58" height="44" rx="5" fill="#F47920" />
          <!-- Wheels -->
          <circle cx="46" cy="54" r="8.5" fill="#121214" stroke="#FFFFFF" stroke-width="3" />
          <circle cx="46" cy="54" r="2.5" fill="#F47920" />
          <circle cx="105" cy="54" r="8.5" fill="#121214" stroke="#FFFFFF" stroke-width="3" />
          <circle cx="105" cy="54" r="2.5" fill="#F47920" />
        </svg>

        <div class="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          الغانم
        </div>
        <div class="mt-1.5 rounded-full bg-[#F47920]/15 px-4 py-1 text-xs font-bold text-[#F47920] sm:text-sm">
          لنقل ورفع الأثاث
        </div>
        <div dir="ltr" class="mt-2 text-[11px] font-medium tracking-wider text-slate-400">
          www.elghanm.com
        </div>
      </div>
    </div>
  </div>
</template>
