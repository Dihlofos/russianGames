<script setup>
import Logos from '~/components/shared/Logos.vue'

defineProps({ dummy: { type: Object, required: true } })
</script>

<template>
  <div class="dummy">
    <div class="dummy__backdrop" aria-hidden="true">
      <Image class="dummy__background" :src="dummy.images.background" loading="eager" fetchpriority="high" />
    </div>
    <div class="dummy__artwork" aria-hidden="true">
      <Image class="dummy__pattern" :src="dummy.images.pattern" loading="eager" />
      <Image class="dummy__bird" :src="dummy.images.bird" loading="eager" />
    </div>

    <div class="dummy__content">
      <Logos class="dummy__logos" :items="dummy.logos" mobile-compact />

      <div class="dummy__brand">
        <h1 class="dummy__title">
          <Image :src="dummy.images.title" :alt="dummy.title" width="588" height="232" loading="eager" />
        </h1>
        <Image class="dummy__ornament" :src="dummy.images.ornament" loading="eager" />
      </div>

      <p class="dummy__description">{{ dummy.description }}</p>

      <div class="dummy__event">
        <time class="dummy__date" :datetime="dummy.dateISO">
          <span class="dummy__day">{{ dummy.date }}</span>
          <span>{{ dummy.year }}</span>
        </time>
        <p class="dummy__venue">{{ dummy.venue }}</p>
        <p class="dummy__admission">{{ dummy.admission }}</p>
        <p class="dummy__age">{{ dummy.age }}</p>
      </div>

      <p class="dummy__announcement">{{ dummy.announcement }}</p>
      <p class="dummy__portal">
        {{ dummy.portal.prefix }}
        <a :href="dummy.portal.href" target="_blank" rel="noopener noreferrer">{{ dummy.portal.label }}</a>
      </p>
    </div>
  </div>
</template>

<style lang="scss">
.dummy {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 1;
  align-items: center;
  min-height: 66.2rem;
  padding: 5.9rem 3rem 8.2rem;
  overflow: hidden;
  color: $white;
  background-color: $festival-blue-300;

  @media (max-width: $tablet) {
    padding-inline: 2.4rem;
  }

  @media (max-width: $mobile) {
    min-height: 0;
    padding: 6.1rem 2rem;
  }
}

.dummy__backdrop {
  position: absolute;
  z-index: -2;
  inset: 0;
  pointer-events: none;

  &::after {
    @media (max-width: $mobile) {
      position: absolute;
      inset: 0;
      background: linear-gradient(258.68deg, rgba($festival-blue-300, 0) 56.09%, $festival-blue-300 101.86%);
      content: '';
    }
  }
}

.dummy__background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dummy__artwork {
  position: absolute;
  z-index: -1;
  top: max(0rem, calc((100% - 66.2rem) / 2));
  inset-inline: 0;
  pointer-events: none;

  @media (max-width: $mobile) {
    display: none;
  }
}

.dummy__pattern {
  position: absolute;
  top: -27.4rem;
  left: calc(50% - 50rem);
  width: 136rem;
  max-width: none;
}

.dummy__bird {
  position: absolute;
  top: -4rem;
  left: calc(50% + 17.4rem);
  width: 99.8rem;
  max-width: none;
}

.dummy__content {
  display: grid;
  grid-template-columns: minmax(0, 418fr) minmax(0, 170fr) minmax(0, 228fr) minmax(0, 384fr);
  grid-template-areas:
    'logos logos logos logos'
    'brand brand event event'
    'description announcement announcement portal';
  align-items: start;
  width: min(100%, 120rem);
  margin-inline: auto;

  @media (max-width: $mobile) {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: min(100%, 48rem);
  }
}

.dummy__content > .dummy__logos {
  grid-area: logos;
  width: min(100%, 58.5rem);
  margin-bottom: 4.2rem;

  @media (max-width: $mobile) {
    margin-bottom: 3.3rem;
  }
}

.dummy__brand {
  grid-area: brand;
}

.dummy__title {
  margin: 0;

  img {
    width: 100%;
    height: auto;
  }
}

.dummy__ornament {
  width: 76%;
  margin: -0.14rem 0 0 10.7%;
}

.dummy__description {
  grid-area: description;
  width: min(100%, 37rem);
  margin: 4rem 0 0;
  padding-inline-end: 0.1rem;
  font: 700 2.4rem/1.2 $xmind;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    width: 100%;
    margin-top: 1.1rem;
    padding-inline-end: 0;
    text-align: center;
  }
}

.dummy__event {
  grid-area: event;
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'venue venue'
    'date date'
    'admission age';
  width: 24.5rem;
  margin: 6.9rem 0 0 -1.3rem;
  font: italic 700 2rem/1.1 $xmind;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    grid-template-columns: 1fr 45%;
    grid-template-areas:
      'date venue'
      'date admission'
      'date age';
    align-items: start;
    width: 100%;
    margin: 3.9rem 0 0;
    font: 600 clamp(1.4rem, 4.27vw, 1.6rem)/1.1 $finlandica-text;
  }
}

.dummy__venue {
  grid-area: venue;
  margin: 0 0 3.8rem 3.1rem;

  @media (max-width: $mobile) {
    margin: 0;
  }
}

.dummy__date {
  grid-area: date;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0 0 2.8rem 1.1rem;
  font: italic 900 4.3rem/1 $xmind;

  @media (max-width: $mobile) {
    gap: 0.3rem;
    margin: 0;
    font-size: clamp(2.4rem, 7.2vw, 2.7rem);
  }
}

.dummy__day {
  margin-inline-start: 0.6rem;

  @media (max-width: $mobile) {
    margin-inline-start: 0.4rem;
  }
}

.dummy__admission {
  grid-area: admission;
  margin: 0;
}

.dummy__age {
  grid-area: age;
  margin: 0;

  @media (max-width: $mobile) {
    align-self: end;
  }
}

.dummy__announcement {
  grid-area: announcement;
  margin: 4rem 1.9rem 0 0;
  font: 500 1.8rem/2.2rem $finlandica-text;

  @media (max-width: $mobile) {
    margin: 4rem 0 0;
  }
}

.dummy__portal {
  grid-area: portal;
  margin: 2.7rem 0 0;
  padding: 2rem 2.4rem;
  border-radius: 1.2rem;
  background-color: $yellow-50;
  color: $festival-blue-300;
  font: 500 1.8rem/2.2rem $finlandica-text;

  @media (max-width: $mobile) {
    margin-top: 2rem;
    padding: 1.8rem 2rem;
    font-size: 1.6rem;
    line-height: 1.9rem;
  }

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-position: from-font;
  }
}
</style>
