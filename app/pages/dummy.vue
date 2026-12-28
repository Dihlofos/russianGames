<script setup>
import Dummy from '~/components/shared/Dummy.vue'
import { useLocaleData } from '~/composables/useLocale'

definePageMeta({ layout: 'dummy' })

const localeData = useLocaleData()
const dummy = computed(() => localeData.value.pages.dummy)

useHead(() => ({
  title: dummy.value.title,
  titleTemplate: '%s',
}))
</script>

<template>
  <Dummy :dummy="dummy" />
</template>
