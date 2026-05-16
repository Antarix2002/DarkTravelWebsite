import { onMounted, onUnmounted } from 'vue'

/**
 * Composable that adds scroll-triggered reveal animations
 * to elements with .reveal, .reveal-left, or .reveal-right classes
 */
export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  const initObserver = () => {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Unobserve after animation triggers (one-time animation)
            observer?.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
      }
    )

    // Observe all reveal elements
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    targets.forEach((el) => observer?.observe(el))
  }

  onMounted(() => {
    // Small delay to ensure DOM is rendered
    setTimeout(initObserver, 100)
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { initObserver }
}
