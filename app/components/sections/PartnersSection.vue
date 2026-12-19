<script setup>
import Logos from '~/components/shared/Logos.vue'
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

const props = defineProps({
  title: { type: String, required: true },
  organizersTitle: { type: String, required: true },
  organizers: { type: Array, required: true },
  logos: { type: Array, required: true },
})

const partnerTiles = computed(() =>
  Array.from({ length: Math.max(3, props.logos.length) }, (_, index) => props.logos[index])
)
</script>

<template>
  <section id="partners" class="partners" aria-labelledby="partners-title">
    <div class="partners__art" aria-hidden="true">
      <Image class="partners__stars-left" src="/images/partners/stars-left.png" width="555" height="599" />
      <Image class="partners__stars-right" src="/images/partners/stars-right.png" width="381" height="313" />
    </div>

    <Container wide class="partners__content">
      <h2 class="partners__title">{{ organizersTitle }}</h2>
      <Logos :items="organizers" tiled />

      <h2 id="partners-title" class="partners__title partners__title--second">{{ title }}</h2>
      <ul class="partners__list" role="list" :aria-hidden="logos.length ? undefined : true">
        <li
          v-for="(logo, index) in partnerTiles"
          :key="logo?.src ?? index"
          class="partners__tile"
          :aria-hidden="logo ? undefined : true"
        >
          <Image
            v-if="logo"
            class="partners__logo"
            :src="logo.src"
            :alt="logo.alt"
            :width="logo.width"
            :height="logo.height"
          />
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.partners {
  position: relative;
  overflow: hidden;
  padding: 10rem 0 12rem;
  background-color: $festival-blue-300;
  color: $white;
  text-align: center;

  @media (max-width: $tablet) {
    padding: 7rem 0 9rem;
  }

  @media (max-width: $mobile) {
    padding: 5.6rem 0 7rem;
  }
}

.partners__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.partners__stars-left {
  position: absolute;
  top: 9.6rem;
  left: max(-27rem, calc(50% - 88.7rem));
  width: 55.5rem;
  height: auto;
  max-width: none;

  @media (max-width: $tablet) {
    top: auto;
    bottom: 1rem;
    left: -3rem;
    width: min(30rem, 48%);
    opacity: 0.6;
  }
}

.partners__stars-right {
  position: absolute;
  top: 10.7rem;
  left: min(calc(50% + 62.3rem), calc(100% - 18rem));
  width: 38.1rem;
  height: auto;
  max-width: none;

  @media (max-width: $tablet) {
    top: 3rem;
    right: 0;
    left: auto;
    width: min(14rem, 28%);
    opacity: 0.6;
  }
}

.partners__content {
  position: relative;
}

.partners__title {
  margin: 0 0 4.8rem;
  font: 900 4.8rem/1.1 $xmind;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    margin-bottom: 3.2rem;
    font-size: 3.8rem;
  }

  @media (max-width: $mobile) {
    margin-bottom: 2.4rem;
    font-size: clamp(2.8rem, 8vw, 3.2rem);
  }
}

.partners__title--second {
  margin-top: 6rem;

  @media (max-width: $mobile) {
    margin-top: 4rem;
  }
}

.partners__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.6rem;
  width: min(100%, 79.6rem);
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.partners__tile {
  display: flex;
  flex: 0 1 calc((100% - 3.2rem) / 3);
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 13rem;
  padding: 2.4rem 3.6rem;
  border-radius: 1.2rem;
  background-color: $festival-blue-200;

  @media (max-width: $mobile) {
    min-height: 8rem;
    padding: 1rem;
  }
}

.partners__logo {
  display: block;
  max-width: 100%;
  max-height: 6rem;
  width: auto;
  height: auto;
}
</style>
