<script setup>
// 섹션 제목줄: 위쪽 선이 왼쪽에서 오른쪽으로 그어지며 나타남
defineProps({
  title: { type: String, required: true },
  meta: { type: String, default: '' },
})
</script>

<template>
  <div v-reveal class="label">
    <h2>{{ title }}</h2>
    <span v-if="meta">{{ meta }}</span>
  </div>
</template>

<style scoped>
.label {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-top: 14px;
  margin-bottom: 32px;
  /* 선만 그려지고 글자는 같이 페이드 */
  transform: none !important;
}
.label::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: var(--c-text);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.1s var(--ease-inout);
}
.label.is-in::before {
  transform: scaleX(1);
}
h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
span {
  font-size: 13px;
  color: var(--c-faint);
}
</style>
