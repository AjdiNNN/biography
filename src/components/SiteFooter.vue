<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p>© {{ year }} Ajdin Hukić · Built with Vue & Vite</p>
      <a href="#top" class="to-top">Back to top <i class="fa-solid fa-arrow-up" aria-hidden="true"></i></a>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: 128px;
  border-top: 1px solid var(--border);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 28px 0 36px;
  color: var(--text-faint);
  font-size: 14px;
}

.to-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.2s ease;
}

.to-top:hover {
  color: var(--accent);
}
</style>
