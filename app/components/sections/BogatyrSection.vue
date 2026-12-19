<script setup>
import Button from '~/components/ui/Button.vue'
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({ bogatyr: { type: Object, required: true } })
</script>

<template>
  <section id="bogatyr" class="bogatyr" aria-labelledby="bogatyr-title">
    <div class="bogatyr__art" aria-hidden="true">
      <Image class="bogatyr__background" src="/images/scene/bg.jpg" width="1920" height="1080" />
      <Image class="bogatyr__pattern" src="/images/bogatyr/pattern.svg" width="1015" height="1531" />
      <Image class="bogatyr__stars" src="/images/bogatyr/stars.png" width="1663" height="856" />
      <Image class="bogatyr__ribbon" src="/images/bogatyr/decor-right-bottom.png" width="567" height="1470" />
    </div>

    <Container wide class="bogatyr__content">
      <h2 id="bogatyr-title" class="bogatyr__title">{{ bogatyr.title }}</h2>
      <ul class="bogatyr__activities" role="list">
        <li v-for="activity in bogatyr.activities" :key="activity.title" class="bogatyr__activity">
          <h3 class="bogatyr__subtitle">{{ activity.title }}</h3>
          <p class="bogatyr__description">{{ activity.description }}</p>
        </li>
      </ul>

      <article class="bogatyr__show">
        <div class="bogatyr__show-art" aria-hidden="true">
          <Image class="bogatyr__show-image" src="/images/bogatyr/frame.jpg" width="1200" height="392" />
        </div>
        <div class="bogatyr__show-content">
          <h3 class="bogatyr__subtitle">{{ bogatyr.show.title }}</h3>
          <p v-for="paragraph in bogatyr.show.description" :key="paragraph" class="bogatyr__description">
            {{ paragraph }}
          </p>
          <Button
            class="bogatyr__registration"
            variant="bogatyr"
            :to="bogatyr.show.registrationUrl"
            :disabled="!bogatyr.show.registrationUrl"
          >
            {{ bogatyr.show.registrationLabel }}
          </Button>
        </div>
      </article>
    </Container>
  </section>
</template>

<style lang="scss">
.bogatyr {
  position: relative;
  padding: 10rem 0 12rem;
  background: linear-gradient(to bottom, $festival-blue-300 3.4%, $festival-blue-200 91.2%);
  color: $white;

  @media (max-width: $tablet) {
    padding: 7rem 0 9rem;
  }

  @media (max-width: $mobile) {
    padding: 5.6rem 0 7rem;
  }
}

.bogatyr__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bogatyr__background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.72;
}

.bogatyr__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: min(101.5rem, 70%);
  height: auto;
  z-index: 1;
  opacity: 0.45;
}

.bogatyr__stars {
  position: absolute;
  top: 9.1rem;
  left: clamp(0rem, calc(50% - 81.5rem), calc(100% - 166.3rem));
  width: min(166.3rem, 100%);
  height: auto;

  @media (max-width: $tablet) {
    opacity: 0.5;
  }
}

.bogatyr__ribbon {
  position: absolute;
  top: 53.2rem;
  right: 0;
  width: min(56.7rem, 30%);
  height: auto;
  z-index: 1;

  @media (max-width: $tablet) {
    top: auto;
    bottom: -16rem;
    width: min(28rem, 35%);
  }

  @media (max-width: $mobile) {
    bottom: -9rem;
    width: min(15rem, 35%);
  }
}

.bogatyr__content {
  position: relative;
  z-index: 2;
}

.bogatyr__title {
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

.bogatyr__activities {
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
  max-width: 58.8rem;
  margin: 0 0 6.4rem;
  padding: 0;
  list-style: none;

  @media (max-width: $mobile) {
    gap: 2.4rem;
    margin-bottom: 3.6rem;
  }
}

.bogatyr__activity {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.bogatyr__subtitle {
  margin: 0;
  color: $yellow-200;
  font: 700 3.6rem/1.1 $xmind;
  letter-spacing: -0.005em;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    font-size: 2.8rem;
  }

  @media (max-width: $mobile) {
    font-size: 2.2rem;
  }
}

.bogatyr__description {
  margin: 0;
  font: 600 2rem/1.1 $finlandica-text;

  @media (max-width: $mobile) {
    font-size: 1.6rem;
    line-height: 1.2;
  }
}

.bogatyr__show {
  position: relative;
  display: flex;
  justify-content: flex-end;
  min-height: 39.2rem;
  padding: 4rem 2rem;
  overflow: hidden;
  border-radius: 1.2rem;
  background: $festival-blue-300;

  @media (max-width: $tablet) {
    flex-direction: column;
    min-height: 0;
    padding: 0;
  }
}

.bogatyr__show-art {
  position: absolute;
  inset: 0;

  @media (max-width: $tablet) {
    position: relative;
    height: clamp(17rem, 36vw, 31rem);
  }
}

.bogatyr__show-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: left center;
}

.bogatyr__show-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: min(58.8rem, 52%);
  gap: 1rem;

  @media (max-width: $tablet) {
    width: 100%;
    padding: 2.4rem;
  }

  @media (max-width: $mobile) {
    padding: 2rem;
  }
}
</style>

<style lang="scss" scoped>
.bogatyr__registration {
  margin-top: auto;
  padding: 1.6rem 2.8rem;
  border: 0;
  border-radius: 1.3rem;
  background: $yellow-200;
  color: $white;
  font: 700 1.6rem/1.1 $finlandica-text;
  text-decoration: none;
  text-transform: uppercase;

  &:disabled {
    opacity: 1;
  }

  @media (max-width: $tablet) {
    margin-top: 1.4rem;
  }
}
</style>
