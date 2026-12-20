<script setup lang="ts">
import { businessInfo } from '~/data/business'
</script>

<template>
  <section id="process" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-orange-500/10 px-4 py-1 text-sm font-semibold text-orange-600 dark:text-orange-400"
        >
          آلية العمل
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          عملية النقل بالكامل تتم في يوم واحد
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          خطوات منظمة تضمن لك راحة البال من لحظة الاتصال حتى استلام المنزل مرتباً.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="(item, index) in businessInfo.processSteps"
          :key="item.step"
          class="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div class="flex items-center justify-between">
            <span
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F47920] text-base font-bold text-white shadow-sm shadow-[#F47920]/25"
            >
              {{ item.step }}
            </span>
            <span class="h-px flex-1 bg-slate-200 mr-4 dark:bg-slate-800" />
          </div>
          <h3 class="mt-5 text-lg font-bold text-slate-900 dark:text-white">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
