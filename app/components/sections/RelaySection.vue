<script setup>
import Button from '~/components/ui/Button.vue'
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({ relay: { type: Object, required: true } })
</script>

<template>
  <section id="relay" class="relay" aria-labelledby="relay-title">
    <div class="relay__art" aria-hidden="true">
      <Image class="relay__stars-top" src="/images/relay/stars-top.png" width="1234" height="92" />
      <Image class="relay__stars-mid" src="/images/relay/stars-mid.png" width="254" height="257" />
      <Image class="relay__stars-bottom" src="/images/relay/stars-bottom.png" width="594" height="305" />
      <Image class="relay__ribbon" src="/images/relay/decor-right.png" width="403" height="1237" />
    </div>

    <Container wide class="relay__content">
      <h2 id="relay-title" class="relay__title">{{ relay.title }}</h2>
      <ul class="relay__cards" role="list">
        <li v-for="activity in relay.activities" :key="activity.title" class="relay__card">
          <div class="relay__card-copy">
            <h3 class="relay__card-title">{{ activity.title }}</h3>
            <p class="relay__description">{{ activity.description }}</p>
          </div>
        </li>
      </ul>

      <div class="relay__crafts">
        <h2 id="crafts" class="relay__title relay__title--crafts">{{ relay.crafts.title }}</h2>
        <ul class="relay__crafts-list" role="list">
          <li v-for="craft in relay.crafts.items" :key="craft.title" class="relay__craft">
            <h3 class="relay__craft-title">{{ craft.title }}</h3>
            <p class="relay__description">{{ craft.description }}</p>
            <Button
              v-if="craft.registrationUrl !== undefined"
              class="relay__registration"
              variant="relay"
              :to="craft.registrationUrl"
              target="_blank"
              rel="noopener noreferrer"
              :disabled="!craft.registrationUrl"
            >
              Регистрация
            </Button>
          </li>
        </ul>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
.relay {
  position: relative;
  padding: 10rem 0 12rem;
  overflow: hidden;
  background: $festival-blue-200;
  color: $white;

  @media (max-width: $tablet) {
    padding: 7rem 0 9rem;
  }

  @media (max-width: $mobile) {
    padding: 5.6rem 0 7rem;
  }
}

.relay__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.relay__stars-top {
  position: absolute;
  top: 4.9rem;
  left: clamp(0rem, calc(50% - 79rem), calc(100% - 123.4rem));
  width: min(123.4rem, 100%);
  height: auto;

  @media (max-width: $tablet) {
    top: 3rem;
    left: 5%;
    width: 90%;
    opacity: 0.65;
  }
}

.relay__stars-mid {
  position: absolute;
  top: 34.6rem;
  left: max(0rem, calc(50% - 49.9rem));
  width: 25.4rem;
  height: auto;
  z-index: 3;

  @media (max-width: $tablet) {
    top: auto;
    bottom: 40%;
    left: 0;
    width: 15rem;
    z-index: auto;
    opacity: 0.65;
  }

  @media (max-width: $mobile) {
    right: 0;
    left: auto;
    width: 10rem;
  }
}

.relay__stars-bottom {
  position: absolute;
  bottom: 2.1rem;
  left: clamp(0rem, calc(50% + 31.4rem), calc(100% - 62.4rem));
  width: min(59.4rem, 100%);
  height: auto;

  @media (max-width: $tablet) {
    right: 3%;
    bottom: 0;
    left: auto;
    width: min(33rem, 58%);
    opacity: 0.55;
  }
}

.relay__ribbon {
  position: absolute;
  bottom: 0;
  left: 0;
  width: min(40.3rem, 23%);
  height: auto;

  @media (max-width: $tablet) {
    width: min(24rem, 28%);
    opacity: 0.6;
  }
}

.relay__content {
  position: relative;
  z-index: 2;
}

.relay__title {
  margin: 0 0 4.8rem 0.6rem;
  font: 900 4.8rem/1.1 $xmind;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    margin: 0 0 3.2rem;
    font-size: 3.8rem;
  }

  @media (max-width: $mobile) {
    font-size: 3.2rem;
  }
}

.relay__title--crafts {
  margin: 0 0 7rem;

  @media (max-width: $tablet) {
    margin-bottom: 3.2rem;
  }

  @media (max-width: $mobile) {
    font-size: clamp(2.8rem, 9vw, 3.2rem);
  }
}

.relay__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.6rem;
  max-width: 119.6rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
  }
}

.relay__card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  min-height: 16rem;
  padding: 2.4rem 2rem 2rem;
  border-radius: 1.2rem;
  background: $festival-blue-100;

  @media (max-width: $mobile) {
    min-height: 0;
    padding: 2rem;
  }
}

.relay__card:nth-child(even) {
  background: $yellow-200;
}

.relay__card:nth-child(3) {
  @media (width > $tablet) {
    grid-column: 2;
  }
}

.relay__card-copy,
.relay__craft {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.relay__card-title {
  margin: 0;
  font: 700 2.8rem/1.05 $xmind;
  text-transform: uppercase;
  white-space: pre-line;

  @media (max-width: $mobile) {
    font-size: 2.4rem;
  }
}

.relay__description {
  margin: 0;
  font: 600 1.6rem/1.2 $finlandica-text;
  white-space: pre-line;
}

.relay__crafts {
  margin-top: 8.8rem;

  @media (max-width: $tablet) {
    margin-top: 6rem;
  }
}

.relay__crafts-list {
  display: grid;
  grid-template-columns: minmax(0, 34%) minmax(0, 32%) minmax(0, 1fr);
  row-gap: 5.8rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3.2rem 2.4rem;
  }

  @media (max-width: $mobile) {
    grid-template-columns: 1fr;
    gap: 2.4rem;
  }
}

.relay__craft {
  max-width: 28.2rem;
}

.relay__craft:nth-child(3) {
  max-width: 40.6rem;
}

.relay__craft:nth-child(5) {
  @media (width > $tablet) {
    margin-top: 1.3rem;
  }
}

.relay__craft-title {
  margin: 0;
  font: 700 2.4rem/1.05 $xmind;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    font-size: 2rem;
  }
}
</style>

<style lang="scss" scoped>
.relay__registration {
  align-self: flex-start;
  margin-top: auto;
  padding: 1.2rem 2.3rem;
  border: 0;
  border-radius: 1.2rem;
  background: $yellow-200;
  color: $white;
  font: 600 1.6rem/1.2 $finlandica-text;
  text-decoration: none;

  &:disabled {
    opacity: 1;
  }
}
</style>
