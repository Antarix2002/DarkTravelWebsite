<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useNavbar } from '@/composables/useNavbar'

const route = useRoute()
const { isScrolled } = useNavbar()
const isMenuOpen = ref(false)

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact Us', path: '/contact' },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value }
const closeMenu = () => { isMenuOpen.value = false }
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="isScrolled ? 'nav-scrolled' : 'nav-top'"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between h-[72px]">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3 group" @click="closeMenu">
          <div class="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <!-- Globe-like compass icon -->
              <circle cx="16" cy="16" r="13" fill="none" stroke="url(#nlg)" stroke-width="1.5"/>
              <ellipse cx="16" cy="16" rx="6" ry="13" fill="none" stroke="url(#nlg)" stroke-width="1.5"/>
              <line x1="3" y1="16" x2="29" y2="16" stroke="url(#nlg)" stroke-width="1.5"/>
              <polygon points="16,6 18.5,13.5 16,12 13.5,13.5" fill="url(#nlg)"/>
              <defs>
                <linearGradient id="nlg" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stop-color="#2dd4bf"/>
                  <stop offset="100%" stop-color="#0ea5e9"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span class="text-xl font-display font-bold tracking-tight text-white group-hover:opacity-80 transition-opacity">
            Wander<span class="gradient-text">Verse</span>
          </span>
        </RouterLink>

        <!-- Desktop Nav Links -->
        <div class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="nav-link"
            :class="{ 'nav-link-active': isActive(link.path) }"
          >
            {{ link.name }}
            <span class="nav-underline" :class="{ 'active': isActive(link.path) }"></span>
          </RouterLink>
        </div>

        <!-- CTA Button -->
        <div class="hidden md:flex items-center gap-4">
          <RouterLink to="/contact" class="btn-primary text-sm">
            Plan a Trip
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </RouterLink>
        </div>

        <!-- Mobile Hamburger -->
        <button
          class="md:hidden hamburger"
          :class="{ 'open': isMenuOpen }"
          @click="toggleMenu"
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="mobile-menu">
      <div v-if="isMenuOpen" class="md:hidden mobile-menu">
        <div class="px-6 py-4 flex flex-col gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="mobile-nav-link"
            :class="{ 'mobile-nav-link-active': isActive(link.path) }"
            @click="closeMenu"
          >
            {{ link.name }}
          </RouterLink>
          <RouterLink to="/contact" class="btn-primary mt-4 justify-center" @click="closeMenu">
            Plan a Trip
          </RouterLink>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.nav-top { background: transparent; }
.nav-scrolled {
  background: rgba(6, 6, 14, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
.logo-icon { transition: transform 0.3s ease, filter 0.3s ease; }
.logo-icon:hover { transform: rotate(20deg) scale(1.1); filter: drop-shadow(0 0 8px rgba(45, 212, 191, 0.6)); }
.nav-link {
  position: relative; padding: 8px 16px;
  color: rgba(232, 232, 240, 0.7); font-family: var(--font-display);
  font-size: 14px; font-weight: 500; letter-spacing: 0.03em;
  text-decoration: none; border-radius: 6px;
  transition: color 0.2s ease, background 0.2s ease;
}
.nav-link:hover { color: #fff; background: rgba(255, 255, 255, 0.05); }
.nav-link-active { color: var(--color-teal) !important; }
.nav-underline {
  position: absolute; bottom: 4px; left: 50%; transform: translateX(-50%);
  width: 0; height: 2px;
  background: linear-gradient(90deg, var(--color-teal), var(--color-sky));
  border-radius: 2px; transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.nav-link:hover .nav-underline, .nav-underline.active { width: calc(100% - 24px); }
.hamburger { display: flex; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--color-text); border-radius: 2px; transition: transform 0.3s ease, opacity 0.3s ease, background 0.3s ease; transform-origin: center; }
.hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); background: var(--color-teal); }
.hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); background: var(--color-teal); }
.mobile-menu { background: rgba(6, 6, 14, 0.97); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.mobile-nav-link { display: block; padding: 12px 16px; border-radius: 8px; color: rgba(232, 232, 240, 0.7); font-family: var(--font-display); font-size: 16px; font-weight: 500; text-decoration: none; transition: color 0.2s, background 0.2s; }
.mobile-nav-link:hover, .mobile-nav-link-active { color: var(--color-teal); background: rgba(45, 212, 191, 0.06); }
.mobile-menu-enter-active, .mobile-menu-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.mobile-menu-enter-from, .mobile-menu-leave-to { opacity: 0; transform: translateY(-10px); }
</style>
