import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Composable that tracks scroll position for navbar effects
 */
export function useNavbar() {
  const isScrolled = ref(false)
  const scrollY = ref(0)

  const handleScroll = () => {
    scrollY.value = window.scrollY
    isScrolled.value = window.scrollY > 60
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return { isScrolled, scrollY }
}
