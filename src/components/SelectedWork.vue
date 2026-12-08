<script setup>
import { computed } from 'vue'
import { works } from '../data/works.js'
import SectionLabel from './SectionLabel.vue'
import WorkCard from './WorkCard.vue'

const emit = defineEmits(['open'])

const featured = computed(() => works.filter((w) => w.featured > 0).sort((a, b) => a.featured - b.featured))
const count = computed(() => String(featured.value.length).padStart(2, '0'))

const open = (index, trigger) => emit('open', { list: featured.value, index, trigger })
</script>

<template>
  <section id="work" class="section container">
    <SectionLabel title="Selected Work" :meta="count" />
    <div class="grid">
      <WorkCard
        v-for="(work, i) in featured"
        :key="work.slug"
        v-reveal="(i % 3) * 0.08"
        :work="work"
        size="lg"
        @open="open(i, $event)"
      />
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-top: 40px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 44px 24px;
}
@media (max-width: 900px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 36px 16px;
  }
}
@media (max-width: 520px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
