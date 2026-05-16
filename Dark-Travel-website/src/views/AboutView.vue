<script setup lang="ts">
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()

const values = [
  { icon: '🧭', title: 'Adventure First', desc: 'We push beyond the tourist trail — crafting experiences that challenge, inspire, and transform.' },
  { icon: '🌍', title: 'Responsible Travel', desc: 'Every journey we design respects local cultures, ecosystems, and the communities we visit.' },
  { icon: '🤝', title: 'Traveler Partnership', desc: 'Your dream is our brief. We listen deeply and build trips around your unique passions and pace.' },
  { icon: '⭐', title: 'Flawless Execution', desc: 'From first contact to final farewell, we hold ourselves to the highest standards of service.' },
]

const timeline = [
  { year: '2012', title: 'The First Journey', desc: 'WanderVerse was born from a single backpacking trip across Southeast Asia — and the belief that travel can change the world.' },
  { year: '2015', title: 'Going Global', desc: 'Expanded to 30 destinations across 4 continents, building a network of trusted local guides and partners.' },
  { year: '2018', title: 'Luxury Division', desc: 'Launched our premium travel tier — bespoke itineraries, private jets, and ultra-exclusive experiences for discerning travelers.' },
  { year: '2021', title: 'Sustainable Pledge', desc: 'Committed to carbon-neutral operations and launched our "Give Back" program — planting 1 tree for every booking.' },
  { year: '2024', title: 'The World is Ours', desc: 'Now 85+ expert guides strong, 120+ destinations, and 18,000+ travelers who call WanderVerse their trusted journey partner.' },
]

const team = [
  { name: 'Rohan Mehta', role: 'CEO & Founder', initials: 'RM', color: 'teal' },
  { name: 'Isabelle Laurent', role: 'Chief Experience Officer', initials: 'IL', color: 'sky' },
  { name: 'Carlos Rivera', role: 'Head of Expeditions', initials: 'CR', color: 'gold' },
  { name: 'Aisha Okonkwo', role: 'Sustainability Director', initials: 'AO', color: 'teal' },
]
</script>

