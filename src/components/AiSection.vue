<template>
  <section id="ai" class="section">
    <div class="container">
      <SectionHeader index="03" eyebrow="AI-assisted engineering">
        Shipping with <span class="gradient-text">Claude</span>
      </SectionHeader>

      <div class="ai-top">
        <div class="ai-intro" v-reveal>
          <p class="intro">{{ aiWorkflow.intro }}</p>
          <ul class="principles">
            <li v-for="principle in aiWorkflow.principles" :key="principle">
              <i class="fa-solid fa-check" aria-hidden="true"></i>{{ principle }}
            </li>
          </ul>
          <div class="tags tools">
            <span v-for="tool in aiWorkflow.tools" :key="tool" class="tag">{{ tool }}</span>
          </div>
        </div>

        <figure class="terminal" v-reveal="120">
          <div class="terminal-bar" aria-hidden="true">
            <span></span><span></span><span></span>
            <p>bestplay-unity · claude</p>
          </div>
          <pre aria-hidden="true"><code><span
            v-for="(line, index) in terminalLines"
            :key="index"
            class="line"
            :class="line.kind"
          ><span class="glyph">{{ glyphs[line.kind] }}</span>{{ line.text }}</span></code></pre>
          <figcaption>A typical feature loop, shortened</figcaption>
        </figure>
      </div>

      <div class="practices">
        <article
          v-for="(practice, index) in aiWorkflow.practices"
          :key="practice.title"
          class="practice card"
          v-reveal="index * 60"
        >
          <span class="practice-icon"><i :class="practice.icon" aria-hidden="true"></i></span>
          <h3>{{ practice.title }}</h3>
          <p>{{ practice.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeader from './SectionHeader.vue'
import { aiWorkflow } from '../data/profile'

const glyphs = { prompt: '>', read: '⏺ ', plan: '✻ ', ok: '✓ ', note: '  ' }

const terminalLines = [
  { kind: 'prompt', text: ' Pin the user row while the leaderboard has no rank for them' },
  { kind: 'read', text: 'Read Features/Leaderboards/CLAUDE.md' },
  { kind: 'read', text: 'Inspect Canvas_leaderboard prefab via Unity MCP' },
  { kind: 'plan', text: 'Plan: 3 files, no new dependencies, awaiting approval' },
  { kind: 'ok', text: 'Approved, editing' },
  { kind: 'read', text: 'Compile in the running editor → 0 errors' },
  { kind: 'read', text: 'Play Mode → capture game view 1080×2400' },
  { kind: 'ok', text: 'Ready for review: diff + screenshots' },
]
</script>

<style scoped>
.ai-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: center;
  gap: 48px;
}

.intro {
  color: var(--text);
  font-size: 19px;
  line-height: 1.7;
}

.principles {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 28px;
}

.principles li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: var(--text-muted);
  font-size: 15px;
}

.principles i {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 1px;
  border-radius: 50%;
  background: rgba(52, 211, 153, 0.12);
  color: var(--success);
  font-size: 11px;
}

.tools {
  margin-top: 28px;
}

/* Terminal */
.terminal {
  position: relative;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--border-strong);
  border-radius: 20px;
  background: #0a0b11;
  box-shadow: var(--shadow), 0 0 0 1px rgba(255, 107, 53, 0.05), 0 30px 80px -30px rgba(255, 107, 53, 0.35);
}

.terminal-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
}

.terminal-bar span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.14);
}

.terminal-bar span:first-child {
  background: #ff5f57;
}

.terminal-bar span:nth-child(2) {
  background: #febc2e;
}

.terminal-bar span:nth-child(3) {
  background: #28c840;
}

.terminal-bar p {
  margin-left: 10px;
  color: var(--text-faint);
  font-family: var(--font-mono);
  font-size: 12px;
}

pre {
  margin: 0;
  padding: 22px 22px 8px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 2;
}

.line {
  display: block;
  color: var(--text-muted);
  white-space: pre-wrap;
}

.glyph {
  color: var(--text-faint);
}

.line.prompt {
  margin-bottom: 6px;
  color: var(--text);
}

.line.prompt .glyph {
  color: var(--accent);
}

.line.plan .glyph {
  color: var(--accent-2);
}

.line.ok {
  color: var(--success);
}

.line.ok .glyph {
  color: var(--success);
}

figcaption {
  padding: 0 22px 18px;
  color: var(--text-faint);
  font-size: 12px;
}

/* Practices */
.practices {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
  margin-top: 56px;
}

.practice {
  grid-column: span 2;
  padding: 26px;
}

.practice:nth-child(4),
.practice:nth-child(5) {
  grid-column: span 3;
}

.practice:hover {
  background: var(--surface-hover);
  transform: translateY(-3px);
}

.practice-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  margin-bottom: 18px;
  border: 1px solid rgba(255, 107, 53, 0.25);
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 18px;
}

.practice h3 {
  font-size: 19px;
}

.practice p {
  margin-top: 10px;
  color: var(--text-muted);
  font-size: 15px;
  line-height: 1.7;
}

@media (max-width: 960px) {
  .ai-top {
    grid-template-columns: 1fr;
  }

  .practices {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .practice,
  .practice:nth-child(4) {
    grid-column: span 1;
  }

  .practice:nth-child(5) {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .practices {
    grid-template-columns: 1fr;
  }

  .practice:nth-child(5) {
    grid-column: auto;
  }

  pre {
    font-size: 12px;
  }
}
</style>
