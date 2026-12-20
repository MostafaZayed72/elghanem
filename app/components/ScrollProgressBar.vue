<script setup lang="ts">
const progress = ref(0)

function updateProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const docHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight
  progress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
  >
    <div
      class="h-full bg-gradient-to-l from-[#ff8c38] via-[#F47920] to-orange-300 shadow-[0_0_10px_rgba(244,121,32,0.6)] transition-[width] duration-75 ease-out"
      :style="{ width: `${progress}%` }"
    />
  </div>
</template>
