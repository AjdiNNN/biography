// v-reveal: fades an element in the first time it scrolls into view.
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default {
  mounted(element, binding) {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return

    element.classList.add('reveal')
    if (binding.value) element.style.transitionDelay = `${binding.value}ms`

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.classList.add('is-visible')
        observer.disconnect()
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(element)
    element._revealObserver = observer
  },
  unmounted(element) {
    element._revealObserver?.disconnect()
  },
}
