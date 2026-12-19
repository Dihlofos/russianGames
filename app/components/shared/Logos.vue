<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <ul class="logos">
    <li v-for="item in items" :key="item.src">
      <a :href="item.href">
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
</style>
