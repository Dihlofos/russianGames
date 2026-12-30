<script setup>
import Container from '~/components/ui/Container.vue'
import Image from '~/components/ui/Image.vue'
import { useModal } from '~/composables/useModal'

const props = defineProps({ map: { type: Object, required: true } })
const modal = useModal()

function openDirections(event, title) {
  const { venue, address, directions } = props.map
  modal.open({
    title,
    address: `${venue}, ${address}`,
    sections: directions,
  }, event.currentTarget)
}
</script>

<template>
  <section class="festival-map" aria-labelledby="map-title">
    <div class="festival-map__decorations" aria-hidden="true">
      <Image class="festival-map__stars" src="/images/map/big-decor.png" alt="" width="1683" height="1211" />
      <Image class="festival-map__rays" src="/images/map/right-decor.svg" alt="" width="396" height="944" />
    </div>

    <div id="map" class="festival-map__content">
      <Container wide>
        <h2 id="map-title" class="festival-map__title">{{ map.title }}</h2>
        <p class="festival-map__address">{{ map.venue }}<br />{{ map.address }}</p>
        <div class="festival-map__links">
          <template v-for="link in map.links" :key="link.label">
            <button
              v-if="link.action === 'directions'"
              type="button"
              class="festival-map__link"
              aria-haspopup="dialog"
              @click="openDirections($event, link.label)"
            >
              {{ link.label }}
            </button>
            <a v-else class="festival-map__link" :href="link.href" target="_blank" rel="noopener noreferrer">
              {{ link.label }}
            </a>
          </template>
        </div>

        <div class="festival-map__layout">
          <div class="festival-map__plan">
            <Image class="festival-map__image" :src="map.image" :alt="map.imageAlt" width="588" height="356" />
          </div>
          <ol class="festival-map__legend" :aria-label="map.legendLabel" role="list">
            <li v-for="(location, index) in map.locations" :key="location" class="festival-map__location">
              <span class="festival-map__number">{{ index + 1 }}</span>
              {{ location }}
            </li>
          </ol>
        </div>
      </Container>
    </div>

    <div class="festival-map__ribbon" aria-hidden="true">
      <Image class="festival-map__ribbon-image" src="/images/map/bottom-decor.png" alt="" width="1920" height="644" />
    </div>
  </section>
</template>

<style lang="scss">
.festival-map {
  position: relative;
  padding-top: 26.9rem;
  background: $festival-blue-300;
  color: $white;

  @media (max-width: $tablet) {
    padding-top: 12rem;
  }

  @media (max-width: $mobile) {
    padding-top: 3rem;
  }
}

.festival-map__decorations {
  position: absolute;
  inset: -34.2rem 0 0;
  overflow: hidden;
  pointer-events: none;

  @media (max-width: $tablet) {
    top: -23rem;
  }

  @media (max-width: $mobile) {
    top: 0;
    opacity: 0.35;
  }
}

.festival-map__stars {
  position: absolute;
  top: 0;
  left: calc(50% - 81.5rem);
  width: 168.3rem;
  height: auto;

  @media (max-width: $mobile) {
    top: -20rem;
    left: auto;
    right: -8rem;
    width: 84.15rem;
  }
}

.festival-map__rays {
  position: absolute;
  top: 64.2rem;
  left: calc(50% + 56.4rem);
  width: 39.6rem;
  height: auto;

  @media (max-width: $tablet) {
    top: 46rem;
    left: auto;
    right: 0;
    width: 19.8rem;
  }
}

.festival-map__content {
  position: relative;
  z-index: 2;
  padding-top: 3.5rem;
  scroll-margin-top: 6.5rem;
}

.festival-map__title {
  margin: 0 0 3.5rem;
  font: 700 4rem/1.1 $xmind;
  letter-spacing: -0.005em;
  text-transform: uppercase;

  @media (max-width: $mobile) {
    margin-bottom: 2rem;
  }
}

.festival-map__address {
  margin: 0 0 2.4rem;
  font: 600 1.6rem/1.2 $finlandica-text;
}

.festival-map__links {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-bottom: 4.8rem;

  @media (max-width: $mobile) {
    margin-bottom: 2.4rem;
  }
}

.festival-map__link {
  border: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  padding: 1rem 2.2rem;
  border-radius: 10rem;
  background: $white;
  color: $festival-blue-200;
  font: 600 1.6rem/1.1 $finlandica-text;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background: $blue-50;
  }
}

.festival-map__layout {
  display: flex;
  align-items: flex-start;
  gap: 6.4rem;

  @media (max-width: $tablet) {
    flex-direction: column;
    gap: 2.4rem;
  }
}

.festival-map__plan {
  flex: 0 1 58.8rem;
  min-width: 0;

  @media (max-width: $tablet) {
    flex: none;
    width: min(100%, 58.8rem);
  }
}

.festival-map__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 2rem;
}

.festival-map__legend {
  flex: 0 1 51.6rem;
  min-width: 0;
  column-count: 2;
  column-gap: 2.4rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: $tablet) {
    flex: none;
    width: min(100%, 54.8rem);
  }

  @media (max-width: $mobile) {
    column-gap: 1.2rem;
  }
}

.festival-map__location {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  margin-bottom: 0.4rem;
  break-inside: avoid;
  font: 600 1.6rem/1.1 $finlandica-text;

  &:nth-child(12) {
    break-before: column;
  }

  @media (max-width: $mobile) {
    gap: 0.6rem;
    font-size: 1.4rem;
    overflow-wrap: anywhere;
  }
}

.festival-map__number {
  display: flex;
  flex: 0 0 2.8rem;
  align-items: center;
  justify-content: center;
  height: 2.8rem;
  border-radius: 50%;
  background: $festival-blue-200;
  font: 700 1.4rem/1 $finlandica-text;
  letter-spacing: -0.05rem;
}

.festival-map__ribbon {
  position: relative;
  overflow: visible;
  padding-bottom: 62.6rem;

  @media (max-width: $tablet) {
    margin-top: 1.6rem;
    padding-bottom: clamp(14rem, 41vw, 45rem);
  }

  @media (max-width: $mobile) {
    // display: none;
  }
}

.festival-map__ribbon-image {
  display: block;
  width: 131%;
  position: absolute;
  right: -21.4rem;
  bottom: 0;
  z-index: 1;
  max-width: none;
  height: auto;

  @media (max-width: $tablet) {
    width: 158%;
  }

  @media (max-width: $mobile) {
    width: 191%;
  }
}
</style>
