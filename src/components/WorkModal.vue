<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { workAsset } from '../utils/asset.js'
import { workMeta } from '../data/categories.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  list: { type: Array, default: () => [] },
  index: { type: Number, default: 0 },
})
const emit = defineEmits(['close', 'update:index'])

const viewEl = ref(null)
const closeEl = ref(null)

const work = computed(() => props.list[props.index] ?? null)
const total = computed(() => props.list.length)
const pad = (n) => String(n).padStart(2, '0')

// 비어 있는 항목은 숨김
const meta = computed(() =>
  work.value
    ? [
        ['클라이언트', work.value.client],
        ['역할', work.value.role],
        ['연도', work.value.year],
      ].filter(([, v]) => v)
    : [],
)

function go(step) {
  if (!total.value) return
  emit('update:index', (props.index + step + total.value) % total.value)
}

function onKey(e) {
  if (e.key === 'Escape') emit('close')
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

// 뒤 페이지 스크롤 잠금 (스크롤바가 사라져 화면이 밀리지 않게 보정)
function lockScroll(lock) {
  const html = document.documentElement
  if (lock) {
    const gap = window.innerWidth - html.clientWidth
    html.style.overflow = 'hidden'
    document.body.style.paddingRight = gap ? `${gap}px` : ''
  } else {
    html.style.overflow = ''
    document.body.style.paddingRight = ''
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    lockScroll(isOpen)
    if (isOpen) {
      window.addEventListener('keydown', onKey)
      await nextTick()
      closeEl.value?.focus({ preventScroll: true })
    } else {
      window.removeEventListener('keydown', onKey)
    }
  },
)

// 다른 작업으로 넘어가면 맨 위부터
watch(
  () => props.index,
  () => {
    if (viewEl.value) viewEl.value.scrollTop = 0
    // 모바일에서는 창 전체가 스크롤되므로 같이 올림
    viewEl.value?.closest('.sheet')?.scrollTo?.({ top: 0 })
  },
)

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  lockScroll(false)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open && work" class="overlay" @click.self="emit('close')">
        <div class="sheet" role="dialog" aria-modal="true" :aria-label="work.title">
          <aside class="info">
            <p class="info__cat">{{ workMeta(work) }}</p>
            <h3 class="info__title">{{ work.title }}</h3>

            <dl v-if="meta.length" class="info__meta">
              <template v-for="[k, v] in meta" :key="k">
                <dt>{{ k }}</dt>
                <dd>{{ v }}</dd>
              </template>
            </dl>
            <p v-if="work.description" class="info__desc">{{ work.description }}</p>

            <nav class="info__nav" aria-label="작업 이동">
              <span class="info__count">{{ pad(index + 1) }} / {{ pad(total) }}</span>
              <div>
                <button type="button" @click="go(-1)">← 이전</button>
                <button type="button" @click="go(1)">다음 →</button>
              </div>
            </nav>
          </aside>

          <div ref="viewEl" class="view" :class="`view--${work.category}`">
            <div class="view__stack">
              <img
                v-for="(img, i) in work.images"
                :key="`${work.slug}-${img.file}`"
                :src="workAsset(work, img.file)"
                :width="img.w"
                :height="img.h"
                :alt="i === 0 ? work.title : ''"
                :loading="i < 2 ? 'eager' : 'lazy'"
                decoding="async"
              />
            </div>
          </div>

          <button ref="closeEl" type="button" class="close" aria-label="닫기" @click="emit('close')">
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: rgba(20, 20, 20, 0.55);
}

/* 창은 고정, 오른쪽 이미지 영역만 스크롤 */
.sheet {
  position: relative;
  display: grid;
  grid-template-columns: 300px 1fr;
  width: 100%;
  max-width: 1160px;
  height: 100%;
  max-height: 940px;
  overflow: hidden;
  border-radius: 14px;
  background: #fff;
}

