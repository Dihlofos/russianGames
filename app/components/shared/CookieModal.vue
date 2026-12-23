<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'

const props = defineProps({
  ui: { type: Object, required: true },
  privacyPolicy: { type: Object, required: true },
})
const STORAGE_KEY = 'cookie-modal-shown'

const isVisible = ref(false)
const messageParts = computed(() => props.ui.cookieMessage.split('{policyLink}'))

onMounted(() => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    isVisible.value = true
  }
})

function accept() {
  isVisible.value = false
  localStorage.setItem(STORAGE_KEY, 'true')
}
</script>

<template>
  <div v-show="isVisible" class="cookie-modal">
    <p class="cookie-modal__text">{{ messageParts[0] }}<a
      class="cookie-modal__link"
      :href="privacyPolicy.href"
      target="_blank"
      rel="noopener noreferrer"
    >{{ privacyPolicy.cookieLinkLabel }}</a>{{ messageParts[1] }}</p>

    <button class="cookie-modal__close" type="button" @click="accept">
      {{ ui.cookieAccept }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.cookie-modal {
  --cookie-modal-gutter: max(3rem, calc((100% - 120rem) / 2));

  position: fixed;
  right: var(--cookie-modal-gutter);
  bottom: 3.9rem;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  width: min(39.4rem, calc(100% - 2 * var(--cookie-modal-gutter)));
  padding: 1.4rem 1.6rem;
  background-color: $white;
  border-radius: 1rem;
  box-shadow: 0 0.4rem 0.4rem rgba($black, 0.16);

  @media (max-width: $laptop) {
    --cookie-modal-gutter: 4.5rem;
  }

  @media (max-width: $tablet) {
    --cookie-modal-gutter: 2.4rem;
  }

  @media (max-width: $mobile) {
    --cookie-modal-gutter: 2rem;
    bottom: 2rem;
  }

  &__close {
    flex: none;
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 5.2rem;
    min-height: 3.2rem;
    padding: 0 1.6rem;
    border: none;
    border-radius: 3rem;
    background-color: $festival-red-100;
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.1;
    cursor: pointer;

    @media (max-width: $mobile) {
      min-height: 4.4rem;
    }
  }

  &__text {
    flex: 1;
    min-width: 0;
    margin: 0;
    color: $festival-blue-300;
    font-family: $finlandica-text;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.27;
    overflow-wrap: break-word;

    @media (max-width: $mobile) {
      font-size: 1.4rem;
    }
  }

  &__link {
    color: inherit;
    text-decoration: none;
  }

  &__link:is(:hover, :focus-visible) {
    text-decoration: underline;
  }
}
</style>
