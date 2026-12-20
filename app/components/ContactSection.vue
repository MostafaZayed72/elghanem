<script setup lang="ts">
import { businessInfo } from '~/data/business'

const form = reactive({
  name: '',
  phone: '',
  service: 'نقل أثاث شامل (فك وتغليف ورفع)',
  location: '',
  notes: '',
})

const serviceOptions = [
  'نقل أثاث شامل (فك وتغليف ورفع)',
  'رفع أو تنزيل بالونش الهيدروليك فقط',
  'فك وتركيب غرف ومطابخ وتكييفات',
  'تغليف الصيني والزجاج والتحف',
  'نقل مكاتب وشركات أو نقل بين المحافظات',
]

function submitToWhatsapp() {
  const lines = [
    `السلام عليكم، أريد الاستفسار / الحجز من موقع ${businessInfo.fullName}:`,
    form.name ? `• الاسم: ${form.name}` : '',
    form.phone ? `• رقم الهاتف: ${form.phone}` : '',
    `• نوع الخدمة: ${form.service}`,
    form.location ? `• المنطقة / المسار: ${form.location}` : '',
    form.notes ? `• تفاصيل إضافية: ${form.notes}` : '',
  ].filter(Boolean)

  const message = encodeURIComponent(lines.join('\n'))
  window.open(`${businessInfo.phones[0].whatsapp}?text=${message}`, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <section
    id="contact"
    class="border-t border-slate-200/70 bg-slate-100/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-charcoal-900/50"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center" data-aos="fade-up">
        <span
          class="inline-block rounded-full bg-orange-500/10 px-4 py-1 text-sm font-semibold text-orange-600 dark:text-orange-400"
        >
          تواصل وحجز فوري
        </span>
        <h2 class="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          مقرنا في خدمتكم — تنورونا في أي وقت
        </h2>
        <p class="mt-3 text-base text-slate-600 dark:text-slate-400">
          {{ businessInfo.address }} • متاحون للرد على اتصالاتكم واستفساراتكم يومياً.
        </p>
      </div>

      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <!-- Direct Contact Cards -->
        <div class="space-y-4 lg:col-span-5" data-aos="fade-up">
          <!-- Address Banner Card -->
          <div
            class="rounded-3xl border border-[#F47920]/40 bg-charcoal-950 p-6 text-white shadow-md"
          >
            <div class="text-xs font-semibold text-[#F47920]">
              عنوان المقر الرئيسي
            </div>
            <div class="mt-1.5 text-base font-bold leading-relaxed">
              {{ businessInfo.address }}
            </div>
            <div dir="ltr" class="mt-2 text-right text-xs font-medium text-slate-300">
              {{ businessInfo.website }}
            </div>
          </div>

          <!-- Primary 2 Hotlines -->
          <div
            v-for="phone in businessInfo.phones.slice(0, 2)"
            :key="phone.display"
            class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div class="text-xs font-semibold text-orange-600 dark:text-orange-400">
              {{ phone.label }}
            </div>
            <div
              dir="ltr"
              class="mt-1 text-right text-2xl font-bold tracking-wide text-slate-900 dark:text-white"
            >
              {{ phone.display }}
            </div>
            <div class="mt-3.5 flex flex-wrap gap-3">
              <a
                :href="phone.tel"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F47920] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#ff8c38]"
              >
                اتصال مباشر
              </a>
              <a
                v-if="phone.whatsapp"
                :href="phone.whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                واتساب
              </a>
            </div>
          </div>

          <!-- All Additional Numbers Grid -->
          <div
            class="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
          >
            <div class="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              أرقام خدمة العملاء والأرضي
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              <a
                v-for="phone in businessInfo.phones.slice(2)"
                :key="phone.display"
                :href="phone.tel"
                dir="ltr"
                class="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-800 transition hover:border-[#F47920] hover:text-[#F47920] dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-[#F47920] dark:hover:text-[#F47920]"
              >
                {{ phone.display }}
              </a>
            </div>
          </div>
        </div>

        <!-- Quick Quote Form -->
        <div
          class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/80"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          <h3 class="text-xl font-bold text-slate-900 dark:text-white">
            نموذج طلب نقل أو استفسار سريع
          </h3>
          <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
            املأ البيانات وسيتم توجيه رسالتك مباشرة إلى واتساب شركة الغانم للرد الفوري.
          </p>

          <form class="mt-6 grid gap-4 sm:grid-cols-2" @submit.prevent="submitToWhatsapp">
            <div>
              <label for="customer-name" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                الاسم
              </label>
              <input
                id="customer-name"
                v-model="form.name"
                type="text"
                placeholder="مثال: أحمد محمد"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label for="customer-phone" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                رقم الهاتف
              </label>
              <input
                id="customer-phone"
                v-model="form.phone"
                type="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-right text-sm text-slate-900 outline-none transition focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="service-type" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                نوع الخدمة المطلوبة
              </label>
              <select
                id="service-type"
                v-model="form.service"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                <option v-for="option in serviceOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label for="location" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                المنطقة / عنوان النقل (من وإلى)
              </label>
              <input
                id="location"
                v-model="form.location"
                type="text"
                placeholder="مثال: من سيدي بشر إلى سموحة - الإسكندرية"
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="notes" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                تفاصيل إضافية (رقم الدور، عدد الغرف، هل يوجد ونش)
              </label>
              <textarea
                id="notes"
                v-model="form.notes"
                rows="3"
                placeholder="اكتب أي تفاصيل تساعدنا في تجهيز العرض المناسب..."
                class="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#F47920] focus:ring-2 focus:ring-[#F47920]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div class="sm:col-span-2">
              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47920] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-[#F47920]/25 transition hover:bg-[#ff8c38]"
              >
                <span>إرسال الطلب عبر واتساب الآن</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
