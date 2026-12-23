<script setup>
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
const common = computed(() => localeData.value.common)
</script>

<template>
  <main class="dummy-layout">
    <slot />
    <CookieModal :ui="common.ui" :privacy-policy="common.docs.privacyPolicy" />
  </main>
</template>

<style lang="scss" scoped>
.dummy-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}
</style>
