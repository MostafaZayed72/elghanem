<script setup lang="ts">
import { businessInfo } from '~/data/business'

const config = useRuntimeConfig()
const requestUrl = useRequestURL()
const siteOrigin = requestUrl.origin || config.public.siteUrl
const canonicalUrl = `${siteOrigin}/`
const ogImageUrl = `${siteOrigin}/images/elghanem-logo.svg`

useSeoMeta({
  title: `${businessInfo.name} | لنقل ورفع الأثاث`,
  description: businessInfo.tagline,
  keywords:
    'نقل اثاث, رفع اثاث, ونش رفع اثاث, ونش هيدروليك, نقل عفش الاسكندرية, فك وتركيب اثاث, تغليف الاثاث, شركة الغانم لنقل ورفع الأثاث',
  ogSiteName: businessInfo.fullName,
  ogLocale: 'ar_AR',
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogTitle: `${businessInfo.name} | لنقل ورفع الأثاث`,
  ogDescription: businessInfo.tagline,
  ogImage: ogImageUrl,
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  ogImageAlt: businessInfo.fullName,
  twitterCard: 'summary_large_image',
  twitterTitle: `${businessInfo.name} | لنقل ورفع الأثاث`,
  twitterDescription: businessInfo.tagline,
  twitterImage: ogImageUrl,
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MovingCompany',
        name: businessInfo.fullName,
        description: businessInfo.tagline,
        url: canonicalUrl,
        logo: ogImageUrl,
        image: ogImageUrl,
        telephone: businessInfo.phones.map((p) => p.tel.replace('tel:', '')),
        address: {
          '@type': 'PostalAddress',
          streetAddress: businessInfo.address,
          addressLocality: 'الإسكندرية',
          addressCountry: 'EG',
        },
        areaServed: {
          '@type': 'City',
          name: 'الإسكندرية',
        },
        openingHours: 'Mo-Su 00:00-23:59',
      }),
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <ServicesSection />
    <GallerySection />
    <WhyUsSection />
    <ProcessSection />
    <TestimonialsSection />
    <ArticlesSection />
    <ContactSection />
  </div>
</template>
