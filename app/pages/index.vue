<script setup>
import { computed } from 'vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import BogatyrSection from '~/components/sections/BogatyrSection.vue'
import HeroSection from '~/components/sections/HeroSection.vue'
import LocationsSection from '~/components/sections/LocationsSection.vue'
import MapSection from '~/components/sections/MapSection.vue'
import MoreSection from '~/components/sections/MoreSection.vue'
import OrganizersSection from '~/components/sections/OrganizersSection.vue'
import RelaySection from '~/components/sections/RelaySection.vue'
import StageProgramSection from '~/components/sections/StageProgramSection.vue'
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const pageData = computed(() => localeData.value.pages.index)
</script>
<template>
  <main>
    <HeroSection :hero="pageData.hero" />
    <AboutSection :about="pageData.about" />
    <MapSection :map="pageData.map" />
    <StageProgramSection :program="pageData.stageProgram" />
    <LocationsSection :locations="pageData.locations" />
    <BogatyrSection :bogatyr="pageData.bogatyr" />
    <RelaySection :relay="pageData.relay" />
    <MoreSection :more="pageData.more" />
    <OrganizersSection v-bind="pageData.organizers" />
    <FaqSection v-bind="pageData.faq" />
  </main>
</template>

