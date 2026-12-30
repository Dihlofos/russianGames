<script setup>
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({ locations: { type: Object, required: true } })
</script>

<template>
  <section id="locations" class="locations" aria-labelledby="locations-title">
    <div class="locations__art" aria-hidden="true">
      <Image class="locations__corner" src="/images/locations/decor-left-top.png" width="364" height="338" />
      <Image class="locations__ribbon-left" src="/images/locations/decor-left-bottom.png" width="684" height="849" />
      <Image class="locations__ribbon-right" src="/images/locations/decor-right-bottom.png" width="564" height="1134" />
      <Image class="locations__stars" src="/images/locations/decor-stars.png" width="1578" height="1158" />
    </div>

    <Container wide class="locations__content">
      <h2 id="locations-title" class="locations__title">{{ locations.title }}</h2>
      <h3 class="locations__subtitle">{{ locations.subtitle }}</h3>
      <ul class="locations__list" role="list">
        <li v-for="activity in locations.activities" :key="activity.title" class="locations__item">
          <Image class="locations__ornament" src="/images/locations/bullit.png" width="188" height="188" />
          <div class="locations__copy">
            <h4 class="locations__name">{{ activity.title }}</h4>
            <p class="locations__description">{{ activity.description }}</p>
          </div>
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss">
.locations {
  position: relative;
  border-radius: 3rem;
  background: $festival-red-100;
  color: $white;
  overflow: hidden;
  padding: 10rem 0 15.2rem;

  @media (max-width: $tablet) {
    padding: 7rem 0 10rem;
  }

  @media (max-width: $mobile) {
    padding: 5.6rem 0 7rem;
  }
}

.locations__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.locations__corner {
  position: absolute;
  top: 0;
  left: 0;
  width: 36.4rem;
  height: auto;

  @media (max-width: $tablet) {
    width: 16rem;
  }

  @media (max-width: $mobile) {
    width: 11rem;
  }
}

.locations__ribbon-left {
  position: absolute;
  bottom: 0;
  left: min(0rem, calc(50% - 96rem));
  width: 68.4rem;
  height: auto;

  @media (max-width: $tablet) {
    left: 0;
    width: 24rem;
  }

  @media (max-width: $mobile) {
    width: 14rem;
  }
}

.locations__ribbon-right {
  position: absolute;
  bottom: 0;
  left: max(calc(50% + 39.6rem), calc(100% - 56.4rem));
  width: 56.4rem;
  height: auto;

  @media (max-width: $tablet) {
    right: 0;
    left: auto;
    width: 19rem;
    opacity: 0.35;
  }

  @media (max-width: $mobile) {
    width: 13rem;
  }
}

.locations__stars {
  position: absolute;
  top: 12.5rem;
  left: calc(50% - 84.1rem);
  width: min(157.8rem, calc(50% + 82.1rem));
  height: auto;
  max-width: none;

  @media (max-width: $tablet) {
    top: auto;
    bottom: 2rem;
    left: 6%;
    width: 86.2%;
    opacity: 0.45;
  }
}

.locations__content {
  position: relative;
}

.locations__title {
  margin: 0 0 10.8rem;
  color: $yellow-100;
  font: 900 8rem/1.1 $xmind;
  text-align: center;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    margin-bottom: 5.6rem;
    font-size: 5.6rem;
  }

  @media (max-width: $mobile) {
    margin-bottom: 3.6rem;
    font-size: 3.4rem;
  }
}

.locations__subtitle {
  max-width: 63.2rem;
  margin: 0 0 0 0.8rem;
  font: 900 4.8rem/1.1 $xmind;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    width: min(100%, 58.8rem);
    margin: 0 auto 2.4rem;
    font-size: 3.8rem;
  }

  @media (max-width: $mobile) {
    font-size: 2.4rem;
  }
}

.locations__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    width: min(100%, 58.8rem);
    gap: 2.4rem;
    margin-inline: auto;
  }

  @media (max-width: $mobile) {
    gap: 2rem;
  }
}

.locations__item {
  display: flex;
  align-items: center;
  gap: 3.4rem;
  width: 58.8rem;
  min-height: 18.8rem;

  @media (max-width: $tablet) {
    gap: 2rem;
    width: 100%;
    min-height: 0;
  }

  @media (max-width: $mobile) {
    gap: 1.4rem;
  }
}

.locations__item:nth-child(odd) {
  @media (width > $tablet) {
    margin-inline-start: min(42.5%, calc(100% - 58.8rem));
  }
}

.locations__ornament {
  display: block;
  width: 18.8rem;
  height: auto;

  @media (max-width: $tablet) {
    width: 11.2rem;
  }

  @media (max-width: $mobile) {
    width: 4.8rem;
  }
}

.locations__item:nth-child(2) .locations__ornament {
  transform: rotate(60deg);
}

.locations__item:nth-child(3) .locations__ornament {
  transform: rotate(-165deg);
}

.locations__item:nth-child(4) .locations__ornament {
  transform: rotate(-135deg);
}

.locations__copy {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 1.2rem;

  @media (max-width: $mobile) {
    gap: 0.6rem;
  }
}

.locations__name {
  margin: 0;
  font: 700 4rem/1.1 $xmind;
  letter-spacing: -0.005em;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    font-size: 3rem;
  }

  @media (max-width: $mobile) {
    font-size: 1.9rem;
  }
}

.locations__description {
  margin: 0;
  white-space: pre-line;
  font: 600 2rem/1.1 $finlandica-text;

  @media (max-width: $mobile) {
    font-size: 1.4rem;
    line-height: 1.2;
  }
}
</style>