/* ----- 왼쪽 정보 ----- */
.info {
  display: flex;
  flex-direction: column;
  padding: 36px 28px 28px;
  border-right: 1px solid var(--c-line);
  overflow-y: auto;
}
.info__cat {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--c-muted);
}
.info__title {
  margin: 0;
  font-size: 22px;
  line-height: 1.4;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.info__meta {
  margin: 28px 0 0;
  font-size: 13px;
}
.info__meta dt {
  margin-top: 14px;
  color: var(--c-muted);
}
.info__meta dd {
  margin: 3px 0 0;
  font-size: 14px;
  font-weight: 500;
}
.info__desc {
  margin: 28px 0 0;
  padding-top: 20px;
  border-top: 1px solid var(--c-line);
  font-size: 14px;
  line-height: 1.75;
  color: #555;
  white-space: pre-line;
}
.info__nav {
  margin-top: auto;
  padding-top: 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}
.info__count {
  color: var(--c-faint);
  letter-spacing: 0.04em;
}
.info__nav div {
  display: flex;
  gap: 14px;
}
.info__nav button {
  padding: 0;
  border: 0;
  background: none;
  font-size: 13px;
  color: var(--c-sub);
  cursor: pointer;
}
.info__nav button:hover {
  color: var(--c-text);
}

/* ----- 오른쪽 이미지 ----- */
.view {
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--c-view);
}
.view__stack {
  margin: 0 auto;
}
.view img {
  width: 100%;
  height: auto;
}
/* 상세페이지: 조각 이미지를 이어 붙여 한 장처럼 */
.view--detail .view__stack {
  max-width: 760px;
  background: #fff;
}
/* 카드뉴스·편집물: 장마다 간격 */
.view--sns .view__stack,
.view--editorial .view__stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px;
}
.view--sns .view__stack {
  max-width: 680px;
}

/* 얇고 둥근 스크롤바 (위아래 화살표 없음)
   크롬은 scrollbar-width를 쓰면 기본 스크롤바(화살표 포함)로 그리므로
   크롬·엣지·사파리는 ::-webkit-scrollbar로, 파이어폭스만 표준 속성으로 */
.view::-webkit-scrollbar,
.info::-webkit-scrollbar {
  width: 6px;
}
.view::-webkit-scrollbar-button,
.info::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}
.view::-webkit-scrollbar-track,
.info::-webkit-scrollbar-track {
  background: transparent;
}
.view::-webkit-scrollbar-thumb,
.info::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.16);
  border: 1px solid transparent;
  border-radius: 99px;
  background-clip: padding-box;
}
.view:hover::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.28);
}
.view::-webkit-scrollbar-thumb:hover {
  background-color: rgba(0, 0, 0, 0.4);
}
@supports not selector(::-webkit-scrollbar) {
  .view,
  .info {
    scrollbar-width: thin;
    scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
  }
}

/* ----- 닫기 버튼: 평소엔 반투명, 올리면 불투명 ----- */
.close {
  position: absolute;
  top: 18px;
  right: 22px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: var(--c-text);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
  opacity: 0.4;
  cursor: pointer;
  transition:
    opacity 0.25s,
    transform 0.25s;
}
.close:hover,
.close:focus-visible {
  opacity: 1;
}
.close:active {
  transform: scale(0.94);
}
.close svg {
  display: block;
  width: 14px;
  height: 14px;
}

/* ----- 열고 닫는 애니메이션 ----- */
.modal-enter-active,
.modal-leave-active {
  transition: background-color 0.45s ease;
}
.modal-enter-active .sheet,
.modal-leave-active .sheet {
  transition:
    opacity 0.35s ease,
    transform 0.45s var(--ease-out);
}
.modal-enter-from,
.modal-leave-to {
  background-color: rgba(20, 20, 20, 0);
}
.modal-enter-from .sheet,
.modal-leave-to .sheet {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

/* ----- 모바일: 꽉 찬 화면, 창 전체가 스크롤 ----- */
@media (max-width: 820px) {
  .overlay {
    padding: 0;
  }
  .sheet {
    display: block;
    max-height: none;
    border-radius: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .info {
    padding: 28px 22px 24px;
    border-right: 0;
    border-bottom: 1px solid var(--c-line);
    overflow: visible;
  }
  .info__title {
    padding-right: 48px;
  }
  .info__nav {
    padding-top: 24px;
  }
  .view {
    overflow: visible;
  }
  .view--sns .view__stack,
  .view--editorial .view__stack {
    padding: 16px;
    gap: 12px;
  }
  .close {
    position: fixed;
    top: 16px;
    right: 16px;
    opacity: 0.85;
  }
}
</style>
