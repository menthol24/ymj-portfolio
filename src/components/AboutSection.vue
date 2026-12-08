<script setup>
import { profile } from '../data/profile.js'
import SectionLabel from './SectionLabel.vue'

const mainCerts = profile.certificates.slice(0, 2)
const restCerts = profile.certificates.slice(2)
</script>

<template>
  <section id="about" class="section container">
    <SectionLabel title="About" :meta="profile.aboutMeta" />
    <div class="about">
      <div v-reveal class="about__intro">
        <p class="lead">{{ profile.about }}</p>
        <ul class="tools" aria-label="사용 툴">
          <li v-for="t in profile.tools" :key="t">{{ t }}</li>
        </ul>
      </div>

      <div class="rows">
        <div v-for="(c, i) in profile.career" :key="c.period" v-reveal="i * 0.08" class="row">
          <span class="row__when">{{ c.period }}</span>
          <div>
            <strong>{{ c.company }}</strong>
            <span v-if="c.position" class="row__pos">{{ c.position }}</span>
            <p>{{ c.summary }}</p>
          </div>
        </div>
        <div v-reveal="profile.career.length * 0.08" class="row">
          <span class="row__when">자격</span>
          <div>
            <strong>{{ mainCerts.join(' · ') }}</strong>
            <p v-if="restCerts.length">{{ restCerts.join(' · ') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-top: 140px;
}
.about {
  display: grid;
  grid-template-columns: 1fr 1.6fr;
  gap: 56px;
}
.lead {
  margin: 0;
  font-size: 18px;
  line-height: 1.8;
  color: #333;
}
.tools {
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  line-height: 1.9;
  color: var(--c-muted);
}
.row {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid var(--c-line);
}
.row:first-child {
  border-top: 1px solid var(--c-line);
}
.row__when {
  font-size: 14px;
  color: var(--c-muted);
}
.row strong {
  font-size: 15px;
  font-weight: 600;
}
.row__pos {
  margin-left: 6px;
  font-size: 14px;
  color: var(--c-muted);
}
.row p {
  margin: 4px 0 0;
  font-size: 13px;
  color: #777;
}

@media (max-width: 820px) {
  .about {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
@media (max-width: 520px) {
  .row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
