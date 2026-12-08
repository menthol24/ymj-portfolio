<script setup>
// 메일 주소 복사 버튼 + 이력서 버튼 (히어로와 연락처에서 같이 사용)
import { ref } from 'vue'
import { profile } from '../data/profile.js'
import { publicAsset } from '../utils/asset.js'

defineProps({
  resumeLabel: { type: String, default: '이력서 PDF' },
})

const copied = ref(false)
let timer = null

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
  } catch {
    // http 환경 등 clipboard API를 못 쓸 때 대체 방법
    const ta = document.createElement('textarea')
    ta.value = profile.email
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 1800)
}
</script>

<template>
  <div class="btn-row">
    <!-- 주소·아이콘 어디를 눌러도 복사 -->
    <button
      type="button"
      class="btn btn--solid mail"
      :class="{ 'is-copied': copied }"
      :aria-label="`메일 주소 복사: ${profile.email}`"
      @click="copyEmail"
    >
      <span class="mail__text">{{ profile.email }}</span>
      <span class="mail__icon" aria-hidden="true">
        <!-- 복사 아이콘 -->
        <svg v-if="!copied" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4">
          <rect x="5.2" y="5.2" width="8.3" height="8.3" rx="1.2" />
          <path d="M10.8 5.2V3.7c0-.66-.54-1.2-1.2-1.2H3.7c-.66 0-1.2.54-1.2 1.2v5.9c0 .66.54 1.2 1.2 1.2h1.5" />
        </svg>
        <!-- 복사 완료 체크 -->
        <svg v-else viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 8.5l3.2 3L13 4.5" />
        </svg>
      </span>
      <span class="mail__tip" aria-hidden="true">복사했어요</span>
    </button>
    <span class="sr-only" aria-live="polite">{{ copied ? '메일 주소를 복사했어요' : '' }}</span>

    <a v-if="profile.resume" class="btn btn--line" :href="publicAsset(profile.resume)" target="_blank" rel="noopener">
      {{ resumeLabel }}
    </a>
  </div>
</template>

<style scoped>
.mail {
  position: relative;
  padding: 0;
  gap: 0;
  align-items: stretch;
}
.mail__text {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
}
.mail__icon {
  display: grid;
  place-items: center;
  width: 50px;
  flex: none;
  /* 주소와 아이콘 사이 얇은 구분선 */
  border-left: 1px solid rgba(255, 255, 255, 0.22);
  transition: border-color 0.25s;
}
.mail:hover .mail__icon {
  border-left-color: rgba(0, 0, 0, 0.14);
}
.mail__icon svg {
  width: 17px;
  height: 17px;
}

/* 복사 완료 말풍선 (아이콘 위) */
.mail__tip {
  position: absolute;
  bottom: calc(100% + 10px);
  right: 25px;
  padding: 6px 10px;
  background: var(--c-text);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(50%, 4px);
  transition:
    opacity 0.2s,
    transform 0.2s;
}
.mail.is-copied .mail__tip {
  opacity: 1;
  transform: translate(50%, 0);
}

@media (max-width: 560px) {
  .btn-row .mail {
    padding: 0;
  }
  .mail__text {
    flex: 1 1 auto;
  }
}
</style>
