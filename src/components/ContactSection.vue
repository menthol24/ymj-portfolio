<script setup>
import { profile } from '../data/profile.js'
import SectionLabel from './SectionLabel.vue'
import ContactButtons from './ContactButtons.vue'

const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <section id="contact" class="section container">
    <SectionLabel title="Contact" />
    <div v-reveal class="contact">
      <h2 class="contact__title">함께 일할 기회를 기다립니다.</h2>
      <ContactButtons resume-label="이력서 PDF 다운로드" />
      <p class="contact__sub">{{ profile.phone }}</p>
    </div>

    <footer class="foot">
      <span>© 2026 {{ profile.nameEn }}</span>
      <button type="button" @click="toTop">↑ Top</button>
    </footer>
  </section>
</template>

<style scoped>
.section {
  padding-top: 160px;
}
.contact__title {
  margin: 24px 0 36px;
  font-size: clamp(28px, 3.4vw, 44px);
  line-height: 1.3;
  font-weight: 600;
  letter-spacing: -0.03em;
}
.contact__sub {
  margin: 24px 0 0;
  font-size: 14px;
  color: var(--c-muted);
}
.foot {
  display: flex;
  justify-content: space-between;
  margin-top: 120px;
  padding: 24px 0 32px;
  border-top: 1px solid var(--c-line);
  font-size: 12px;
  letter-spacing: 0.04em;
  color: var(--c-faint);
}
.foot button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 12px;
  letter-spacing: inherit;
  cursor: pointer;
}
.foot button:hover {
  color: var(--c-text);
}
</style>
