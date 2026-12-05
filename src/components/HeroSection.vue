<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="hero-copy" v-reveal>
        <p class="hero-badge">
          <span class="pulse" aria-hidden="true"></span>
          {{ profile.role }} · building BestPlay at Bluetile
        </p>
        <h1>
          {{ profile.firstName }}
          <span class="gradient-text">{{ profile.lastName }}</span>
        </h1>
        <p class="hero-lede">{{ profile.headline }}</p>
        <div class="hero-actions">
          <a href="#experience" class="btn btn-primary">
            See my work <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
          </a>
          <a href="#contact" class="btn">Get in touch</a>
        </div>
        <ul class="hero-socials">
          <li v-for="social in profile.socials" :key="social.label">
            <a :href="social.url" target="_blank" rel="noopener" :aria-label="social.label" :title="social.label">
              <i :class="social.icon" aria-hidden="true"></i>
            </a>
          </li>
        </ul>
      </div>

      <div class="hero-visual" v-reveal="120">
        <div class="portrait">
          <img :src="portrait" alt="Ajdin Hukić" width="1800" height="4000" fetchpriority="high" />
        </div>
        <div class="float-card now">
          <span class="float-label">Now</span>
          <strong>BestPlay · Bluetile</strong>
          <span>Unity client, native plugins &amp; backend</span>
        </div>
        <div class="float-card ai">
          <i class="fa-brands fa-unity" aria-hidden="true"></i>
          <span><strong>Gameplay</strong> · Performance · Tooling</span>
        </div>
      </div>
    </div>

    <div class="container">
      <ul class="stats" v-reveal="200">
        <li v-for="stat in stats" :key="stat.label">
          <strong>{{ stat.value }}</strong>
          <span>{{ stat.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import portrait from '../assets/img.webp'
import { experience, profile, yearsSince } from '../data/profile'

const stats = computed(() => [
  { value: `${yearsSince(profile.unitySince)}+`, label: 'Years building with Unity' },
  { value: String(experience.length), label: 'Studios, from freelance to live-ops' },
  { value: 'Mobile + PC', label: 'Platforms shipped' },
  { value: 'Full stack', label: 'Unity, native, backend & tools' },
])
</script>

<style scoped>
.hero {
  padding-top: calc(var(--nav-height) + 72px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 72px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  padding: 7px 16px 7px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.035);
  color: var(--text-muted);
  font-size: 14px;
}

.pulse {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success);
}

.pulse::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--success);
  animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes ping {
  75%,
  100% {
    transform: scale(2.6);
    opacity: 0;
  }
}

h1 {
  font-size: clamp(3.4rem, 9vw, 6.6rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.045em;
}

h1 .gradient-text {
  display: block;
  padding-bottom: 0.08em;
}

.hero-lede {
  max-width: 560px;
  margin-top: 28px;
  color: var(--text-muted);
  font-size: 18px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}

.hero-socials {
  display: flex;
  gap: 10px;
  margin-top: 36px;
}

.hero-socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--text-muted);
  font-size: 17px;
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.hero-socials a:hover {
  color: var(--accent);
  border-color: rgba(255, 107, 53, 0.5);
  transform: translateY(-2px);
}

/* Portrait */
.hero-visual {
  position: relative;
  justify-self: center;
  width: min(100%, 420px);
}

.hero-visual::before {
  content: '';
  position: absolute;
  inset: 8% -6% -4%;
  z-index: -1;
  border-radius: 40px;
  background: radial-gradient(closest-side, rgba(255, 107, 53, 0.35), transparent);
  filter: blur(40px);
}

.portrait {
  overflow: hidden;
  aspect-ratio: 4 / 5;
  border: 1px solid var(--border-strong);
  border-radius: 32px;
  box-shadow: var(--shadow);
}

.portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transform: scale(1.02);
}

.float-card {
  position: absolute;
  display: flex;
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  background: rgba(12, 14, 22, 0.78);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  font-size: 13px;
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.float-card.now {
  left: -36px;
  bottom: 36px;
  flex-direction: column;
  gap: 2px;
  padding: 14px 18px;
  color: var(--text-muted);
}

.float-card.now strong {
  color: var(--text);
  font-family: var(--font-display);
  font-size: 16px;
}

.float-label {
  color: var(--success);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.float-card.ai {
  top: 32px;
  right: -28px;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  color: var(--text-muted);
}

.float-card.ai i {
  color: var(--accent-2);
}

.float-card.ai strong {
  color: var(--text);
}

/* Stats */
.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: 96px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.stats li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 26px 28px;
}

.stats li + li {
  border-left: 1px solid var(--border);
}

.stats strong {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.stats span {
  color: var(--text-faint);
  font-size: 14px;
}

@media (max-width: 960px) {
  .hero {
    padding-top: calc(var(--nav-height) + 40px);
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .hero-visual {
    width: min(100% - 48px, 380px);
  }

  .float-card.now {
    left: -24px;
  }

  .float-card.ai {
    right: -24px;
  }

  .stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 72px;
  }

  .stats li:nth-child(3) {
    border-left: 0;
  }

  .stats li:nth-child(n + 3) {
    border-top: 1px solid var(--border);
  }
}

@media (max-width: 480px) {
  .hero-lede {
    font-size: 16px;
  }

  .stats li {
    padding: 20px;
  }
}
</style>
