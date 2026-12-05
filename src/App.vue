<template>
  <a href="#about" class="skip-link">Skip to content</a>
  <Navigation :links="navLinks" :resume="profile.resume" />
  <main>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <AiSection />
    <SkillsSection />
    <PortfolioSection />
    <BackgroundSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import Navigation from './components/Navigation.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import AiSection from './components/AiSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import BackgroundSection from './components/BackgroundSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { navLinks, profile } from './data/profile'
</script>

<style>
.skip-link {
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 200;
  padding: 10px 16px;
  border-radius: 10px;
  background: var(--accent);
  color: #1b0d04;
  font-weight: 600;
}

.skip-link:focus {
  top: 16px;
}
</style>
