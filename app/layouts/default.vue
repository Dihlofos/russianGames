<script setup>
import { useLocaleData } from '~/composables/useLocale'
import { useModalProvider } from '~/composables/useModal'
import DirectionModal from '~/components/shared/DirectionModal.vue'

useModalProvider()

const localeData = useLocaleData()
const common = computed(() => localeData.value.common)
</script>

<template>
  <div class="page">
    <Header :navigation="common.navigation" :ui="common.ui" :hero="localeData.pages.index.hero" />
    <slot />
    <Footer :footer-data="common.footer" :docs="common.docs" />
    <CookieModal :ui="common.ui" :privacy-policy="common.docs.privacyPolicy" />
    <DirectionModal />
  </div>
</template>

<style lang="scss">
.page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow: hidden;
}

// Ensure content pushes footer down
main {
  flex: 1;
}
</style>
