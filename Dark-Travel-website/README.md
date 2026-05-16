# NovaTech — Premium Vue.js 3 Website

A modern, premium-quality, fully animated and responsive website built with **Vue.js 3**, **TypeScript**, **Vue Router**, and **Tailwind CSS**.

---

## ✨ Features

- **Vue.js 3** with Composition API + TypeScript
- **Vue Router 4** with lazy-loaded routes
- **Tailwind CSS** utility-first styling
- **Glassmorphism** design system
- **Scroll-triggered reveal animations** via IntersectionObserver
- **Scroll-aware navbar** with glassmorphism effect
- **Animated hero** with floating orbs and grid overlay
- **Count-up statistics** triggered on scroll
- **Contact form** with client-side validation
- **Floating WhatsApp** button with pulse animation
- **Page transitions** (fade + slide)
- **Mobile hamburger menu** with animated icon
- Fully responsive across all devices

---

## 📁 Project Structure

```
src/
├── components/
│   ├── TheNavbar.vue       # Fixed glassmorphism navbar
│   ├── TheFooter.vue       # Full footer with social links
│   └── WhatsAppButton.vue  # Floating WhatsApp CTA
├── views/
│   ├── HomeView.vue        # Hero, features, stats, testimonials
│   ├── AboutView.vue       # Mission, timeline, team
│   └── ContactView.vue     # Contact cards, form, social
├── router/
│   └── index.ts            # Lazy-loaded route config
├── composables/
│   ├── useScrollReveal.ts  # IntersectionObserver reveal
│   └── useNavbar.ts        # Scroll-aware navbar state
├── utils/
│   └── index.ts            # Helper utilities
├── styles/
│   └── main.css            # Global design tokens + utilities
├── assets/
│   ├── images/             # Place your images here
│   ├── icons/              # SVG icons
│   └── animations/         # Lottie/GSAP animation files
├── App.vue
└── main.ts
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Dev Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

---

## 🔧 Configuration

### WhatsApp Number
Update your WhatsApp number in two places:

1. `src/components/WhatsAppButton.vue` — `WHATSAPP_NUMBER` const
2. `src/views/ContactView.vue` — WhatsApp href links

Format: country code + number without `+` (e.g. `919999999999`)

---

## 📦 Recommended Additional Libraries

| Package | Purpose |
|---------|---------|
| `@vueuse/core` | Vue composition utilities (useScroll, useMouse, etc.) |
| `gsap` | Advanced animations (timeline, ScrollTrigger) |
| `@iconify/vue` | 150,000+ icons |
| `vee-validate` + `zod` | Advanced form validation |
| `pinia` | State management |
| `axios` | HTTP client for APIs |
| `lottie-web` | Lottie animation player |

### Install recommended packages:
```bash
npm install @vueuse/core gsap @iconify/vue pinia axios
```

---

## 🎨 Design System

CSS variables are defined in `src/styles/main.css`:

```css
--color-bg: #06060e          /* Page background */
--color-surface: #0d0d1a     /* Card backgrounds */
--color-cyan: #00e5ff        /* Primary accent */
--color-violet: #7c3aed      /* Secondary accent */
--color-rose: #f43f5e        /* Warning / highlight */
--color-gold: #f59e0b        /* Gold accent */
```

### Utility Classes
- `.glass` — Glassmorphism card
- `.glass-strong` — Stronger glassmorphism
- `.gradient-text` — Cyan → Violet gradient text
- `.reveal`, `.reveal-left`, `.reveal-right` — Scroll animations
- `.card-lift` — Hover lift effect
- `.btn-primary`, `.btn-ghost` — Button variants
- `.dot-grid` — Dot pattern background

---

## 🌐 Adding Images

Place images in `src/assets/images/` and import:

```vue
<script setup lang="ts">
import heroImg from '@/assets/images/hero.png'
</script>

<template>
  <img :src="heroImg" alt="Hero" />
</template>
```

---

## 🔍 SEO

Each route updates `document.title` via `router.afterEach()`. Add meta tags using `@vueuse/head` or `vue-meta` for full SEO support:

```bash
npm install @vueuse/head
```

---

## 📱 Responsive Breakpoints (Tailwind)

| Prefix | Min Width |
|--------|-----------|
| `sm:`  | 640px     |
| `md:`  | 768px     |
| `lg:`  | 1024px    |
| `xl:`  | 1280px    |
| `2xl:` | 1536px    |

---

## 🖋️ Fonts

Loaded from Fontshare (free):
- **Clash Display** — Display / headings (bold, geometric)
- **Cabinet Grotesk** — Body text (humanist sans)
- **Space Mono** — Monospace accents (Google Fonts)

---

Made with ♡ using Vue.js 3 + TypeScript + Tailwind CSS
