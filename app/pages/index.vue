<script setup>
import { computed } from 'vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import MapSection from '~/components/sections/MapSection.vue'
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const pageData = computed(() => localeData.value.pages.index)
</script>
<template>
  <main>
    <HeroSection :hero="pageData.hero" />
    <AboutSection :about="pageData.about" />
    <MapSection :map="pageData.map" />
    <PartnersSection v-bind="pageData.partners" />
    <FaqSection v-bind="pageData.faq" />
  </main>
</template>

