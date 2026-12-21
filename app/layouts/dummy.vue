<script setup>
import { useLocaleData } from '~/composables/useLocale'

const localeData = useLocaleData()
</script>

<template>
  <main class="dummy-layout">
    <slot />
    <CookieModal :ui="localeData.common.ui" />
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
