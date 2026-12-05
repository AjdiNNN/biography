<template>
  <section id="portfolio" class="section">
    <div class="container">
      <SectionHeader
        index="04"
        eyebrow="Portfolio"
        title="Selected work"
        lede="The apps I work on today, Rolla World, a game on Steam, and 3D models from my freelance years."
      />

      <div class="tabs" role="tablist" aria-label="Portfolio" v-reveal>
        <button
          v-for="tab in tabs"
          :id="`tab-${tab.id}`"
          :key="tab.id"
          type="button"
          role="tab"
          class="tab"
          :class="{ active: activeTab === tab.id }"
          :aria-selected="activeTab === tab.id"
          :aria-controls="`panel-${tab.id}`"
          @click="activeTab = tab.id"
        >
          <img v-if="tab.image" :src="tab.image" alt="" width="20" height="20" />
          <i v-else :class="tab.icon" aria-hidden="true"></i>
          {{ tab.label }}
        </button>
      </div>

      <div
        v-if="activeProject"
        :id="`panel-${activeProject.id}`"
        :key="activeProject.id"
        class="panel"
        role="tabpanel"
        :aria-labelledby="`tab-${activeProject.id}`"
      >
        <div v-if="activeProject.youtubeId" class="video">
          <iframe
            :src="`https://www.youtube-nocookie.com/embed/${activeProject.youtubeId}?rel=0&modestbranding=1`"
            :title="`${activeProject.title} video`"
            loading="lazy"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <article v-else class="project card">
          <img :src="activeProject.image" :alt="`${activeProject.title} icon`" width="96" height="96" />
          <div>
            <span v-if="activeProject.platform" class="platform">{{ activeProject.platform }}</span>
            <h3>{{ activeProject.title }}</h3>
            <p>{{ activeProject.summary }}</p>
            <div class="tags">
              <span v-for="tag in activeProject.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
            <a :href="activeProject.link.url" target="_blank" rel="noopener" class="btn">
              <i :class="activeProject.link.icon" aria-hidden="true"></i> {{ activeProject.link.label }}
            </a>
          </div>
        </article>
      </div>

      <div
        v-else-if="activeTab === 'steam'"
        id="panel-steam"
        class="panel"
        role="tabpanel"
        aria-labelledby="tab-steam"
      >
        <div class="steam">
          <iframe :src="portfolio.steamWidget" title="Steam store widget" loading="lazy" scrolling="no"></iframe>
        </div>
      </div>

      <div
        v-else
        id="panel-sketchfab"
        class="panel sketchfab-grid"
        role="tabpanel"
        aria-labelledby="tab-sketchfab"
      >
        <figure v-for="model in portfolio.sketchfab" :key="model.id" class="model">
          <div class="model-frame">
            <iframe
              :title="model.title"
              :src="`https://sketchfab.com/models/${model.id}/embed`"
              loading="lazy"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowfullscreen
            ></iframe>
          </div>
          <figcaption>
            <span>{{ model.title }}</span>
            <a :href="`https://sketchfab.com/models/${model.id}`" target="_blank" rel="noopener">
              Sketchfab <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
            </a>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import SectionHeader from './SectionHeader.vue'
import { portfolio } from '../data/profile'

const tabs = [
  ...portfolio.projects.map((project) => ({ id: project.id, label: project.tab, image: project.image })),
  { id: 'steam', label: 'Steam', icon: 'fa-brands fa-steam' },
  { id: 'sketchfab', label: '3D models', icon: 'fa-solid fa-cube' },
]

const activeTab = ref(tabs[0].id)
const activeProject = computed(() => portfolio.projects.find((project) => project.id === activeTab.value))
</script>

<style scoped>
.tabs {
  display: inline-flex;
  max-width: 100%;
  gap: 4px;
  margin-bottom: 28px;
  padding: 5px;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface);
  scrollbar-width: none;
}

.tabs::-webkit-scrollbar {
  display: none;
}

.tab {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 42px;
  padding: 0 20px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--text-muted);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  flex: none;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.tab:hover {
  color: var(--text);
}

.tab.active {
  background: rgba(255, 255, 255, 0.09);
  color: var(--text);
  box-shadow: inset 0 0 0 1px rgba(255, 107, 53, 0.35);
}

.tab img {
  width: 20px;
  height: 20px;
  border-radius: 6px;
  object-fit: cover;
}

.panel {
  animation: fade-in 0.4s ease;
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

.video {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  background: #000;
  box-shadow: var(--shadow);
}

.video iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.project {
  display: flex;
  align-items: flex-start;
  gap: 28px;
  padding: 32px;
  background:
    radial-gradient(600px 260px at 0% 0%, rgba(255, 107, 53, 0.08), transparent 70%),
    var(--surface);
}

.project img {
  flex: none;
  width: 96px;
  height: 96px;
  border-radius: 22px;
  object-fit: cover;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
}

.platform {
  display: inline-block;
  margin-bottom: 8px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.project h3 {
  font-size: 26px;
}

.project p {
  max-width: 640px;
  margin: 10px 0 18px;
  color: var(--text-muted);
}

.project .btn {
  margin-top: 22px;
}

.steam {
  max-width: 680px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.steam iframe {
  width: 100%;
  height: 200px;
  border: 0;
  border-radius: 12px;
}

.sketchfab-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.model {
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color 0.25s ease;
}

.model:hover {
  border-color: var(--border-strong);
}

.model-frame {
  aspect-ratio: 4 / 3;
  background: #111;
}

.model-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.model figcaption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 500;
}

.model figcaption a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-faint);
  font-size: 13px;
  transition: color 0.2s ease;
}

.model figcaption a i {
  font-size: 10px;
}

.model figcaption a:hover {
  color: var(--accent);
}

@media (max-width: 960px) {
  .sketchfab-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .sketchfab-grid {
    grid-template-columns: 1fr;
  }

  .tabs {
    display: flex;
  }

  .tab {
    padding: 0 14px;
  }

  .project {
    flex-direction: column;
    gap: 20px;
    padding: 24px;
  }
}
</style>
