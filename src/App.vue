<script setup>
import { nextTick, ref } from 'vue'
import HeroSection from './components/HeroSection.vue'
import SelectedWork from './components/SelectedWork.vue'
import ArchiveSection from './components/ArchiveSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import WorkModal from './components/WorkModal.vue'

// 작업 보기 창 상태: 어느 목록(대표작/아카이브 필터 결과)에서 몇 번째를 열었는지
const modal = ref({ open: false, list: [], index: 0 })
let lastTrigger = null

function openWork({ list, index, trigger }) {
  lastTrigger = trigger
  modal.value = { open: true, list, index }
}

async function closeWork() {
  modal.value.open = false
  await nextTick()
  // 닫으면 클릭했던 썸네일로 포커스 복귀
  lastTrigger?.focus?.({ preventScroll: true })
}
</script>

<template>
  <main>
    <HeroSection />
    <SelectedWork @open="openWork" />
    <ArchiveSection @open="openWork" />
    <AboutSection />
    <ContactSection />
  </main>

  <WorkModal
    v-model:index="modal.index"
    :open="modal.open"
    :list="modal.list"
    @close="closeWork"
  />
</template>
