<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()

interface Stat {
  label: string
  value: number
  suffix: string
  current: number
}

const stats = ref<Stat[]>([
  { label: 'Destinations', value: 120, suffix: '+', current: 0 },
  { label: 'Happy Travelers', value: 18000, suffix: '+', current: 0 },
  { label: 'Expert Guides', value: 85, suffix: '+', current: 0 },
  { label: 'Years of Adventure', value: 12, suffix: '+', current: 0 },
])

const services = [
  {
    icon: '🏔️',
    title: 'Mountain Expeditions',
    desc: 'Conquer peaks from the Himalayas to the Andes with our seasoned mountaineering guides.',
    accent: 'teal',
  },
  {
    icon: '🌊',
    title: 'Ocean Voyages',
    desc: 'Set sail on luxury cruises and discover hidden coves, coral reefs, and island paradises.',
    accent: 'sky',
  },
  {
    icon: '🏜️',
    title: 'Desert Safaris',
    desc: 'Traverse golden dunes under starlit skies — from the Sahara to Rajasthan\'s Thar desert.',
    accent: 'gold',
  },
  {
    icon: '🌿',
    title: 'Jungle Retreats',
    desc: 'Immerse yourself in untouched rainforests teeming with wildlife, guided by local experts.',
    accent: 'teal',
  },
  {
    icon: '🏛️',
    title: 'Cultural Immersions',
    desc: 'Live like a local — home stays, culinary tours, and ancient heritage experiences.',
    accent: 'sky',
  },
  {
    icon: '✈️',
    title: 'Luxury Escapes',
    desc: 'Private jet itineraries, five-star resorts, and bespoke concierge for the discerning traveler.',
    accent: 'gold',
  },
]

const destinations = [
  { name: 'Santorini', country: 'Greece', tag: 'Island Paradise', img: 'https://picsum.photos/seed/santorini/600/400' },
  { name: 'Kyoto', country: 'Japan', tag: 'Cultural Wonder', img: 'https://picsum.photos/seed/kyoto/600/400' },
  { name: 'Patagonia', country: 'Argentina', tag: 'Wild Adventure', img: 'https://picsum.photos/seed/patagonia/600/400' },
  { name: 'Marrakech', country: 'Morocco', tag: 'Desert Magic', img: 'https://picsum.photos/seed/marrakech/600/400' },
  { name: 'Maldives', country: 'Indian Ocean', tag: 'Luxury Beach', img: 'https://picsum.photos/seed/maldives/600/400' },
  { name: 'Machu Picchu', country: 'Peru', tag: 'Ancient Ruins', img: 'https://picsum.photos/seed/machupicchu/600/400' },
]

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Traveled to Patagonia',
    text: 'WanderVerse turned our dream trek into reality. Every detail was flawless — guides, camps, even the food. The most transformative experience of our lives.',
    avatar: 'PS',
  },
  {
    name: 'James Holloway',
    role: 'Traveled to Japan',
    text: 'I\'ve traveled with many agencies, but WanderVerse is in a league of its own. The cultural depth they offer is extraordinary. Kyoto was life-changing.',
    avatar: 'JH',
  },
  {
    name: 'Asel Nurov',
    role: 'Traveled to Maldives',
    text: 'Our honeymoon was perfect. Private villa, sunset cruises, personal chef — every moment felt curated just for us. We\'re already planning the next trip.',
    avatar: 'AN',
  },
]

const animateCounters = () => {
  stats.value.forEach((stat, i) => {
    const duration = 2000
    const step = stat.value / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current += step
      if (current >= stat.value) {
        stats.value[i].current = stat.value
        clearInterval(timer)
      } else {
        stats.value[i].current = Math.floor(current)
      }
    }, 16)
  })
}

onMounted(() => {
  const statsSection = document.querySelector('.stats-section')
  if (!statsSection) return
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounters()
      obs.disconnect()
    }
  }, { threshold: 0.3 })
  obs.observe(statsSection)
})
</script>

