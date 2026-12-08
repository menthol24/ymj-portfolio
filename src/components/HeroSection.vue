<script setup>
import { profile } from '../data/profile.js'
import ContactButtons from './ContactButtons.vue'
</script>

<template>
  <section class="hero container" aria-label="소개">
    <div class="hero__top fade" style="--d: 0s">
      <strong>{{ profile.nameEn }}</strong>
      <span>{{ profile.heroMeta }}</span>
    </div>

    <h1 class="hero__title">
      <span v-for="(line, i) in profile.headline" :key="i" class="hero__line">
        <span :style="{ animationDelay: `${0.15 + i * 0.12}s` }">{{ line }}</span>
      </span>
    </h1>

    <div class="hero__bottom fade" style="--d: 0.6s">
      <p>{{ profile.intro }}</p>
      <ContactButtons />
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 48px;
  padding-top: 32px;
  padding-bottom: 40px;
}

.hero__top {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--c-muted);
}
.hero__top strong {
  color: var(--c-text);
  font-weight: 600;
  letter-spacing: 0.08em;
}

.hero__title {
  margin: 0;
  font-size: clamp(30px, 4.2vw, 56px);
  line-height: 1.36;
  font-weight: 600;
  letter-spacing: -0.035em;
}
/* 한 줄씩 아래에서 올라오는 등장 */
.hero__line {
  display: block;
  overflow: hidden;
}
.hero__line > span {
  display: block;
  transform: translateY(105%);
  animation: line-up 1.1s var(--ease-out) forwards;
  /* 좁은 화면에서 줄이 넘칠 때 단어가 한 줄에 홀로 남지 않게 균형 있게 나눔 */
  text-wrap: balance;
}
@keyframes line-up {
  to {
    transform: none;
  }
}

.hero__bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
  flex-wrap: wrap;
}
.hero__bottom p {
  margin: 0;
  max-width: 460px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--c-sub);
}

.fade {
  opacity: 0;
  animation: fade-in 1s ease forwards;
  animation-delay: var(--d);
}
@keyframes fade-in {
  to {
    opacity: 1;
  }
}
</style>
