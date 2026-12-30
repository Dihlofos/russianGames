<script setup>
import Logos from '~/components/shared/Logos.vue'

defineProps({ hero: { type: Object, required: true } })
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__backdrop" aria-hidden="true">
      <Image class="hero__bg" :src="hero.images.background" alt="" loading="eager" fetchpriority="high" />
      <Image class="hero__pattern" :src="hero.images.pattern" alt="" loading="eager" />
    </div>
    <Image class="hero__bird" :src="hero.images.bird" alt="" loading="eager" />
    <Container wide>
      <Logos :items="hero.logos" />
      <div class="hero__intro">
        <div class="hero__brand">
          <h1 id="hero-title" class="hero__title">
            <Image :src="hero.images.title" :alt="hero.title" width="588" height="232" loading="eager" />
          </h1>
          <Image class="hero__ornament" :src="hero.images.ornament" alt="" loading="eager" />
        </div>
        <div class="hero__details">
          <span class="hero__venue">{{ hero.venue }}</span>
          <time class="hero__date" :datetime="hero.dateISO">
            <span>{{ hero.date }}</span>
            <span>{{ hero.year }}</span>
          </time>
        </div>
      </div>
      <div class="hero__footer">
        <div>
          <p class="hero__description">{{ hero.description }}</p>
          <p class="hero__portal">
            {{ hero.portal.prefix }}&nbsp;<a class="hero__portal-link" :href="hero.portal.href" target="_blank" rel="noopener noreferrer">{{ hero.portal.label }}</a>
          </p>
        </div>
        <div class="hero__entry">
          <a
            v-if="hero.registration.href"
            class="hero__action"
            :href="hero.registration.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ hero.registration.label }}
          </a>
          <button v-else class="hero__action" type="button" disabled>{{ hero.registration.label }}</button>
          <div class="hero__terms"><span>{{ hero.admission }}</span><span>{{ hero.age }}</span></div>
        </div>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.hero {
  position: relative;
  z-index: 2;
  min-height: 66.2rem;
  padding: 9.9rem 0 8rem;
  color: $white;
  background-color: $festival-blue-300;
  @media (max-width: $mobile) {
    padding: 7.8rem 0 4rem;
  }
}
.hero__backdrop {
  position: absolute;
  z-index: -2;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.hero__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero__pattern {
  position: absolute;
  top: -27.4rem;
  left: calc(50% - 50rem);
  width: 136rem;
  max-width: none;
  pointer-events: none;
}
.hero__bird {
  position: absolute;
  z-index: -1;
  top: -1rem;
  left: calc(50% + 17.4rem);
  width: 99.8rem;
  max-width: none;
  pointer-events: none;
  @media (max-width: $tablet) {
    left: 72%;
  }
  @media (max-width: $mobile) {
    width: 44rem;
    left: 65%;
    top: 27rem;
  }
}
.hero__intro {
  display: flex;
  align-items: flex-start;
  margin-top: 2.9rem;
  @media (max-width: $mobile) {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.6rem;
  }
}
.hero__brand {
  width: min(58.8rem, 56%);
  text-align: center;
  @media (max-width: $mobile) {
    width: min(100%, 42rem);
  }
}
.hero__title {
  margin: 0;
  aspect-ratio: 588 / 232;
}
.hero__ornament {
  width: 76%;
  margin: -0.14rem 0 0 10.7%;
}
.hero__details {
  display: flex;
  flex-direction: column;
  gap: 3.8rem;
  padding-top: 6.9rem;
  font-family: $xmind;
  font-style: italic;
  text-transform: uppercase;
  @media (max-width: $mobile) {
    padding-top: 0;
    gap: 1rem;
  }
}
.hero__venue {
  margin-inline-start: 1.8rem;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.1;
  @media (max-width: $mobile) {
    margin-inline-start: 0;
  }
}
.hero__date {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 4.3rem;
  font-weight: 900;
  line-height: 1;

  span:first-child {
    margin-left: 0.5rem;
  }
}
.hero__footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  max-width: 79.3rem;
  gap: 2rem;
  margin-top: 0.7rem;
  @media (max-width: $mobile) {
    flex-direction: column;
    margin-top: 2rem;
  }
}
.hero__description {
  max-width: 37rem;
  margin: 0;
  font: 700 2.4rem/1.2 $xmind;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    max-width: 22rem;
  }
}
.hero__portal {
  margin: 2.4rem 0 0;
  font: 500 1.4rem/1 $finlandica-text;
}
.hero__portal-link {
  color: $festival-blue-100;
  text-decoration: none;
  &:hover,
  &:focus-visible {
    text-decoration: underline;
  }
}
.hero__entry {
  width: 25.8rem;
  max-width: 100%;
}
.hero__action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 5.7rem;
  padding: 1.6rem 2.8rem;
  border: 0;
  border-radius: 1.3rem;
  background: $yellow-200;
  color: $white;
  font: 700 1.6rem/1.1 $finlandica-text;
  text-transform: uppercase;
  text-decoration: none;
}
.hero__terms {
  display: flex;
  justify-content: space-between;
  margin-top: 1.6rem;
  font: 700 2rem/1.1 $xmind;
  text-transform: uppercase;
}
</style>
