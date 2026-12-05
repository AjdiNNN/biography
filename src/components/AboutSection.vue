<template>
  <section id="about" class="section">
    <div class="container">
      <SectionHeader index="01" eyebrow="About">
        From game mods to <span class="gradient-text">shipped games</span>
      </SectionHeader>

      <div class="about-grid">
        <div class="story" v-reveal>
          <p v-for="(paragraph, index) in about.paragraphs" :key="index">{{ paragraph }}</p>
          <div class="focus">
            <span class="focus-label">Focus</span>
            <div class="tags">
              <span v-for="item in about.focus" :key="item" class="tag">{{ item }}</span>
            </div>
          </div>
        </div>

        <aside class="facts card" v-reveal="120">
          <dl>
            <div v-if="age">
              <dt>Age</dt>
              <dd>{{ age }}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{{ profile.location }}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a :href="`mailto:${profile.email}`">{{ profile.email }}</a></dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a :href="`tel:${profile.phone.replace(/\s/g, '')}`">{{ profile.phone }}</a></dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd class="status"><span class="status-dot" aria-hidden="true"></span>{{ profile.status }}</dd>
            </div>
          </dl>
          <a :href="profile.resume" class="btn resume" download>
            Download resume <i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i>
          </a>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue'
import { about, profile, yearsSince } from '../data/profile'

const age = yearsSince(profile.birthDate)
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: start;
  gap: 48px;
}

.story p {
  color: var(--text-muted);
  font-size: 17px;
  line-height: 1.8;
}

.story p + p {
  margin-top: 20px;
}

.story p:first-child {
  color: var(--text);
  font-size: 20px;
  line-height: 1.6;
}

.focus {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 32px;
}

.focus-label {
  color: var(--text-faint);
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.facts {
  padding: 28px;
}

dl {
  margin: 0;
}

dl > div {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border);
}

dl > div:first-child {
  padding-top: 0;
}

dt {
  color: var(--text-faint);
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  line-height: 1.9;
  text-transform: uppercase;
}

dd {
  margin: 0;
  overflow-wrap: anywhere;
  font-weight: 500;
}

dd a {
  transition: color 0.2s ease;
}

dd a:hover {
  color: var(--accent);
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
  box-shadow: 0 0 12px var(--success);
}

.resume {
  width: 100%;
  margin-top: 24px;
}

@media (max-width: 960px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
