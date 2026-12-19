<script setup>
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'

defineProps({ more: { type: Object, required: true } })
</script>

<template>
  <section id="more" class="more" aria-label="Другие активности фестиваля">
    <div class="more__art" aria-hidden="true">
      <Image class="more__ribbon" src="/images/more/decor-right.png" width="615" height="585" />
      <Image class="more__stars-left" src="/images/more/stars-left.png" width="868" height="508" />
      <Image class="more__stars-right" src="/images/more/stars-right.png" width="270" height="643" />
    </div>

    <Container wide class="more__content">
      <div class="more__group">
        <h2 class="more__title">{{ more.boardGames.title }}</h2>
        <ul class="more__games" role="list">
          <li v-for="game in more.boardGames.items" :key="game.title" class="more__game">
            <h3 class="more__game-title">{{ game.title }}</h3>
            <p class="more__game-description">{{ game.description }}</p>
          </li>
        </ul>
      </div>

      <div class="more__group">
        <Image class="more__star-mid" src="/images/more/star-mid.png" width="52" height="52" />
        <h2 class="more__title">{{ more.entertainment.title }}</h2>
        <ul class="more__activities" role="list">
          <li v-for="activity in more.entertainment.items" :key="activity" class="more__activity">{{ activity }}</li>
        </ul>
      </div>

      <div class="more__group">
        <h2 class="more__title">{{ more.food.title }}</h2>
        <ul class="more__food" role="list">
          <li v-for="item in more.food.items" :key="item" class="more__food-item">{{ item }}</li>
        </ul>
      </div>
    </Container>
  </section>
</template>

<style lang="scss">
@use 'sass:color';

.more {
  position: relative;
  overflow: hidden;
  padding: 10rem 0 12rem;
  background:
    linear-gradient(to bottom, $festival-blue-300, rgba($festival-blue-300, 0.35) 34%, rgba($festival-blue-300, 0) 73%),
    radial-gradient(ellipse at right 76%, $festival-blue-200, rgba($festival-blue-200, 0) 68%),
    linear-gradient(to bottom, $festival-blue-300, color.mix($festival-blue-200, $festival-blue-300, 45%) 60%, color.mix($festival-blue-200, $festival-blue-300, 30%));
  color: $white;

  @media (max-width: $tablet) {
    padding: 7rem 0 9rem;
  }

  @media (max-width: $mobile) {
    padding: 5.6rem 0 7rem;
  }
}

.more__art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.more__ribbon {
  position: absolute;
  top: 0;
  right: 0;
  width: min(61.5rem, 33%);
  height: auto;

  @media (max-width: $tablet) {
    width: min(25rem, 35%);
  }

  @media (max-width: $mobile) {
    width: 8.8rem;
  }
}

.more__stars-left {
  position: absolute;
  top: 41.1rem;
  left: max(-78.6rem, calc(50% - 151.6rem));
  width: 86.8rem;
  height: auto;
  max-width: none;

  @media (max-width: $tablet) {
    top: 42%;
    left: max(-25rem, -45%);
    width: min(39rem, 70%);
    opacity: 0.45;
  }
}

.more__stars-right {
  position: absolute;
  top: 48.3rem;
  right: max(0rem, calc(50% - 92rem));
  width: clamp(11rem, calc(50% - 61rem), 27rem);
  height: auto;

  @media (max-width: $tablet) {
    top: auto;
    right: 1rem;
    bottom: 1rem;
    width: min(12rem, 19%);
    opacity: 0.55;
  }
}

.more__content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8rem;

  @media (max-width: $tablet) {
    gap: 5.6rem;
  }

  @media (max-width: $mobile) {
    gap: 4rem;
  }
}

.more__group {
  position: relative;
}

.more__star-mid {
  position: absolute;
  top: -3.2rem;
  left: calc(50% - 9rem);
  width: 5.2rem;
  height: auto;
  pointer-events: none;

  @media (max-width: $tablet) {
    top: -2.8rem;
    right: 8%;
    left: auto;
    width: 3.8rem;
  }
}

.more__title {
  margin: 0 0 4.8rem 0.6rem;
  font: 900 4.8rem/1.1 $xmind;
  text-transform: uppercase;

  @media (max-width: $tablet) {
    margin: 0 0 3.2rem;
    font-size: 3.8rem;
  }

  @media (max-width: $mobile) {
    margin-bottom: 2.4rem;
    font-size: clamp(2.8rem, 8vw, 3.2rem);
  }
}

.more__games {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.6rem;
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

.more__game {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  min-height: 21.8rem;
  padding: 2.4rem 2rem 2rem;
  border-radius: 1.2rem;
  background: $festival-blue-200;

  @media (max-width: $mobile) {
    min-height: 0;
    padding: 2rem;
  }
}

.more__game:nth-child(even) {
  background: $yellow-200;
}

.more__game-title {
  margin: 0;
  font: 700 2.8rem/1.05 $xmind;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    font-size: 2.4rem;
  }
}

.more__game-description {
  margin: 0;
  font: 600 1.6rem/1.2 $finlandica-text;
}

.more__activities {
  display: flex;
  flex-wrap: wrap;
  gap: 1.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.more__activity {
  display: flex;
  flex: 1 1 30%;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  border-radius: 1.2rem;
  background: $festival-blue-100;
  font: 700 2.4rem/1.05 $xmind;
  text-align: center;

  @media (max-width: $tablet) {
    flex-basis: 42%;
    font-size: 2.1rem;
  }

  @media (max-width: $mobile) {
    flex-basis: 100%;
    padding: 1.5rem;
    font-size: 1.8rem;
  }
}

.more__activity:nth-child(3) {
  @media (width > $tablet) {
    flex-basis: calc(30% + 1.3rem);
  }
}

.more__food {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.6rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.more__food-item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  border-radius: 1.2rem;
  background: $festival-blue-200;
  font: 700 2.4rem/1.05 $xmind;
  text-align: center;

  @media (max-width: $tablet) {
    padding: 2rem 1.2rem;
    font-size: 2.1rem;
  }

  @media (max-width: $mobile) {
    padding: 1.5rem 1rem;
    font-size: 1.8rem;
  }
}
</style>
