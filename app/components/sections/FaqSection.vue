<script setup>
import { ref } from 'vue'
import Image from '~/components/ui/Image.vue'
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  images: {
    type: Object,
    default: () => ({
      decorLeft: '/images/faq/decor-left.svg',
      decorRight: '/images/faq/decor-right.svg',
      arrowDown: '/images/faq/arrow-down.svg',
      arrowUp: '/images/faq/arrow-up.svg',
    }),
  },
})

const openState = ref({ 0: true })

function toggle(index) {
  openState.value = { ...openState.value, [index]: !openState.value[index] }
}

function isOpen(index) {
  return !!openState.value[index]
}

</script>

<template>
  <section id="faq" class="faq" aria-labelledby="faq-title">
    <Container wide class="faq__container">
      <div class="faq__inner">
        <div aria-hidden="true">
          <Image
            class="faq__decor faq__decor--left"
            :src="props.images.decorLeft"
            :width="1539"
            :height="1539"
          />
          <Image
            class="faq__decor faq__decor--right"
            :src="props.images.decorRight"
            :width="213"
            :height="468"
          />
        </div>

        <div class="faq__content-wrap">
          <Title id="faq-title" compact white>{{ props.title }}</Title>

          <div class="faq__accordion">
            <article
              v-for="(item, index) in props.items"
              :key="item.question"
              class="faq__item"
              :class="{ 'faq__item--open': isOpen(index) }"
            >
              <button
                :id="`faq-question-${index}`"
                class="faq__toggler"
                type="button"
                :aria-expanded="isOpen(index)"
                :aria-controls="`faq-content-${index}`"
                @click="toggle(index)"
              >
                <span class="faq__question">{{ item.question }}</span>
                <span class="faq__icon" aria-hidden="true">
                  <Image
                    :src="isOpen(index) ? props.images.arrowUp : props.images.arrowDown"
                    alt=""
                    :width="38"
                    :height="38"
                  />
                </span>
              </button>

              <div
                v-if="isOpen(index)"
                :id="`faq-content-${index}`"
                class="faq__answer"
                role="region"
                :aria-labelledby="`faq-question-${index}`"
              >
                <p v-if="typeof item.answer === 'string'">{{ item.answer }}</p>
                <p v-else>
                  <template v-for="(part, partIndex) in item.answer" :key="partIndex">
                    <a
                      v-if="part.href"
                      :href="part.href"
                      v-anchor
                      @click.stop
                      :target="part.href === '#map' ? null : '_blank'"
                      :rel="part.href === '#map' ? null : 'noopener noreferrer'"
                    >{{ part.text }}</a>
                    <template v-else>{{ part.text }}</template>
                  </template>
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.faq {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: $festival-blue-200;
  &__container {
    position: relative;
    z-index: 1;
    overflow: visible;
    @media (max-width: $laptop) {
      width: 100%;
      min-width: 0;
      max-width: 100%;
      padding: 0 4rem;
      box-sizing: border-box;
    }
    @media (max-width: $tablet) {
      padding: 0 2.8rem;
    }
    @media (max-width: $mobile) {
      padding: 0 2rem;
    }
  }
  &__inner {
    position: relative;
    padding: 9.6rem 0 12rem;
    border-top: 0.1rem solid $festival-blue-200;
    @media (max-width: $tablet) {
      padding: 9rem 0 11rem;
    }
    @media (max-width: $mobile) {
      padding: 7rem 0 9rem;
    }
  }
  &__content-wrap {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 4.4rem;
    @media (max-width: $tablet) {
      gap: 4rem;
    }
    @media (max-width: $mobile) {
      gap: 3.2rem;
    }
  }
  &__accordion {
    padding: 0.4rem 4rem;
    border: 0.1rem solid rgba($white, 0.28);
    border-radius: 2rem;
    background: $blue-50;
    @media (max-width: $tablet) {
      padding: 0.4rem 2.8rem;
    }
    @media (max-width: $mobile) {
      padding: 0.4rem 1.8rem;
      border-radius: 1.6rem;
    }
  }
  &__item {
    border-bottom: 0.1rem solid rgba($white, 0.28);
    &:last-child {
      border-bottom: 0;
    }
  }
  &__toggler {
    position: relative;
    display: flex;
    width: 100%;
    min-height: 8.6rem;
    align-items: center;
    box-sizing: border-box;
    padding: 2.4rem 5.8rem 2.4rem 0;
    border: 0;
    background: transparent;
    color: $festival-blue-200;
    cursor: pointer;
    text-align: left;
    &:focus-visible {
      outline: 0.2rem solid $festival-blue-200;
      outline-offset: 0.2rem;
    }
    @media (max-width: $tablet) {
      min-height: 7.8rem;
      padding: 2rem 5.8rem 2rem 0;
    }
    @media (max-width: $mobile) {
      min-height: 6.8rem;
      padding: 1.8rem 4.4rem 1.8rem 0;
    }
  }
  &__question {
    display: block;
    flex: 1 1 auto;
    max-width: 69rem;
    font-family: $finlandica-text;
    font-size: 2.4rem;
    font-weight: 600;
    letter-spacing: -0.026rem;
    line-height: 1.05;
    @media (max-width: $tablet) {
      font-size: 2rem;
    }
    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }
  &__icon {
    position: absolute;
    top: 50%;
    right: 0;
    display: inline-flex;
    width: 3.8rem;
    height: 3.8rem;
    align-items: center;
    justify-content: center;
    transform: translateY(-50%);
    img {
      display: block;
      width: 3.8rem;
      height: 3.8rem;
    }
  }
  &__answer {
    position: relative;
    z-index: 1;
    padding: 0 0 2rem;
    color: $blue-900;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-weight: 500;
    line-height: 1.3;
    margin-top: -2rem;
    padding-right: 27rem;
    p {
      margin: 0;
    }
    a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2rem;
    }

    @media (max-width: $tablet) {
      padding-right: 5rem;
    }
    @media (max-width: $mobile) {
      margin-top: -1.4rem;
      padding-bottom: 1.8rem;
      font-size: 1.6rem;
      padding-right: 0;
    }
  }
  &__decor {
    position: absolute;
    z-index: 0;
    max-width: none;
    height: auto;
    pointer-events: none;
    user-select: none;

    &--left {
      right: calc(50% + 21.5rem);
      bottom: -102.9rem;
      width: 153.9rem;

      @media (max-width: $tablet) {
        right: calc(50% + 10rem);
      }
    }

    &--right {
      top: 3.9rem;
      left: calc(50% + 49.3rem);
      width: 21.3rem;

      @media (max-width: $tablet) {
        left: calc(50% + 24rem);
      }

      @media (max-width: $mobile) {
        left: calc(50% + 10rem);
      }
    }
  }
  &__icon,
    &__icon img {
    @media (max-width: $mobile) {
      width: 3.2rem;
      height: 3.2rem;
    }
  }
}
</style>
