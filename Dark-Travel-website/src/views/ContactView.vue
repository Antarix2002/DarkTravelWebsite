<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()

const form = reactive({
  name: '',
  email: '',
  destination: '',
  travelers: '',
  message: '',
})

const errors = reactive({
  name: '',
  email: '',
  message: '',
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const validate = (): boolean => {
  let valid = true
  errors.name = form.name.trim().length < 2 ? 'Name must be at least 2 characters.' : ''
  errors.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Please enter a valid email address.' : ''
  errors.message = form.message.trim().length < 10 ? 'Tell us more about your dream trip (at least 10 characters).' : ''
  if (errors.name || errors.email || errors.message) valid = false
  return valid
}

const handleSubmit = async () => {
  if (!validate()) return
  isSubmitting.value = true
  await new Promise(r => setTimeout(r, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.destination = ''
  form.travelers = ''
  form.message = ''
  isSubmitted.value = false
}

const contactInfo = [
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    label: 'Email Us',
    value: 'hello@wanderverse.travel',
    href: 'mailto:hello@wanderverse.travel',
    accent: 'teal',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
    label: 'Call Us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    accent: 'sky',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    label: 'Our Office',
    value: 'Connaught Place, New Delhi, India 110001',
    href: 'https://maps.google.com',
    accent: 'gold',
  },
]

const socialLinks = [
  { name: 'Instagram', url: 'https://instagram.com/', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>` },
  { name: 'LinkedIn', url: 'https://linkedin.com/', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>` },
  { name: 'WhatsApp', url: 'https://wa.me/919876543210', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>` },
  { name: 'Facebook', url: 'https://facebook.com/', icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>` },
]
</script>

<template>
  <div class="contact-page pt-[72px]">

    <!-- ─── Hero ─── -->
    <section class="py-20 relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="contact-orb-1"></div>
        <div class="dot-grid absolute inset-0 opacity-15"></div>
      </div>
      <div class="max-w-7xl mx-auto px-6 lg:px-8 relative text-center">
        <span class="section-label reveal">Contact Us</span>
        <h1 class="page-hero-title reveal delay-100">
          Your next adventure<br><span class="gradient-text">starts with a message</span>
        </h1>
        <p class="page-hero-sub mx-auto reveal delay-200">
          Ready to explore? Tell us about your dream destination and our travel experts will craft the perfect journey for you.
        </p>
      </div>
    </section>

    <!-- ─── Contact Info Cards ─── -->
    <section class="pb-16">
      <div class="max-w-7xl mx-auto px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            v-for="(info, i) in contactInfo"
            :key="info.label"
            :href="info.href"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-info-card glass reveal card-lift"
            :class="`delay-${i * 100 + 100}`"
          >
            <div class="info-icon" :class="info.accent" v-html="info.icon"></div>
            <div class="mt-4">
              <div class="text-xs font-mono text-[var(--color-muted)] mb-1 uppercase tracking-widest">{{ info.label }}</div>
              <div class="text-sm font-display font-semibold text-white">{{ info.value }}</div>
            </div>
          </a>
        </div>

        <!-- ─── Form + Social ─── -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">

          <!-- Form -->
          <div class="lg:col-span-2 reveal">
            <div class="form-wrapper glass-strong rounded-2xl p-8 md:p-10">

              <!-- Success State -->
              <Transition name="fade">
                <div v-if="isSubmitted" class="success-state text-center py-12">
                  <div class="success-icon">🌍</div>
                  <h3 class="text-2xl font-display font-bold text-white mt-6 mb-3">Adventure awaits!</h3>
                  <p class="text-[var(--color-muted)] mb-8">We've received your message and our travel experts will reach out within 24 hours to start planning your journey.</p>
                  <button @click="resetForm" class="btn-ghost">Send Another Message</button>
                </div>
              </Transition>

              <!-- Form Fields -->
              <Transition name="fade">
                <div v-if="!isSubmitted">
                  <h2 class="text-2xl font-display font-bold text-white mb-2">Plan Your Journey</h2>
                  <p class="text-sm text-[var(--color-muted)] mb-8">Fill in the details below and we'll get back to you within 24 hours.</p>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <!-- Name -->
                    <div class="field-group">
                      <label class="field-label">Full Name *</label>
                      <input v-model="form.name" type="text" placeholder="Your full name" class="field-input" :class="{ 'error': errors.name }" />
                      <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
                    </div>
                    <!-- Email -->
                    <div class="field-group">
                      <label class="field-label">Email Address *</label>
                      <input v-model="form.email" type="email" placeholder="you@email.com" class="field-input" :class="{ 'error': errors.email }" />
                      <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
                    </div>
                    <!-- Destination -->
                    <div class="field-group">
                      <label class="field-label">Dream Destination</label>
                      <input v-model="form.destination" type="text" placeholder="e.g. Patagonia, Kyoto, Maldives" class="field-input" />
                    </div>
                    <!-- Travelers -->
                    <div class="field-group">
                      <label class="field-label">Number of Travelers</label>
                      <select v-model="form.travelers" class="field-input">
                        <option value="" disabled>Select travelers</option>
                        <option value="solo">Solo (1 person)</option>
                        <option value="couple">Couple (2 people)</option>
                        <option value="small">Small Group (3–5)</option>
                        <option value="large">Large Group (6+)</option>
                      </select>
                    </div>
                    <!-- Message -->
                    <div class="field-group sm:col-span-2">
                      <label class="field-label">Tell Us About Your Dream Trip *</label>
                      <textarea v-model="form.message" rows="5" placeholder="What kind of experience are you looking for? Adventure, relaxation, culture, luxury...?" class="field-input resize-none" :class="{ 'error': errors.message }"></textarea>
                      <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
                    </div>
                  </div>

                  <button
                    @click="handleSubmit"
                    class="btn-primary w-full justify-center mt-6 text-base py-4"
                    :disabled="isSubmitting"
                  >
                    <span v-if="!isSubmitting">Send My Enquiry ✈️</span>
                    <span v-else class="flex items-center gap-2 justify-center">
                      <svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                      Sending...
                    </span>
                  </button>
                </div>
              </Transition>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="flex flex-col gap-6 reveal delay-200">
            <!-- Social Links -->
            <div class="glass rounded-2xl p-6">
              <h3 class="text-base font-display font-semibold text-white mb-4">Follow Our Adventures</h3>
              <div class="flex flex-wrap gap-3">
                <a
                  v-for="social in socialLinks"
                  :key="social.name"
                  :href="social.url"
                  :aria-label="social.name"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-icon"
                >
                  <span v-html="social.icon"></span>
                </a>
              </div>
            </div>

            <!-- Office Hours -->
            <div class="glass rounded-2xl p-6">
              <h3 class="text-base font-display font-semibold text-white mb-4">Office Hours</h3>
              <div class="space-y-2">
                <div class="flex justify-between text-sm">
                  <span class="text-[var(--color-muted)]">Monday – Friday</span>
                  <span class="text-white">9:00 – 18:00</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-[var(--color-muted)]">Saturday</span>
                  <span class="text-white">10:00 – 15:00</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-[var(--color-muted)]">Sunday</span>
                  <span class="text-[var(--color-teal)]">By Appointment</span>
                </div>
              </div>
            </div>

            <!-- Response time -->
            <div class="glass rounded-2xl p-6">
              <div class="flex items-center gap-3 mb-3">
                <span class="w-2 h-2 rounded-full bg-[var(--color-teal)] animate-pulse flex-shrink-0"></span>
                <span class="text-sm font-display font-semibold text-white">Avg. Response Time</span>
              </div>
              <p class="text-2xl font-display font-bold gradient-text">Under 24 hrs</p>
              <p class="text-xs text-[var(--color-muted)] mt-1">Our travel experts are standing by</p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.contact-orb-1 {
  position: absolute; width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, #0d9488, transparent); filter: blur(80px);
  opacity: 0.2; top: -100px; right: -100px; animation: float 10s ease-in-out infinite;
}
.section-label { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--color-teal); display: block; margin-bottom: 8px; }
.page-hero-title { font-family: var(--font-display); font-size: clamp(32px, 5vw, 60px); font-weight: 700; color: #fff; letter-spacing: -0.02em; margin: 12px 0 20px; line-height: 1.1; }
.page-hero-sub { font-size: 17px; color: var(--color-muted); line-height: 1.7; max-width: 540px; }

.contact-info-card { padding: 28px; border-radius: 16px; display: flex; flex-direction: column; text-decoration: none; transition: border-color 0.3s ease, transform 0.3s ease; }
.contact-info-card:hover { border-color: rgba(13,148,136,0.3); }
.info-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
.info-icon.teal { background: rgba(13,148,136,0.15); color: var(--color-teal); }
.info-icon.sky { background: rgba(14,165,233,0.15); color: var(--color-sky); }
.info-icon.gold { background: rgba(245,158,11,0.15); color: var(--color-gold); }

.field-group { display: flex; flex-direction: column; gap: 6px; }
.field-label { font-size: 12px; font-family: var(--font-mono); color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.08em; }
.field-input {
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px;
  color: var(--color-text); padding: 12px 16px; font-size: 14px; font-family: var(--font-body);
  outline: none; transition: border-color 0.2s ease, background 0.2s ease; width: 100%;
}
.field-input:focus { border-color: var(--color-teal); background: rgba(13,148,136,0.06); }
.field-input.error { border-color: var(--color-rose); }
.field-input option { background: #0d0d1a; color: var(--color-text); }
.field-error { font-size: 11px; color: var(--color-rose); font-family: var(--font-mono); }

.social-icon {
  width: 40px; height: 40px; border-radius: 10px;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center; color: var(--color-muted);
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease; text-decoration: none;
}
.social-icon:hover { background: rgba(13,148,136,0.15); color: var(--color-teal); border-color: rgba(13,148,136,0.3); }

.success-icon { font-size: 64px; display: inline-block; animation: float 3s ease-in-out infinite; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
