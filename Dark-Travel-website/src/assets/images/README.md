# Assets Folder

This folder contains all static assets for the NovaTech website.

## Structure

```
assets/
├── images/         # Raster images (PNG, JPG, WebP)
│   └── README.md   # (this file)
├── icons/          # SVG icon files
└── animations/     # Lottie (.json) or GSAP animation files
```

## Importing Images in Vue Components

```vue
<script setup lang="ts">
// Static import (recommended — Vite optimizes these)
import logoImg from '@/assets/images/logo.png'
import heroImage from '@/assets/images/hero.webp'

// Dynamic import with template literal (for dynamic paths)
const getImage = (name: string) => new URL(`../assets/images/${name}`, import.meta.url).href
</script>

<template>
  <img :src="logoImg" alt="Logo" />
  <img :src="getImage('hero.webp')" alt="Hero" />
</template>
```

## Recommended Image Formats

- **WebP** — Best for photos and complex images (modern browsers)
- **SVG** — For logos, icons, and illustrations
- **PNG** — For images with transparency
- **JPG** — For photos where size matters

## Placeholder Image Services

For development, you can use:
- https://picsum.photos/800/600 — Random photos
- https://placehold.co/800x600 — Solid color placeholders
- https://unsplash.it/800/600 — Unsplash random images
