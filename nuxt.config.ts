import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/color-mode'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.elghanm.com',
    },
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
      title: 'شركة الغانم | لنقل ورفع الأثاث',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'شركة الغانم لنقل ورفع الأثاث - نقل ورفع الأثاث باحتراف وأمان، سيارات مغلقة مجهزة، أوناش هيدروليك، فك وتركيب، وتغليف شامل في الإسكندرية وجميع المحافظات.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/images/elghanem-logo.svg' },
      ],
    },
  },
})
