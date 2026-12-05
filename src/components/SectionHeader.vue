<template>
  <header class="section-header" v-reveal>
    <p class="eyebrow"><span class="index">{{ index }}</span>{{ eyebrow }}</p>
    <h2><slot>{{ title }}</slot></h2>
    <p v-if="lede" class="lede">{{ lede }}</p>
  </header>
</template>

<script setup>
defineProps({
  index: { type: String, required: true },
  eyebrow: { type: String, required: true },
  title: { type: String, default: '' },
  lede: { type: String, default: '' },
})
</script>

<style scoped>
.section-header {
  max-width: 720px;
  margin-bottom: 48px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.index {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--text-faint);
}

.index::after {
  content: '';
  width: 32px;
  height: 1px;
  background: var(--border-strong);
}

h2 {
  font-size: clamp(2rem, 4.4vw, 3.1rem);
}

.lede {
  margin-top: 18px;
  color: var(--text-muted);
  font-size: 17px;
}
</style>
