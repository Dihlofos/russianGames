<script setup>
import Image from '~/components/ui/Image.vue'
import Container from '~/components/ui/Container.vue'

defineProps({ about: { type: Object, required: true } })
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <Image class="about__tail" :src="about.tail" alt="" width="1680" height="2154" />
    <Container wide>
      <div class="about__content">
        <h2 id="about-title" class="about__title">{{ about.title }}</h2>
        <div class="about__layout">
          <div class="about__intro">
            <p v-for="paragraph in about.description" :key="paragraph">{{ paragraph }}</p>
          </div>
          <ul class="about__cards">
            <li
              v-for="card in about.cards"
              :key="card.title"
              class="about__card"
              :class="{ 'about__card--orange': card.tone === 'orange' }"
            >
              <Image
                class="about__card-decor"
                :class="{ 'about__card-decor--offset': card.compactTitle }"
                :src="card.decor"
                alt=""
              />
              <h3 class="about__card-title" :class="{ 'about__card-title--compact': card.compactTitle }">
                {{ card.title }}
              </h3>
              <p class="about__card-description">{{ card.description }}</p>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.about {
  position: relative;
  overflow-x: clip;
  padding: 8.8rem 0;
  background: $festival-blue-300;
  color: $white;

  @media (max-width: $mobile) {
    padding: 5.6rem 0;
  }
}

.about__tail {
  position: absolute;
  z-index: 1;
  top: 0rem;
  left: 0;
  width: 168rem;
  height: auto;
  pointer-events: none;

  @media (max-width: $mobile) {
    display: none;
  }
}

.about__content {
  position: relative;
  z-index: 2;
}

.about__title {
  margin: 0 0 2rem;
  font: 700 4rem/1.1 $xmind;
  letter-spacing: -0.005em;
  text-transform: uppercase;
}

.about__layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 5.4rem;

  @media (max-width: $tablet) {
    flex-direction: column;
    gap: 2.8rem;
  }
}

.about__intro {
  flex: 0 1 45.6rem;
  min-width: 0;
  font: 600 2rem/1.19 $finlandica-text;

  @media (max-width: $tablet) {
    flex: none;
    max-width: 45.6rem;
  }
}

.about__intro p {
  margin: 0;
}

.about__intro p + p {
  margin-top: 1rem;
}

.about__cards {
  display: grid;
  flex: 0 1 69rem;
  grid-template-columns: minmax(0, 286fr) minmax(0, 86fr) minmax(0, 286fr);
  gap: 1.6rem;
  width: 100%;
  max-width: 69rem;
  padding: 0;
  margin: 0;
  list-style: none;

  @media (max-width: $tablet) {
    flex: none;
  }

  @media (max-width: $mobile) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.about__card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.6rem;
  overflow: hidden;
  min-height: 23.8rem;
  padding: 2rem;
  border-radius: 2.2rem;
  background: $festival-blue-100;

  &--orange {
    grid-column: span 2;
    background: $yellow-200;

    @media (max-width: $mobile) {
      grid-column: auto;
    }
  }
}

.about__card-decor {
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  width: auto;
  height: auto;
  max-width: 55%;
  max-height: 100%;
  pointer-events: none;

  &--offset {
    right: -4rem;
  }

  @media (min-width: $tablet) and (max-width: $laptop) {
    scale: 0.8;
    transform-origin: top right;
  }
}

.about__card-title {
  width: 100%;
  margin: -1.5rem 0 0;
  text-align: left;
  font: 700 3.2rem/1.1 $xmind;
  letter-spacing: -0.005em;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    font-size: 2.8rem;
    padding-right: 4rem;
  }

  &--compact {
    font-size: 1.9rem;
    overflow-wrap: anywhere;

    @media (width > $tablet) and (max-width: $laptop) {
      font-size: 1.7rem;
    }

    @media (max-width: $mobile) {
      font-size: 1.8rem;
      padding-right: 0rem;
    }
  }
}

.about__card-description {
  margin: 0;
  margin-top: auto;
  font: 600 1.8rem/1.19 $finlandica-text;
}
</style>
