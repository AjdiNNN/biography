<template>
  <section id="experience" class="section">
    <div class="container">
      <SectionHeader
        index="02"
        eyebrow="Experience"
        title="Where I've built games"
        lede="Four studios, from freelance mobile games and an open-world fitness game to a rewards and companion app I build from client to backend."
      />

      <ol class="timeline">
        <li
          v-for="job in experience"
          :key="job.company"
          class="timeline-item"
          :class="{ current: job.current }"
          v-reveal
        >
          <span class="timeline-dot" aria-hidden="true"></span>

          <article class="job card">
            <header class="job-head">
              <div class="job-mark" :class="{ 'has-logo': job.logo }">
                <img v-if="job.logo" :src="job.logo" :alt="`${job.company} logo`" />
                <span v-else>{{ job.mark }}</span>
              </div>
              <div class="job-title">
                <h3>
                  {{ job.company }}
                  <span v-if="job.product" class="job-product">· {{ job.product }}</span>
                  <span v-if="job.current" class="current-badge">Current</span>
                </h3>
                <p class="job-role"><i class="fa-solid fa-code" aria-hidden="true"></i> {{ job.role }}</p>
              </div>
              <div class="job-meta">
                <span class="job-period">{{ job.period }}</span>
                <span class="job-type">{{ job.type }}</span>
              </div>
            </header>

            <p class="job-summary">{{ job.summary }}</p>

            <section v-for="group in job.highlightGroups" :key="group.title" class="highlight-group">
              <h4 class="group-title">{{ group.title }}</h4>
              <div class="highlights">
                <div v-for="highlight in group.items" :key="highlight.title" class="highlight">
                  <span class="highlight-icon"><i :class="highlight.icon" aria-hidden="true"></i></span>
                  <h4>{{ highlight.title }}</h4>
                  <p>{{ highlight.text }}</p>
                </div>
              </div>
            </section>

            <ul v-if="job.points" class="points">
              <li v-for="point in job.points" :key="point">{{ point }}</li>
            </ul>

            <footer class="job-foot">
              <div class="tags">
                <span v-for="tag in job.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
              <div v-if="job.links" class="job-links">
                <a v-for="link in job.links" :key="link.url" :href="link.url" target="_blank" rel="noopener" class="job-link">
                  <i :class="link.icon" aria-hidden="true"></i> {{ link.label }}
                </a>
              </div>
            </footer>
          </article>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue'
import { experience } from '../data/profile'
</script>

<style scoped>
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding-left: 40px;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 12px;
  bottom: 12px;
  left: 7px;
  width: 2px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--accent), rgba(243, 167, 18, 0.4) 30%, var(--border) 60%);
}

.timeline-item {
  position: relative;
}

.timeline-dot {
  position: absolute;
  top: 34px;
  left: -40px;
  width: 16px;
  height: 16px;
  border: 2px solid var(--border-strong);
  border-radius: 50%;
  background: var(--bg);
}

.timeline-item.current .timeline-dot {
  border-color: var(--accent);
  background: var(--accent);
  box-shadow: 0 0 0 6px rgba(255, 107, 53, 0.15), 0 0 24px rgba(255, 107, 53, 0.6);
}

.job {
  padding: 30px;
}

.timeline-item.current .job {
  position: relative;
  border-color: rgba(255, 107, 53, 0.35);
  background:
    radial-gradient(800px 300px at 0% 0%, rgba(255, 107, 53, 0.09), transparent 70%),
    var(--surface);
}

.job-head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
}

.job-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
}

.timeline-item.current .job-mark {
  border-color: transparent;
  background: var(--accent-grad);
  color: #1b0d04;
}

.job-mark img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.job-title h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 22px;
}

.job-product {
  color: var(--text-muted);
  font-weight: 500;
}

.current-badge {
  padding: 3px 10px;
  border: 1px solid rgba(52, 211, 153, 0.35);
  border-radius: 999px;
  background: rgba(52, 211, 153, 0.1);
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.job-role {
  margin-top: 4px;
  color: var(--accent);
  font-size: 15px;
  font-weight: 500;
}

.job-role i {
  margin-right: 4px;
  font-size: 12px;
}

.job-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  text-align: right;
}

.job-period {
  font-family: var(--font-mono);
  font-size: 14px;
}

.job-type {
  color: var(--text-faint);
  font-size: 13px;
}

.job-summary {
  margin-top: 22px;
  color: var(--text-muted);
  font-size: 16px;
  line-height: 1.75;
}

.highlight-group {
  margin-top: 28px;
}

.group-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.group-title::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.highlights {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.highlight {
  padding: 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: rgba(7, 8, 13, 0.45);
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.highlight:hover {
  border-color: rgba(255, 107, 53, 0.4);
  transform: translateY(-2px);
}

.highlight-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-bottom: 14px;
  border-radius: 11px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 16px;
}

.highlight h4 {
  font-size: 17px;
}

.highlight p {
  margin-top: 8px;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.65;
}

.points {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 18px;
}

.points li {
  position: relative;
  padding-left: 22px;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.7;
}

.points li::before {
  content: '';
  position: absolute;
  top: 0.72em;
  left: 2px;
  width: 8px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
}

.job-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--border);
}

.job-links {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}

.job-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.job-link i {
  font-size: 13px;
}

.job-link:hover {
  color: var(--accent);
}

@media (max-width: 860px) {
  .highlights {
    grid-template-columns: 1fr;
  }

  .job-head {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .job-meta {
    grid-column: 1 / -1;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 4px 12px;
    align-items: baseline;
    text-align: left;
  }
}

@media (max-width: 560px) {
  .timeline {
    padding-left: 24px;
  }

  .timeline::before {
    left: 3px;
  }

  .timeline-dot {
    left: -24px;
    width: 10px;
    height: 10px;
  }

  .job {
    padding: 22px;
  }

  .job-title h3 {
    font-size: 19px;
  }
}
</style>
