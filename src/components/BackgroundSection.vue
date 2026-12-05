<template>
  <section id="background" class="section">
    <div class="container">
      <SectionHeader index="06" eyebrow="Background" title="Education & languages" />

      <div class="background-grid">
        <div class="column" v-reveal>
          <h3 class="column-title"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Education</h3>
          <article v-for="entry in education" :key="entry.school" class="entry card">
            <span class="period">{{ entry.period }}</span>
            <h4>{{ entry.school }}</h4>
            <p>{{ entry.degree }}</p>
            <span class="place"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> {{ entry.place }}</span>
          </article>
        </div>

        <div class="column" v-reveal="120">
          <h3 class="column-title"><i class="fa-solid fa-language" aria-hidden="true"></i> Languages</h3>
          <article v-for="language in spokenLanguages" :key="language.name" class="entry card">
            <div class="language-head">
              <h4>{{ language.name }}</h4>
              <span class="period">{{ language.level }}</span>
            </div>
            <div
              class="meter"
              role="meter"
              :aria-label="`${language.name} level`"
              :aria-valuenow="language.value"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span :style="{ width: `${language.value}%` }"></span>
            </div>
            <p>{{ language.note }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue'
import { education, spokenLanguages } from '../data/profile'
</script>

<style scoped>
.background-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
}

.column {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.column-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.column-title i {
  color: var(--accent);
  font-size: 15px;
}

.entry {
  padding: 22px 24px;
}

.period {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 12px;
}

.entry h4 {
  margin-top: 4px;
  font-size: 19px;
}

.entry p {
  margin-top: 6px;
  color: var(--text-muted);
  font-size: 15px;
}

.place {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  color: var(--text-faint);
  font-size: 13px;
}

.language-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.language-head h4 {
  margin-top: 0;
}

.meter {
  height: 4px;
  margin: 14px 0 12px;
  overflow: hidden;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.07);
}

.meter span {
  display: block;
  height: 100%;
  border-radius: 4px;
  background: var(--accent-grad);
}

.entry .meter + p {
  margin-top: 0;
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 860px) {
  .background-grid {
    grid-template-columns: 1fr;
  }
}
</style>
