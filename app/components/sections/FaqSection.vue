<script setup>
import { ref } from 'vue'
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  images: {
    type: Object,
    default: () => ({
      decorLeft: '/images/faq/decor-left.png',
      decorRight: '/images/faq/decor-right.png',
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
    <div class="faq__art" aria-hidden="true">
      <Image class="faq__decor faq__decor--left" :src="props.images.decorLeft" width="1069" height="753" />
      <Image class="faq__decor faq__decor--right" :src="props.images.decorRight" width="1244" height="1318" />
    </div>

    <Container wide class="faq__container">
      <div class="faq__inner">
        <div class="faq__content-wrap">
          <h2 id="faq-title" class="faq__title">{{ props.title }}</h2>

          <div class="faq__accordion">
            <article
              v-for="(item, index) in props.items"
              :key="item.question"
              class="faq__item"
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
                <p v-if="!item.answer || typeof item.answer === 'string'">{{ item.answer || 'Ответ уточняется.' }}</p>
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
  z-index: 1;
  background: $festival-red-200;

  &__art {
    position: absolute;
    inset: 0;
    clip-path: inset(-30.8rem 0 0);
    pointer-events: none;
  }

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
    padding: 10rem 0;
    @media (max-width: $tablet) {
      padding: 9rem 0 11rem;
    }
    @media (max-width: $mobile) {
      padding: 7rem 0 9rem;
    }
  }
  &__content-wrap {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 4.4rem;
    max-width: 99.6rem;
    margin-inline: auto;
    @media (max-width: $tablet) {
      gap: 4rem;
    }
    @media (max-width: $mobile) {
      gap: 3.2rem;
    }
  }
  &__title {
    margin: 0;
    color: $white;
    font: 900 4rem/1.1 $xmind;
    text-transform: uppercase;

    @media (max-width: $mobile) {
      font-size: 3.2rem;
    }
  }
  &__accordion {
    padding: 0.4rem 4rem;
    border-radius: 1.2rem;
    background: $white;
    @media (max-width: $tablet) {
      padding: 0.4rem 2.8rem;
    }
    @media (max-width: $mobile) {
      padding: 0.4rem 1.8rem;
    }
  }
  &__item {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 2.4rem 0;

    &:not(:last-child)::after {
      position: absolute;
      inset: auto 0 0;
      height: 0.1rem;
      background: $festival-blue-100;
      content: '';
    }

    @media (max-width: $tablet) {
      padding-block: 2rem;
    }

    @media (max-width: $mobile) {
      padding-block: 1.8rem;
    }
  }
  &__toggler {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 0;
    border: 0;
    background: transparent;
    color: $festival-blue-200;
    cursor: pointer;
    text-align: left;
    &:focus-visible {
      outline: 0.2rem solid $festival-blue-200;
      outline-offset: 0.2rem;
    }
  }
  &__question {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 69rem;
    font-family: $finlandica-text;
    font-size: 2.4rem;
    font-weight: 600;
    letter-spacing: -0.026rem;
    line-height: 2.5rem;
    overflow-wrap: anywhere;
    @media (max-width: $tablet) {
      font-size: 2rem;
      line-height: 1.1;
    }
    @media (max-width: $mobile) {
      font-size: 1.8rem;
    }
  }
  &__icon {
    display: inline-flex;
    flex-shrink: 0;
    width: 3.8rem;
    height: 3.8rem;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: $yellow-200;

    @media (max-width: $mobile) {
      width: 3.2rem;
      height: 3.2rem;
    }
  }
  &__icon img {
    display: block;
    width: 100%;
    height: 100%;
  }
  &__answer {
    max-width: 80rem;
    color: $ink;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    font-weight: 500;
    line-height: 1.3;
    p {
      margin: 0;
    }
    a {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 0.2rem;
    }
  }
  &__decor {
    position: absolute;
    max-width: none;
    height: auto;
    user-select: none;
  }

  &__decor--left {
    bottom: 0;
    left: calc(50% - 112.6rem);
    width: 106.9rem;

    @media (max-width: $tablet) {
      left: -7rem;
      width: min(65rem, 88%);
    }

    @media (max-width: $mobile) {
      width: min(40rem, 95%);
    }
  }

  &__decor--right {
    top: -30.8rem;
    left: calc(50% + 14.2rem);
    width: 124.4rem;

    @media (max-width: $tablet) {
      top: -18rem;
      right: -17rem;
      left: auto;
      width: min(82rem, 90%);
    }

    @media (max-width: $mobile) {
      top: -8rem;
      right: -16rem;
      width: min(62rem, 108%);
      opacity: 0.65;
    }
  }
}
</style>
