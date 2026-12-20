<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  decorative?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  decorative: false,
})

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-11 w-11 ring-2',
  md: 'h-13 w-13 sm:h-14 sm:w-14 ring-2',
  lg: 'h-48 w-48 sm:h-56 sm:w-56 ring-4',
  xl: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px] ring-4',
}
</script>

<template>
  <div class="relative inline-flex items-center justify-center">
    <div
      v-if="decorative"
      aria-hidden="true"
      class="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#F47920]/30 via-amber-400/15 to-slate-900/10 blur-xl dark:from-[#F47920]/35 dark:via-amber-500/20 dark:to-orange-500/10"
    />
    <div
      :class="[
        sizeClasses[props.size],
        'relative overflow-hidden rounded-full bg-white p-[1px] ring-[#F47920]/90 shadow-lg shadow-slate-900/15 transition-all duration-300 dark:bg-charcoal-950 dark:ring-amber-400/90 dark:shadow-[0_0_24px_rgba(244,121,32,0.28)]',
      ]"
    >
      <img
        src="/images/logo.jpg"
        alt="شعار شركة الغانم لنقل ورفع الأثاث"
        class="h-full w-full scale-[1.06] rounded-full object-cover object-center"
        loading="eager"
      />
    </div>
  </div>
</template>
