<script setup>
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({
  title: { type: String, required: true },
  logos: { type: Array, required: true },
})
</script>

<template>
  <section id="partners" class="organizers" aria-labelledby="organizers-title">
    <div class="organizers__art" aria-hidden="true">
      <Image class="organizers__stars-left" src="/images/partners/stars-left.png" width="555" height="599" />
      <Image class="organizers__stars-right" src="/images/partners/stars-right.png" width="381" height="313" />
    </div>

    <Container wide class="organizers__content">
      <h2 id="organizers-title" class="organizers__title">{{ title }}</h2>
      <ul class="organizers__list">
        <li v-for="logo in logos" :key="logo.src" class="organizers__item">
          <a class="organizers__link" :href="logo.href" target="_blank" rel="noopener noreferrer">
            <Image
              class="organizers__image"
              :src="logo.src"
              :alt="logo.alt"
              :width="logo.width"
              :height="logo.height"
            />
          </a>
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.organizers {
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

.organizers__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.organizers__stars-left {
  position: absolute;
  top: 4rem;
  left: max(-18rem, calc(50% - 88.7rem));
  width: 37rem;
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

.organizers__stars-right {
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

.organizers__content {
  position: relative;
}

.organizers__title {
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

.organizers__list {
  align-items: stretch;
  display: flex;
  gap: 1.6rem;
  width: min(100%, 119.6rem);
  list-style: none;
  margin: 0 auto;
  padding: 0;

  @media (max-width: $mobile) {
    flex-wrap: wrap;
  }
}

.organizers__item {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  border-radius: 1.2rem;
  background: $festival-blue-200;

  @media (max-width: $mobile) {
    flex-basis: calc((100% - 1.6rem) / 2);
  }
}

.organizers__link {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 13rem;
  padding: 2.4rem 3.6rem;
  border-radius: inherit;

  @media (max-width: $tablet) {
    padding-inline: 2rem;
  }

  @media (max-width: $mobile) {
    min-height: 9.6rem;
    padding: 1.6rem;
  }

  &:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: -0.4rem;
  }
}

.organizers__image {
  display: block;
  width: auto;
  max-width: 100%;
  height: 6rem;

  @media (max-width: $mobile) {
    max-height: 4.5rem;
  }
}

.organizers__item:nth-child(even) .organizers__image {
  height: 5rem;
}
</style>
