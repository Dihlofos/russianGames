<script setup>
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({ program: { type: Object, required: true } })

const decorWidths = [19.8, 14.7, 19, 19.6, 28.8, 12.6, 28.8]
</script>

<template>
  <section id="program" class="stage-program" aria-labelledby="stage-program-title">
    <div class="stage-program__art" aria-hidden="true">
      <Image class="stage-program__background" src="/images/scene/bg.jpg" width="1920" height="1080" />
      <Image class="stage-program__stars" src="/images/scene/stars.png" width="1743" height="636" />
      <Image class="stage-program__ribbon" src="/images/scene/decor.png" width="2560" height="868" />
    </div>

    <Container class="stage-program__content" wide>
      <h2 id="stage-program-title" class="stage-program__title">{{ program.title }}</h2>
      <ol class="stage-program__schedule" role="list">
        <li
          v-for="event in program.events"
          :key="event.start"
          class="stage-program__card"
        >
          <div class="stage-program__card-art" aria-hidden="true">
            <Image
              class="stage-program__card-background"
              :src="`/images/scene/box-bg${event.artwork}.png`"
              width="288"
              height="198"
            />
            <span
              v-if="event.artwork === 5 || event.artwork === 7"
              class="stage-program__shade"
              :class="{ 'stage-program__shade--subtle': event.artwork === 7 }"
            />
            <Image
              class="stage-program__card-decor"
              :src="`/images/scene/box-decor${event.artwork}.png`"
              :img-attrs="{ style: { width: `${decorWidths[event.artwork - 1]}rem` } }"
            />
          </div>
          <p class="stage-program__time">
            <time :datetime="event.start">{{ event.start }}</time><template v-if="event.end">–<time :datetime="event.end">{{ event.end }}</time></template>
          </p>
          <h3 class="stage-program__event" :class="{ 'stage-program__event--compact': event.artwork === 3 }">
            {{ event.title }}
          </h3>
        </li>
      </ol>
    </Container>
  </section>
</template>

<style lang="scss">
.stage-program {
  position: relative;
  margin-top: -8rem;
  padding-bottom: 16rem;
  color: $white;

  @media (max-width: $tablet) {
    margin-top: -3rem;
    padding-bottom: 8rem;
  }
}

.stage-program__art {
  position: absolute;
  inset: -40.3rem 0 0;
  overflow: hidden;
  background: $festival-blue-300;
  pointer-events: none;

  @media (max-width: $tablet) {
    top: -20rem;
  }

  @media (max-width: $mobile) {
    top: -8rem;
    overflow: visible;
  }
}

.stage-program__background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.stage-program__stars {
  position: absolute;
  top: 36.9rem;
  left: calc(50% - 93.2rem);
  width: 174.3rem;
  max-width: none;

  @media (max-width: $tablet) {
    inset: 18rem auto auto 50%;
    width: max(100%, 70rem);
    transform: translateX(-50%);
  }

  @media (max-width: $mobile) {
    top: 6rem;
  }
}

.stage-program__ribbon {
  position: absolute;
  top: 64.6rem;
  left: max(calc(50% - 32rem), calc(100% - 128rem));
  width: 128rem;
  max-width: none;

  @media (max-width: $tablet) {
    inset: auto -25rem -12rem auto;
    width: 120rem;
  }

  @media (max-width: $mobile) {
    right: -10rem;
    bottom: -6rem;
    width: 72rem;
  }
}

.stage-program__content {
  position: relative;
  z-index: 2;
}

.stage-program__title {
  margin: 0 0 5.2rem;
  font: 900 4.8rem/1.1 $xmind;
  text-align: center;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    margin-bottom: 3.2rem;
    font-size: 4rem;
  }

  @media (max-width: $mobile) {
    margin-bottom: 2.4rem;
    font-size: 3.2rem;
  }
}

.stage-program__schedule {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.6rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    max-width: 59.2rem;
  }

  @media (max-width: $mobile) {
    gap: 1.2rem;
  }
}

.stage-program__card {
  position: relative;
  isolation: isolate;
  display: flex;
  flex: 0 0 calc((100% - 4.8rem) / 4);
  flex-direction: column;
  justify-content: space-between;
  gap: 1.2rem;
  min-height: 19.8rem;
  padding: 2.4rem 2rem;
  overflow: hidden;
  border-radius: 2.2rem;
  background: $festival-blue-100;

  @media (max-width: $tablet) {
    flex-basis: min(100%, 28.8rem);
  }

  @media (max-width: $mobile) {
    flex-basis: calc((100% - 1.2rem) / 2);
    min-width: 0;
    min-height: 14rem;
    padding: 1.4rem 0.8rem;
    border-radius: 1.6rem;
  }
}

.stage-program__card-art {
  position: absolute;
  z-index: -2;
  inset: 0;
  pointer-events: none;
}

.stage-program__shade {
  position: absolute;
  inset: auto 0 0;
  height: 9.1rem;
  background: linear-gradient(to bottom, rgba($blue-stage-overlay, 0) 7.539%, $blue-stage-overlay);
}

.stage-program__shade--subtle {
  background: linear-gradient(to bottom, rgba($blue-stage-overlay, 0) 7.539%, rgba($blue-stage-overlay, 0.18));
}

.stage-program__card-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
}

.stage-program__card-decor {
  position: absolute;
  top: 0;
  right: 0;
  max-width: none;

  @media (max-width: $mobile) {
    max-width: 100%;
  }
}

.stage-program__time {
  margin: 0;
  font: 700 1.8rem/1.1 $finlandica-text;
  white-space: nowrap;

  @media (max-width: $mobile) {
    font-size: 1.4rem;
  }
}

.stage-program__event {
  margin: 0;
  font: 700 2.4rem/1.05 $xmind;

  @media (max-width: $mobile) {
    font-size: 1.5rem;
    overflow-wrap: anywhere;
  }
}

.stage-program__event--compact {
  @media (width > $mobile) {
    font-size: 2.3rem;
  }
}
</style>
