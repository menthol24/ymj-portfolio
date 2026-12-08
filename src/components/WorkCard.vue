<script setup>
import { workAsset } from '../utils/asset.js'
import { workMeta } from '../data/categories.js'

const props = defineProps({
  work: { type: Object, required: true },
  size: { type: String, default: 'lg' }, // lg: 대표작, sm: 아카이브
})
defineEmits(['open'])

// 상세페이지는 윗부분(첫 화면) 기준, 나머지는 가운데 기준으로 자름
const position = props.work.category === 'detail' ? 'top' : 'center'
</script>

<template>
  <button type="button" class="card" :class="`card--${size}`" @click="$emit('open', $event.currentTarget)">
    <span class="card__thumb">
      <img
        :src="workAsset(work, work.thumb)"
        :alt="work.title"
        :style="{ objectPosition: position }"
        width="800"
        height="800"
        loading="lazy"
        decoding="async"
      />
    </span>
    <span class="card__cap">
      <strong>{{ work.title }}</strong>
      <span>{{ workMeta(work) }}</span>
    </span>
  </button>
</template>

<style scoped>
.card {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.card__thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--c-thumb);
}
.card__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.08);
  transition: transform 1.4s var(--ease-out);
}
/* 등장할 때 살짝 줌아웃 */
.rv.is-in .card__thumb img {
  transform: scale(1);
}
.rv.is-in:hover .card__thumb img {
  transform: scale(1.03);
  transition-duration: 0.6s;
}
.card__cap {
  display: block;
  margin-top: 12px;
}
.card__cap strong {
  display: block;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.45;
}
.card__cap span {
  display: block;
  margin-top: 3px;
  font-size: 13px;
  color: var(--c-muted);
}
.card--sm .card__cap strong {
  font-size: 14px;
}
.card--sm .card__cap span {
  font-size: 12px;
}
</style>
