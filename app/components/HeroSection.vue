<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section
    id="hero"
    class="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden bg-charcoal-950 py-14 sm:py-20"
  >
    <!-- Full-bleed Background Video (Responsive for Mobile & Desktop) -->
    <video
      autoplay
      loop
      muted
      playsinline
      preload="metadata"
      poster="/images/hero-poster.jpg"
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
    >
      <source src="/videos/hero-moving.mp4" type="video/mp4" />
    </video>

    <!-- Adaptive Contrast Overlay -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal-950/90 via-charcoal-950/75 to-charcoal-950/95 lg:bg-gradient-to-l lg:from-charcoal-950/92 lg:via-charcoal-950/78 lg:to-charcoal-950/60"
    />

    <!-- Subtle Orange Brand Ambient Glow -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#F47920]/20 blur-3xl"
    />

    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <!-- Text Content -->
        <div class="text-center lg:col-span-7 lg:text-right" data-aos="fade-up">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-[#F47920]/45 bg-[#F47920]/15 px-4 py-1.5 text-xs font-semibold text-orange-300 backdrop-blur-sm sm:text-sm"
          >
            <span class="h-2 w-2 animate-pulse rounded-full bg-[#F47920]" />
            <span>{{ businessInfo.area }} • {{ businessInfo.availability }}</span>
          </div>

          <h1
            class="mt-6 text-3xl font-bold leading-snug text-white sm:text-5xl sm:leading-tight"
          >
            {{ businessInfo.name }}
            <span class="block text-[#F47920]">
              {{ businessInfo.subtitle }}
            </span>
          </h1>

          <p class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg lg:mx-0">
            {{ businessInfo.tagline }}
          </p>

          <!-- Address Pill -->
          <div class="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-slate-200 backdrop-blur-sm sm:text-sm">
            <span class="text-[#F47920]">📍</span>
            <span>{{ businessInfo.address }}</span>
          </div>

          <!-- CTAs -->
          <div class="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              :href="businessInfo.phones[0].tel"
              class="inline-flex items-center gap-2.5 rounded-2xl bg-[#F47920] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#F47920]/30 transition hover:-translate-y-0.5 hover:bg-[#ff8c38]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
              <span>اتصل الآن</span>
              <span dir="ltr" class="font-bold">{{ businessInfo.phones[0].display }}</span>
            </a>

            <a
              :href="businessInfo.phones[0].whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500/20"
            >
              <WhatsappIcon class="h-5 w-5 text-[#25D366]" />
              <span>تواصل عبر واتساب</span>
            </a>
          </div>

          <!-- Highlights Strip -->
          <div class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div
              v-for="item in businessInfo.highlights"
              :key="item.label"
              class="rounded-2xl border border-white/15 bg-white/10 p-3.5 text-center backdrop-blur-md"
            >
              <div class="text-base font-bold text-[#F47920] sm:text-lg">
                {{ item.value }}
              </div>
              <div class="mt-0.5 text-xs text-slate-200">
                {{ item.label }}
              </div>
            </div>
          </div>
        </div>

        <!-- Circular Emblem Showcase -->
        <div
          class="flex flex-col items-center justify-center lg:col-span-5"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div class="relative flex items-center justify-center p-4">
            <BrandLogo size="xl" decorative />

            <!-- Floating badge 1 -->
            <div
              class="absolute -bottom-1 right-0 rounded-2xl border border-[#F47920]/30 bg-charcoal-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:right-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-[#F47920]/20 text-[#F47920]">
                  ✓
                </span>
                <div class="text-right">
                  <div class="text-xs font-bold text-white">أوناش هيدروليك</div>
                  <div class="text-[11px] text-slate-300">لجميع الأدوار المرتفعة</div>
                </div>
              </div>
            </div>

            <!-- Floating badge 2 -->
            <div
              class="absolute -top-1 left-0 rounded-2xl border border-white/15 bg-charcoal-950/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:left-2"
            >
              <div class="flex items-center gap-2">
                <span class="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-400">
                  ★
                </span>
                <div class="text-right">
                  <div class="text-xs font-bold text-white">سيارات مغلقة</div>
                  <div class="text-[11px] text-slate-300">حماية كاملة للأثاث</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
