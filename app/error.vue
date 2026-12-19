<script setup>
import NuxtErrorPage from '#app/components/nuxt-error-page.vue'

const { error } = defineProps({
  error: {
    type: Object,
    required: true,
  },
})

const isNotFound = computed(() => Number(error.statusCode) === 404)
const home = useRuntimeConfig().app.baseURL

useHead(() => isNotFound.value ? {
  title: '404 — Страница не найдена',
  htmlAttrs: { lang: 'ru' },
} : {})
</script>

<template>
  <main v-if="isNotFound" class="not-found">
    <div class="not-found__content">
      <h1 class="not-found__code">404</h1>
      <p class="not-found__description">Страница не найдена</p>
      <a class="not-found__home" :href="home">Вернуться на главную</a>
    </div>
  </main>
  <NuxtErrorPage v-else :error="error" />
</template>

<style scoped lang="scss">
.not-found {
  display: grid;
  min-height: 100vh;
  overflow: hidden;
  place-items: center;
  background: $white;
  color: $blue-900;
  font-family: $finlandica-text;
  color-scheme: light dark;

  @media (prefers-color-scheme: dark) {
    background: $blue-900;
    color: $white;
  }
}

.not-found::before {
  position: fixed;
  inset: auto 0 -30vh;
  height: 40vh;
  background: linear-gradient(45deg, $blue-50, $festival-blue-100 50%, $festival-blue-200);
  filter: blur(20vh);
  pointer-events: none;
  content: '';
}

.not-found__content {
  position: relative;
  width: 100%;
  max-width: 58.4rem;
  padding: 3.2rem;
  text-align: center;
}

.not-found__code {
  margin: 0 0 3.2rem;
  font-family: $xmind;
  font-size: 9.6rem;
  font-weight: 700;
  line-height: 1;
}

.not-found__description {
  margin: 0 0 6.4rem;
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.25;

  @media (min-width: 40rem) {
    font-size: 3.6rem;
  }
}

.not-found__home {
  display: inline-block;
  padding: 0.8rem 1.6rem;
  border: 0.2rem solid $festival-blue-200;
  border-radius: 0.8rem;
  background: rgba($white, 0.3);
  color: inherit;
  font-size: 1.6rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  transition: border-color 0.2s ease;

  @media (min-width: 40rem) {
    padding: 1.2rem 2.4rem;
    font-size: 2rem;
  }

  @media (prefers-color-scheme: dark) {
    border-color: $festival-blue-100;
    background: rgba($blue-900, 0.3);
  }
}

.not-found__home:hover,
.not-found__home:focus-visible {
  border-color: $blue-900;

  @media (prefers-color-scheme: dark) {
    border-color: $white;
  }
}
</style>
