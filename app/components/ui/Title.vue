<script setup>
defineProps({
  tag: { type: String, default: 'h2' },
  compact: { type: Boolean, default: false },
  white: { type: Boolean, default: false },
  pale: { type: Boolean, default: false },
})
</script>

<template>
  <component :is="tag" :class="['title', { 'title--compact': compact, 'title--white': white, 'title--pale': pale }]">
    <slot />
  </component>
</template>

<style lang="scss">
.title {
  font-family: $xmind;
  font-size: 5.6rem;
  font-style: normal;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 0.124rem;
  color: $festival-blue-200;
  text-transform: uppercase;
  text-align: left;
  margin: 0;
  &--compact {
    font-size: 4rem;
  }
  &--white {
    color: $white;
  }
  &--pale {
    color: $blue-50;
  }
  @media (max-width: $tablet) {
    font-size: 4rem;
  }
  @media (max-width: $mobile) {
    font-size: 3.6rem;
  }
}
</style>
