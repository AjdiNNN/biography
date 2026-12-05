<template>
  <section id="skills" class="section">
    <div class="container">
      <SectionHeader
        index="03"
        eyebrow="Skills"
        title="Toolbox"
        :lede="`${years}+ years of Unity across mobile, PC and open worlds, plus the languages I picked up along the way.`"
      />

      <h3 class="group-title" v-reveal><i class="fa-brands fa-unity" aria-hidden="true"></i> Unity expertise</h3>
      <div class="expertise">
        <article
          v-for="(item, index) in unityExpertise"
          :key="item.title"
          class="expertise-item card"
          v-reveal="(index % 4) * 60"
        >
          <i :class="item.icon" aria-hidden="true"></i>
          <h4>{{ item.title }}</h4>
          <p>{{ item.text }}</p>
        </article>
      </div>

      <h3 class="group-title" v-reveal><i class="fa-solid fa-code" aria-hidden="true"></i> Programming languages</h3>
      <div class="languages">
        <article
          v-for="(language, index) in programmingLanguages"
          :key="language.name"
          class="language card"
          v-reveal="(index % 3) * 60"
        >
          <div class="language-head">
            <img :src="iconUrl(language.icon)" :alt="''" width="40" height="40" loading="lazy" />
            <div>
              <h4>{{ language.name }}</h4>
              <span class="level">{{ language.level }}</span>
            </div>
          </div>
          <div
            class="meter"
            role="meter"
            :aria-label="`${language.name} proficiency`"
            :aria-valuenow="language.value"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span :style="{ width: `${language.value}%` }"></span>
          </div>
          <p>{{ language.note }}</p>
        </article>
      </div>

      <h3 class="group-title" v-reveal><i class="fa-solid fa-toolbox" aria-hidden="true"></i> Tools & platforms</h3>
      <div class="tags tool-cloud" v-reveal>
        <span v-for="tool in tools" :key="tool" class="tag">{{ tool }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue'
import { profile, programmingLanguages, tools, unityExpertise, yearsSince } from '../data/profile'

const years = yearsSince(profile.unitySince)
const icons = import.meta.glob('../assets/*.webp', { eager: true, import: 'default' })
const iconUrl = (name) => icons[`../assets/${name}.webp`]
</script>

<style scoped>
.group-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 56px 0 20px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.group-title:first-of-type {
  margin-top: 0;
}

.group-title i {
  color: var(--accent);
  font-size: 15px;
}

.expertise {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.expertise-item {
  padding: 24px;
}

.expertise-item:hover {
  background: var(--surface-hover);
  transform: translateY(-3px);
}

.expertise-item i {
  color: var(--accent);
  font-size: 20px;
}

.expertise-item h4 {
  margin-top: 16px;
  font-size: 17px;
}

.expertise-item p {
  margin-top: 8px;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.65;
}

.languages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.language {
  padding: 22px;
}

.language-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.language-head img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.language-head h4 {
  font-size: 18px;
}

.level {
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 12px;
}

.meter {
  height: 4px;
  margin: 18px 0 14px;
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

.language p {
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.6;
}

.tool-cloud .tag {
  padding: 7px 14px;
  font-size: 13px;
}

@media (max-width: 1040px) {
  .expertise {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .languages {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .expertise,
  .languages {
    grid-template-columns: 1fr;
  }
}
</style>
