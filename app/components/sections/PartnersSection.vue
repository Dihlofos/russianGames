<script setup>
import Title from '~/components/ui/Title.vue'

const props = defineProps({
  title: { type: String, required: true },
  logos: { type: Array, required: true },
})
</script>

<template>
  <section id="partners" class="partners" aria-labelledby="partners-title">
    <Container wide>
      <Title id="partners-title" compact>{{ props.title }}</Title>

      <ul v-if="props.logos.length" class="partners__list" role="list">
        <li v-for="logo in props.logos" :key="logo.src" class="partners__tile">
          <Image
            class="partners__logo"
            :src="logo.src"
            :alt="logo.alt"
            :width="logo.width"
            :height="logo.height"
          />
        </li>
      </ul>
    </Container>
  </section>
</template>

<style lang="scss" scoped>
.partners {
  padding-block: 10rem;
  background-color: $blue-50;
  text-align: center;

  @media (max-width: $mobile) {
    padding-block: 7rem;
  }
}

.partners__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.6rem;
  margin: 4.8rem 0 0;
  padding: 0;
  list-style: none;
}

.partners__tile {
  display: flex;
  flex: 0 1 25.5rem;
  align-items: center;
  justify-content: center;
  min-height: 13rem;
  padding: 2.4rem;
  border-radius: 5rem;
  background-color: $white;
}

.partners__logo {
  display: block;
  max-width: 100%;
  max-height: 6rem;
  width: auto;
  height: auto;
}
</style>
