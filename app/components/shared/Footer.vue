<script setup>
import Image from '~/components/ui/Image.vue'

defineProps({
  footerData: { type: Object, required: true },
  docs: { type: Object, required: true },
})
</script>

<template>
  <footer id="contact" class="footer" aria-label="Контакты и документы">
    <div class="footer__art" aria-hidden="true">
      <Image class="footer__pattern" src="/images/pattern.svg" width="700" height="468" />
    </div>

    <Container wide class="footer__container">
      <div class="footer__layout">
        <div class="footer__contacts">
          <div class="footer__addresses">
            <div v-for="contact in footerData.contacts" :key="contact.email" class="footer__contact">
              <span class="footer__contact-label">{{ contact.label }}</span>
              <a class="footer__contact-email" :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </div>
          </div>

          <div class="footer__accreditation">
            <p class="footer__accreditation-intro">{{ footerData.accreditation.intro }}</p>
            <ul class="footer__accreditation-list">
              <li v-for="requirement in footerData.accreditation.requirements" :key="requirement">
                {{ requirement }}
              </li>
            </ul>
          </div>

          <nav class="footer__socials" aria-label="Социальные сети">
            <a
              v-for="social in footerData.socials"
              :key="social.label"
              class="footer__social-link"
              :href="social.href"
              :aria-label="social.label"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image :src="social.icon" :width="32" :height="32" />
            </a>
          </nav>
        </div>

        <div class="footer__documents">
          <h2 class="footer__documents-title">Документы</h2>
          <ul class="footer__document-list">
            <li v-for="(doc, id) in docs" :key="id" class="footer__document-item">
              <a class="footer__document-link" :href="doc.href" target="_blank" rel="noopener noreferrer">
                <span class="footer__document-icon" aria-hidden="true">
                  <Image src="/images/doc.svg" alt="" :width="18" :height="18" />
                </span>
                <span class="footer__document-label">{{ doc.label }}</span>
                <Image
                  class="footer__document-arrow"
                  src="/images/arrow-down.svg"
                  alt=""
                  :width="12"
                  :height="14"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </footer>
</template>

<style lang="scss">
@use 'sass:color';

.footer {
  position: relative;
  padding: 12rem 0 8rem;
  background: linear-gradient(
    75deg,
    color.mix($festival-blue-200, $festival-blue-300, 25%),
    color.mix($festival-blue-200, $festival-blue-300, 75%)
  );

  @media (max-width: $tablet) {
    padding: 9rem 0 8rem;
  }

  @media (max-width: $mobile) {
    padding: 7rem 0 6.4rem;
  }
  &__art {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }
  &__pattern {
    position: absolute;
    top: 50%;
    right: 0;
    width: 70rem;
    height: auto;
    max-width: none;
    transform: translateY(-50%);

    @media (max-width: $mobile) {
      width: min(42rem, 100%);
    }
  }
  &__container.container {
    position: relative;

    @media (max-width: $laptop) {
      width: 100%;
      min-width: 0;
      max-width: 100%;
      padding: 0 4rem;
      box-sizing: border-box;
    }
    @media (max-width: $tablet) {
      padding: 0 2.8rem;
    }
    @media (max-width: $mobile) {
      padding: 0 2rem;
    }
  }
  &__layout {
    display: flex;
    justify-content: space-between;
    gap: 4.8rem;
    @media (max-width: $tablet) {
      flex-direction: column;
      gap: 5rem;
    }
    @media (max-width: $mobile) {
      gap: 4rem;
    }
  }
  &__contacts {
    display: flex;
    width: 58.8rem;
    min-width: 0;
    flex-direction: column;
    gap: 2.8rem;
    @media (max-width: $tablet) {
      width: 100%;
      gap: 2.4rem;
    }
    @media (max-width: $mobile) {
      gap: 2.8rem;
    }
  }
  &__addresses {
    display: flex;
    gap: inherit;
    @media (max-width: $mobile) {
      flex-direction: column;
    }
  }
  &__contact {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 1.4rem;
  }
  &__contact-label {
    margin: 0;
    color: $blue-50;
    font-family: $golos-text;
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1.3rem;
  }
  &__documents-title {
    margin: 0 0 1rem;
    color: $blue-50;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 500;
    line-height: 1.3rem;
  }
  &__contact-email {
    color: $white;
    font-family: $finlandica-text;
    font-size: 2.8rem;
    font-weight: 600;
    line-height: 3rem;
    text-decoration: none;
    white-space: nowrap;
    &:hover {
      text-decoration: underline;
    }
    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.3rem;
    }
    @media (max-width: $mobile) {
      font-size: 2.4rem;
    }
  }
  &__accreditation {
    color: $blue-50;
    font-family: $finlandica-text;
    font-size: 1.6rem;
    overflow-wrap: break-word;
  }
  &__accreditation-intro {
    margin: 0 0 1rem;
    font-weight: 600;
    line-height: 1.2;
  }
  &__accreditation-list {
    margin: 0;
    padding-inline-start: 2.4rem;
    font-weight: 500;
    line-height: 1.3;
    list-style: disc;
  }
  &__socials {
    display: flex;
    width: 100%;
    max-width: 26rem;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.2rem;
    @media (max-width: $mobile) {
      margin-top: 0.4rem;
    }
  }
  &__social-link {
    display: inline-flex;
    width: 3.2rem;
    height: 3.2rem;
    flex: 0 0 3.2rem;
    border-radius: 50%;
    &:hover {
      opacity: 0.8;
    }
    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.4rem;
    }
  }
  &__document-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  &__document-item {
    border-bottom: 0.1rem solid rgba($white, 0.16);
    &:last-child {
      border-bottom: 0;
    }
  }
  &__document-link {
    display: flex;
    min-height: 6.4rem;
    align-items: center;
    gap: 1.4rem;
    padding: 1.2rem 0;
    color: $white;
    text-decoration: none;
    &:hover .footer__document-label {
      text-decoration: underline;
    }
    &:focus-visible {
      outline: 0.2rem solid $white;
      outline-offset: 0.2rem;
    }
    @media (max-width: $mobile) {
      gap: 1.2rem;
    }
  }
  &__document-icon {
    display: inline-flex;
    width: 4rem;
    height: 4rem;
    flex: 0 0 4rem;
    align-items: center;
    justify-content: center;
    border-radius: 2rem;
    background: rgba($white, 0.16);
  }
  &__document-label {
    flex: 1 1 auto;
    color: $white;
    font-family: $finlandica-text;
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.2;
  }
  &__document-arrow {
    display: block;
    width: 1.2rem;
    height: 1.4rem;
    flex: 0 0 1.2rem;
  }
  &__documents {
    width: 48.6rem;
    min-width: 0;
    @media (max-width: $tablet) {
      width: 100%;
      max-width: 65rem;
    }
  }
}
</style>
