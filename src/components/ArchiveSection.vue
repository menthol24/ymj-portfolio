<script setup>
import { computed, ref } from 'vue'
import { works } from '../data/works.js'
import { categories } from '../data/categories.js'
import SectionLabel from './SectionLabel.vue'
import WorkCard from './WorkCard.vue'

const emit = defineEmits(['open'])

const PAGE = 12
const active = ref('all')
const shown = ref(PAGE)

// 아카이브는 전체 작업. 대표작은 위에서 이미 봤으니 각 분류의 뒤쪽에 배치
const ordered = computed(() => [...works.filter((w) => !w.featured), ...works.filter((w) => w.featured)])
const filtered = computed(() =>
  active.value === 'all' ? ordered.value : ordered.value.filter((w) => w.category === active.value),
)
const visible = computed(() => filtered.value.slice(0, shown.value))
const remaining = computed(() => filtered.value.length - visible.value.length)

const chips = computed(() => [
  { key: 'all', label: '전체', count: works.length },
  ...categories.map((c) => ({ ...c, count: works.filter((w) => w.category === c.key).length })),
])

function select(key) {
  active.value = key
  shown.value = PAGE
}

const open = (index, trigger) => emit('open', { list: filtered.value, index, trigger })
</script>

<template>
  <section id="archive" class="section container">
    <SectionLabel title="Archive" :meta="`${works.length}`" />

    <div v-reveal class="chips" role="tablist" aria-label="작업 분류">
      <button
        v-for="chip in chips"
        :key="chip.key"
        type="button"
        role="tab"
        class="chip"
        :class="{ 'is-on': active === chip.key }"
        :aria-selected="active === chip.key"
        @click="select(chip.key)"
      >
        {{ chip.label }} <span>{{ chip.count }}</span>
      </button>
    </div>

    <div class="grid">
      <WorkCard
        v-for="(work, i) in visible"
        :key="`${active}-${work.slug}`"
        v-reveal="(i % 4) * 0.06"
        :work="work"
        size="sm"
        @open="open(i, $event)"
      />
    </div>

    <button v-if="remaining > 0" type="button" class="more" @click="shown += PAGE">
      더 보기 <span>({{ remaining }})</span>
    </button>
  </section>
</template>

<style scoped>
.section {
  padding-top: 120px;
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: -8px 0 32px;
}
.chip {
  padding: 7px 14px;
  border: 1px solid var(--c-line-strong);
  border-radius: 99px;
  background: #fff;
  font-size: 13px;
  color: #555;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}
.chip span {
  margin-left: 2px;
  color: var(--c-faint);
}
.chip:hover {
  border-color: var(--c-text);
}
.chip.is-on {
  background: var(--c-text);
  border-color: var(--c-text);
  color: #fff;
}
.chip.is-on span {
  color: rgba(255, 255, 255, 0.6);
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px 16px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (max-width: 600px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 12px;
  }
}

.more {
  display: block;
  margin: 48px auto 0;
  padding: 13px 30px;
  border: 1px solid var(--c-line-strong);
  border-radius: 99px;
  background: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.2s;
}
.more span {
  color: var(--c-faint);
}
.more:hover {
  border-color: var(--c-text);
}
</style>