<template>
  <div class="about-page pt-[72px]">

    <!-- ─── Hero ─── -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="about-orb-1"></div>
        <div class="about-orb-2"></div>
        <div class="dot-grid absolute inset-0 opacity-20"></div>
      </div>
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div class="max-w-3xl">
          <span class="section-label reveal">About WanderVerse</span>
          <h1 class="page-hero-title reveal delay-100">
            We are architects of<br>
            <span class="gradient-text">unforgettable journeys</span>
          </h1>
          <p class="page-hero-sub reveal delay-200">
            Founded in 2012 and trusted by 18,000+ travelers worldwide, WanderVerse is a premium travel company that fuses world-class logistics with a deep love for exploration and authentic discovery.
          </p>
        </div>
      </div>
    </section>

    <!-- ─── Mission & Vision ─── -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="mv-card glass reveal-left">
            <div class="mv-icon teal">🌐</div>
            <h3 class="text-xl font-display font-bold text-white mt-4 mb-3">Our Mission</h3>
            <p class="text-[var(--color-muted)] text-sm leading-relaxed">
              To connect curious souls with the world's most extraordinary places — crafting journeys that are safe, sustainable, and deeply meaningful. We believe travel is not a luxury; it is a fundamental human need.
            </p>
          </div>
          <div class="mv-card glass reveal-right">
            <div class="mv-icon sky">🔭</div>
            <h3 class="text-xl font-display font-bold text-white mt-4 mb-3">Our Vision</h3>
            <p class="text-[var(--color-muted)] text-sm leading-relaxed">
              A world made smaller by empathy and larger by wonder. We envision becoming the most trusted name in premium travel — known not just for the places we go, but the lives we change along the way.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Values ─── -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-14 reveal">
          <span class="section-label">Core Values</span>
          <h2 class="section-title mt-3">What drives us<br><span class="gradient-text">every single journey</span></h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(v, i) in values"
            :key="v.title"
            class="value-card reveal card-lift"
            :class="`delay-${i * 100 + 100}`"
          >
            <div class="text-3xl mb-4">{{ v.icon }}</div>
            <h4 class="text-base font-display font-semibold text-white mb-2">{{ v.title }}</h4>
            <p class="text-sm text-[var(--color-muted)] leading-relaxed">{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Timeline ─── -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-14 reveal">
          <span class="section-label">Our Journey</span>
          <h2 class="section-title mt-3">12 years of <span class="gradient-text-gold">exploration</span></h2>
        </div>
        <div class="timeline">
          <div
            v-for="(item, i) in timeline"
            :key="item.year"
            class="timeline-item reveal"
            :class="`delay-${i * 100 + 100}`"
          >
            <div class="timeline-year">{{ item.year }}</div>
            <div class="timeline-dot"></div>
            <div class="timeline-content glass">
              <h4 class="text-base font-display font-semibold text-white mb-1">{{ item.title }}</h4>
              <p class="text-sm text-[var(--color-muted)] leading-relaxed">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Team ─── -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="text-center mb-14 reveal">
          <span class="section-label">Our Team</span>
          <h2 class="section-title mt-3">Passionate people,<br><span class="gradient-text">extraordinary places</span></h2>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(member, i) in team"
            :key="member.name"
            class="team-card glass reveal card-lift"
            :class="`delay-${i * 100 + 100}`"
          >
            <div class="team-avatar" :class="`bg-${member.color}`">{{ member.initials }}</div>
            <h4 class="text-sm font-display font-semibold text-white mt-4 mb-1">{{ member.name }}</h4>
            <p class="text-xs text-[var(--color-muted)]">{{ member.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── CTA ─── -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-6 lg:px-8">
        <div class="cta-banner glass-strong rounded-2xl p-12 text-center relative overflow-hidden reveal">
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-teal-500/10 blur-[60px] pointer-events-none"></div>
          <h2 class="text-3xl md:text-4xl font-display font-bold text-white mb-4 relative">
            Let's plan your <span class="gradient-text">dream trip</span>
          </h2>
          <p class="text-[var(--color-muted)] mb-8 relative">Our travel experts are ready to craft a journey perfectly matched to you.</p>
          <RouterLink to="/contact" class="btn-primary text-base px-10 py-4 inline-flex relative">
            Get in Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </RouterLink>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.about-orb-1 {
  position: absolute; width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, #0d9488, transparent); filter: blur(80px);
  opacity: 0.2; top: -150px; right: -100px; animation: float 10s ease-in-out infinite;
}
.about-orb-2 {
  position: absolute; width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, #0ea5e9, transparent); filter: blur(60px);
  opacity: 0.15; bottom: -50px; left: 10%; animation: float 12s ease-in-out infinite reverse;
}
.section-label { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-teal); display: block; }
.section-title { font-family: var(--font-display); font-size: clamp(28px, 4vw, 48px); font-weight: 700; color: #fff; letter-spacing: -0.02em; }
.page-hero-title { font-family: var(--font-display); font-size: clamp(36px, 5vw, 64px); font-weight: 700; color: #fff; letter-spacing: -0.02em; margin: 16px 0 20px; line-height: 1.1; }
.page-hero-sub { font-size: 17px; color: var(--color-muted); line-height: 1.7; max-width: 580px; }
.mv-card { padding: 32px; border-radius: 16px; }
.mv-icon { width: 56px; height: 56px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 24px; }
.mv-icon.teal { background: rgba(13,148,136,0.15); }
.mv-icon.sky { background: rgba(14,165,233,0.15); }
.value-card { padding: 24px; border-radius: 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); }
.timeline { position: relative; padding-left: 120px; }
.timeline::before { content: ''; position: absolute; left: 95px; top: 0; bottom: 0; width: 2px; background: linear-gradient(to bottom, var(--color-teal), var(--color-sky), transparent); }
.timeline-item { position: relative; margin-bottom: 32px; }
.timeline-year { position: absolute; left: -120px; top: 18px; font-family: var(--font-mono); font-size: 13px; color: var(--color-teal); font-weight: 700; }
.timeline-dot { position: absolute; left: -29px; top: 20px; width: 12px; height: 12px; border-radius: 50%; background: var(--color-teal); border: 2px solid var(--color-bg); box-shadow: 0 0 12px rgba(13,148,136,0.5); }
.timeline-content { padding: 20px 24px; border-radius: 12px; }
.team-card { padding: 24px; border-radius: 16px; text-align: center; }
.team-avatar {
  width: 64px; height: 64px; border-radius: 16px; margin: 0 auto;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 16px; font-weight: 700; color: white;
}
.team-avatar.bg-teal { background: linear-gradient(135deg, #0d9488, #0ea5e9); }
.team-avatar.bg-sky { background: linear-gradient(135deg, #0ea5e9, #6366f1); }
.team-avatar.bg-gold { background: linear-gradient(135deg, #f59e0b, #ef4444); }
</style>
