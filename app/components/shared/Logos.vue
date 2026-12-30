<script setup>
defineProps({
  items: { type: Array, required: true },
  mobileCompact: { type: Boolean, default: false },
})
</script>

<template>
  <ul class="logos" :class="{ 'logos--mobile-compact': mobileCompact }">
    <li v-for="item in items" :key="item.src" class="logos__item">
      <a class="logos__link" :href="item.href" target="_blank" rel="noopener noreferrer">
        <Image
          class="logos__image"
          :src="item.src"
          :alt="item.alt"
          :width="item.width"
          :height="item.height"
          loading="eager"
        />
      </a>
    </li>
  </ul>
</template>

<style lang="scss">
.logos {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.2rem;
  width: min(100%, 48.6rem);
  list-style: none;
  margin: 0;
  padding: 0;
  opacity: 0.9;
}
.logos__image {
  object-fit: contain;
}

.logos--mobile-compact {
  @media (max-width: $mobile) {
    align-items: flex-start;
    flex-wrap: nowrap;
    gap: 0.6rem;
    min-height: 3rem;
    opacity: 1;
  }
}

.logos--mobile-compact .logos__image {
  @media (max-width: $mobile) {
    width: auto;
    height: 2.4rem;
  }
}
</style>
