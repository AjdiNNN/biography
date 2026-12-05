<template>
  <header class="nav" :class="{ scrolled: isScrolled, open: isMenuOpen }">
    <div class="nav-inner container">
      <a href="#top" class="brand" @click="closeMenu">
        <img src="/logo.webp" alt="" width="34" height="34" />
        <span>Ajdin<span class="brand-dot">.</span></span>
      </a>

      <nav id="primary-navigation" class="links" :class="{ open: isMenuOpen }" aria-label="Primary">
        <a
          v-for="link in links"
          :key="link.id"
          :href="`#${link.id}`"
          :class="{ active: activeSection === link.id }"
          :aria-current="activeSection === link.id ? 'true' : null"
          @click="closeMenu"
        >{{ link.label }}</a>
        <a :href="resume" class="btn btn-primary resume" download @click="closeMenu">
          Resume <i class="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </nav>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="isMenuOpen"
        aria-controls="primary-navigation"
        aria-label="Toggle menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <i :class="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
      </button>
    </div>
  </header>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  links: { type: Array, required: true },
  resume: { type: String, required: true },
})

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('')
let sectionObserver

function closeMenu() {
  isMenuOpen.value = false
}

function onScroll() {
  isScrolled.value = window.scrollY > 12
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  // Highlight the link of the section crossing the middle of the viewport
  sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  for (const link of props.links) {
    const section = document.getElementById(link.id)
    if (section) sectionObserver.observe(section)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  sectionObserver?.disconnect()
})
</script>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 14px 0;
}

.nav-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 58px;
  padding: 0 8px 0 14px;
  border: 1px solid transparent;
  border-radius: 999px;
  transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.nav.scrolled .nav-inner,
.nav.open .nav-inner {
  background: rgba(10, 11, 18, 0.72);
  border-color: var(--border);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  backdrop-filter: blur(14px) saturate(140%);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.brand img {
  width: 34px;
  height: 34px;
  object-fit: contain;
}

.brand-dot {
  color: var(--accent);
}

.links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.links a:not(.btn) {
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--text-muted);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.links a:not(.btn):hover {
  color: var(--text);
}

.links a.active {
  color: var(--text);
  background: rgba(255, 255, 255, 0.07);
}

.resume {
  height: 42px;
  margin-left: 8px;
  padding: 0 18px;
  font-size: 14px;
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  font-size: 17px;
}

@media (max-width: 960px) {
  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .links {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: 22px;
    background: rgba(12, 14, 22, 0.97);
    box-shadow: var(--shadow);
  }

  .links.open {
    display: flex;
  }

  .links a:not(.btn) {
    padding: 12px 16px;
    font-size: 16px;
  }

  .resume {
    margin: 6px 0 0;
    height: 48px;
  }
}
</style>