<template>
  <div class="home-page">

    <!-- ─── Hero Section ─── -->
    <section class="hero relative min-h-screen flex items-center justify-center overflow-hidden">
      <div class="hero-bg">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
        <div class="grid-overlay"></div>
      </div>

      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-teal-400/20 text-xs font-mono text-[var(--color-teal)] mb-8 animate-fade-in">
          <span class="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse"></span>
          120+ destinations across 60 countries
        </div>

        <h1 class="hero-title">
          <span class="block animate-slide-up" style="animation-delay: 0.1s">Your World.</span>
          <span class="block gradient-text animate-slide-up" style="animation-delay: 0.25s">Beautifully</span>
          <span class="block animate-slide-up" style="animation-delay: 0.4s">Explored.</span>
        </h1>

        <p class="hero-subtitle animate-slide-up" style="animation-delay: 0.55s">
          Premium travel experiences crafted for the curious soul.
          We don't just book trips — we design journeys that last a lifetime.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-slide-up" style="animation-delay: 0.7s">
          <RouterLink to="/contact" class="btn-primary text-base px-8 py-4">
            Plan My Journey
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </RouterLink>
          <RouterLink to="/about" class="btn-ghost text-base px-8 py-4">
            Our Story
          </RouterLink>
        </div>

        <div class="scroll-indicator mt-20 animate-bounce-slow">
          <div class="scroll-mouse"></div>
          <span class="text-xs text-[var(--color-muted)] font-mono mt-2 block">scroll down</span>
        </div>
      </div>
    </section>

    <!-- ─── Services Section ─── -->
    <section class="py-28 relative">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16 reveal">
          <span class="section-label">What We Offer</span>
          <h2 class="section-title mt-4">Journeys for every<br><span class="gradient-text">kind of explorer</span></h2>
          <p class="section-subtitle mt-4">From extreme adventure to serene luxury — every trip is tailor-made for you.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(service, i) in services"
            :key="service.title"
            class="feature-card reveal card-lift"
            :class="`delay-${(i % 3) * 100 + 100}`"
            :style="`--accent: var(--color-${service.accent})`"
          >
            <div class="feature-icon">{{ service.icon }}</div>
            <h3 class="text-lg font-display font-semibold text-white mt-4 mb-2">{{ service.title }}</h3>
            <p class="text-sm text-[var(--color-muted)] leading-relaxed">{{ service.desc }}</p>
            <div class="feature-accent-line"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Stats Section ─── -->
    <section class="stats-section py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-teal-900/10 via-sky-900/20 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="stat in stats" :key="stat.label" class="text-center reveal">
            <div class="stat-number">{{ stat.current.toLocaleString() }}{{ stat.suffix }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Destinations Section ─── -->
    <section class="py-28">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16 reveal">
          <span class="section-label">Top Destinations</span>
          <h2 class="section-title mt-4">Places that will<br><span class="gradient-text-gold">steal your heart</span></h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(dest, i) in destinations"
            :key="dest.name"
            class="destination-card reveal card-lift"
            :class="`delay-${(i % 3) * 100 + 100}`"
          >
            <div class="dest-img-wrap">
              <img :src="dest.img" :alt="dest.name" class="dest-img" loading="lazy" />
              <div class="dest-overlay"></div>
              <span class="dest-tag">{{ dest.tag }}</span>
            </div>
            <div class="dest-body">
              <h3 class="text-lg font-display font-bold text-white">{{ dest.name }}</h3>
              <p class="text-sm text-[var(--color-muted)] flex items-center gap-1 mt-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                {{ dest.country }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Testimonials Section ─── -->
    <section class="py-28">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-16 reveal">
          <span class="section-label">Traveler Stories</span>
          <h2 class="section-title mt-4">Memories made<br><span class="gradient-text">around the world</span></h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(t, i) in testimonials"
            :key="t.name"
            class="testimonial-card glass reveal card-lift"
            :class="`delay-${i * 150 + 100}`"
          >
            <div class="quote-mark">"</div>
            <p class="text-sm text-[var(--color-text)] leading-relaxed mt-2 mb-6">{{ t.text }}</p>
            <div class="flex items-center gap-3">
              <div class="avatar">{{ t.avatar }}</div>
              <div>
                <div class="text-sm font-display font-semibold text-white">{{ t.name }}</div>
                <div class="text-xs text-[var(--color-muted)]">{{ t.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── CTA Banner ─── -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-6 lg:px-8">
        <div class="cta-banner reveal glass-strong rounded-2xl p-12 text-center relative overflow-hidden">
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-teal-500/10 blur-[60px] pointer-events-none"></div>
          <h2 class="text-3xl md:text-4xl font-display font-bold text-white mb-4 relative">
            Ready to start your next <span class="gradient-text">adventure?</span>
          </h2>
          <p class="text-[var(--color-muted)] mb-8 relative">Tell us your dream destination and we'll craft the perfect journey for you.</p>
          <RouterLink to="/contact" class="btn-primary text-base px-10 py-4 inline-flex relative">
            Start Planning
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </RouterLink>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.hero-bg { position: absolute; inset: 0; overflow: hidden; }
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.25;
  animation: float 8s ease-in-out infinite;
}
.orb-1 { width: 600px; height: 600px; background: radial-gradient(circle, #0d9488, transparent); top: -200px; right: -100px; animation-delay: 0s; }
.orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, #0ea5e9, transparent); bottom: -100px; left: -50px; animation-delay: 3s; }
.orb-3 { width: 300px; height: 300px; background: radial-gradient(circle, #f59e0b, transparent); top: 30%; left: 30%; animation-delay: 5s; }
.grid-overlay {
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(48px, 8vw, 96px);
  font-weight: 700; line-height: 1.0; color: #fff;
  letter-spacing: -0.03em; margin-bottom: 24px;
}
.hero-subtitle {
  font-size: clamp(16px, 2.5vw, 20px);
  color: var(--color-muted); max-width: 560px; margin: 0 auto; line-height: 1.6;
}
.scroll-indicator { display: flex; flex-direction: column; align-items: center; }
.scroll-mouse { width: 24px; height: 36px; border: 2px solid rgba(255,255,255,0.2); border-radius: 12px; position: relative; }
.scroll-mouse::after {
  content: ''; position: absolute; top: 6px; left: 50%; transform: translateX(-50%);
  width: 4px; height: 8px; background: var(--color-teal); border-radius: 2px;
  animation: scroll-wheel 1.5s ease-in-out infinite;
}
@keyframes scroll-wheel { 0%, 100% { top: 6px; opacity: 1; } 80% { top: 18px; opacity: 0; } }
.section-label { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-teal); }
.section-title { font-family: var(--font-display); font-size: clamp(28px, 4vw, 48px); font-weight: 700; color: #fff; letter-spacing: -0.02em; }
.section-subtitle { color: var(--color-muted); font-size: 16px; max-width: 480px; margin: 0 auto; }
.feature-card {
  position: relative; padding: 28px; border-radius: 16px;
  background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); overflow: hidden;
  transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.feature-card:hover { border-color: rgba(var(--accent), 0.3); }
.feature-icon { width: 52px; height: 52px; display: flex; align-items: center; justify-content: center; border-radius: 12px; background: rgba(255,255,255,0.05); font-size: 24px; }
.feature-accent-line { position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: var(--accent); transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.feature-card:hover .feature-accent-line { width: 100%; }
.stat-number {
  font-family: var(--font-display); font-size: clamp(40px, 5vw, 64px); font-weight: 700;
  background: linear-gradient(135deg, var(--color-teal), var(--color-sky));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; line-height: 1;
}
.stat-label { font-size: 13px; color: var(--color-muted); margin-top: 6px; font-family: var(--font-mono); }
.destination-card { border-radius: 16px; overflow: hidden; border: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.03); }
.dest-img-wrap { position: relative; height: 200px; overflow: hidden; }
.dest-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
.destination-card:hover .dest-img { transform: scale(1.05); }
.dest-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(6,6,14,0.7) 0%, transparent 60%); }
.dest-tag {
  position: absolute; top: 12px; right: 12px;
  background: rgba(6,6,14,0.7); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,0.1); color: var(--color-teal);
  font-size: 11px; font-family: var(--font-mono); padding: 4px 10px;
  border-radius: 20px; letter-spacing: 0.05em;
}
.dest-body { padding: 16px 20px 20px; }
.testimonial-card { padding: 28px; border-radius: 16px; position: relative; }
.quote-mark { font-size: 60px; line-height: 1; font-family: Georgia, serif; color: var(--color-teal); opacity: 0.4; height: 40px; }
.avatar {
  width: 40px; height: 40px; border-radius: 10px;
  background: linear-gradient(135deg, var(--color-teal), var(--color-sky));
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 12px; font-weight: 700; color: white; flex-shrink: 0;
}
</style>
