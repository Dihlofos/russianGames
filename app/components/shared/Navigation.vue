<script setup>
import { useEventListener, useScrollLock } from '@vueuse/core'

const props = defineProps({
  navigation: { type: Object, required: true },
  ui: { type: Object, required: true },
})
const route = useRoute()
const mobileOpen = ref(false)
const sectionLink = ref(null)
const overlayId = useId()
const menu = useTemplateRef('menu')
const menuToggle = useTemplateRef('menuToggle')
const pageScrollLocked = useScrollLock(() => import.meta.client ? document.documentElement : null)
const activeLink = computed(() => route.path === '/'
  ? sectionLink.value ?? props.navigation.navItems[0]?.link
  : undefined)

watch(mobileOpen, (isOpen) => {
  pageScrollLocked.value = isOpen
}, { flush: 'sync' })

useEventListener('resize', () => {
  if (mobileOpen.value && menuToggle.value?.offsetWidth === 0) {
    closeMobile()
  }
  updateActiveSection()
})

useEventListener('scroll', updateActiveSection, { passive: true })
onMounted(updateActiveSection)
watch(() => props.navigation.navItems, updateActiveSection, { flush: 'post' })
watch(() => route.path, () => {
  closeMobile()
  updateActiveSection()
}, { flush: 'post' })

function updateActiveSection() {
  if (route.path !== '/' || !menu.value || !menuToggle.value) {
    sectionLink.value = null
    return
  }

  const { clientHeight, scrollHeight, scrollTop } = document.documentElement
  const remainingScroll = scrollHeight - clientHeight - scrollTop
  const headerBottom = menuToggle.value.offsetWidth > 0
    ? menuToggle.value.getBoundingClientRect().bottom
    : menu.value.getBoundingClientRect().bottom
  // Near the end of the page, the footer can enter view without reaching the header.
  const activationLine = Math.max(headerBottom, clientHeight - remainingScroll)
  const current = props.navigation.navItems.findLast(({ link }) => {
    if (!link.startsWith('#')) return false

    const section = document.getElementById(link.slice(1))
    return section && section.getBoundingClientRect().top <= activationLine
  })

  sectionLink.value = current?.link ?? null
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
}

function closeMobile() {
  mobileOpen.value = false
}

function closeOnEscape() {
  if (!mobileOpen.value) return

  closeMobile()
  menuToggle.value?.focus({ preventScroll: true })
}
</script>

<template>
  <nav ref="menu" class="nav" :class="{ 'nav--open': mobileOpen }" aria-label="Основная навигация" @keydown.esc="closeOnEscape">
    <button
      ref="menuToggle"
      class="nav__toggle"
      type="button"
      :aria-label="mobileOpen ? ui.closeMenu : ui.openMenu"
      :aria-expanded="mobileOpen"
      :aria-controls="overlayId"
      @click="toggleMobile"
    >
      <Image v-if="!mobileOpen" class="nav__icon" :src="navigation.images.burger" alt="" width="44" height="44" />
      <Image v-else class="nav__icon" :src="navigation.images.close" alt="" width="35" height="35" />
    </button>

    <div :id="overlayId" class="nav__overlay">
      <ul class="nav__list">
        <li v-for="item in navigation.navItems" :key="item.link" class="nav__item">
          <a
            v-anchor
            :href="item.link"
            class="nav__link"
            :class="{ 'nav__link--active': item.link === activeLink }"
            :aria-current="item.link === activeLink ? 'location' : undefined"
            @click.capture="closeMobile"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style lang="scss">
.nav {
  display: flex;
  justify-content: center;
  pointer-events: auto;

  &__toggle {
    display: none;
    border: none;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    padding: 0;
    line-height: 0;

    @media (max-width: $tablet) {
      display: flex;
      align-items: center;
      justify-content: center;
      position: fixed;
      top: 1.2rem;
      right: 2.4rem;
      width: 4.4rem;
      height: 4.4rem;
      z-index: 1030;
    }

    @media (max-width: $mobile) {
      right: 2rem;
    }
  }

  &__toggle[aria-expanded='false'] {
    box-shadow: 0 0 0 0.1rem rgba($white, 0.55);
  }

  &__toggle:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.2rem;
  }

  &__icon {
    width: 4.4rem;
    height: 4.4rem;
  }

  &--open &__icon {
    width: 2.4rem;
    height: 2.4rem;
  }

  &__overlay {
    display: contents;

    @media (max-width: $tablet) {
      display: flex;
      flex-direction: column;
      position: fixed;
      inset: 0;
      background-color: $festival-blue-200;
      z-index: 1029;
      padding: 7.2rem 2rem 4rem;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 300ms ease, visibility 300ms ease;
      overflow-y: auto;
      overscroll-behavior-y: contain;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &--open &__overlay {
    @media (max-width: $tablet) {
      opacity: 1;
      visibility: visible;
      pointer-events: all;
    }
  }

  &__list {
    display: flex;
    gap: 0.2rem;
    align-items: center;
    list-style: none;
    margin: 0;
    padding: 0;

    @media (max-width: $tablet) {
      flex-direction: column;
      gap: 0.8rem;
      flex-shrink: 0;
      align-items: flex-start;
    }
  }

  &__link {
    display: block;
    padding: 1.5rem 1.6rem;
    border-radius: 50px;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1.1;
    color: $white;
    transition: background-color 150ms ease, color 150ms ease;
    text-decoration: none;
    white-space: nowrap;

    @media (max-width: $tablet) {
      font-size: 2.4rem;
      font-weight: 600;
      padding: 1.2rem 1.6rem;
      white-space: normal;
    }

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &__link:not(.nav__link--active):hover {
    @media (hover: hover) {
      background-color: rgba($white, 0.12);
    }
  }

  &__link--active {
    background: $festival-blue-100;
  }

  &__link:focus-visible {
    outline: 0.2rem solid $white;
    outline-offset: 0.2rem;
  }
}
</style>
