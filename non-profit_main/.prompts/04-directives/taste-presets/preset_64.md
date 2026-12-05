---
id: "64"
name: "Cozy Claymorphism"
archetype: "COZY_MATTE_BENTO"
feeling: "Warm, Organic-Soft, Cozy, Calm, Tactile-Matte"
brand_suitability: ["Wellness Brands", "Craft Bakery", "Lifestyle Apps", "Pet Care"]
hero_topology: "COZY_MATTE_BENTO_CANVAS"
hero_topology_pool: ["COZY_MATTE_BENTO_CANVAS", "SOFT_TRAY_STORY_SPLIT", "WARM_PILLOW_SHOWCASE"]
depth_model: "SOFT_MATTE_PILLOW_SHADOW"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "24px"
  button: "9999px"
motion_intensity: "2 (GENTLE CUSHION PRESS)"
typography:
  display: "'Recoleta', Georgia, serif"
  body: "'Lexend', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Fraunces', Georgia, serif"
  body: "'Mulish', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(96% 0.02 80)"
  surface-panel: "oklch(99% 0.008 80)"
  surface-hover: "oklch(92% 0.025 80)"
  ink-primary: "oklch(28% 0.045 50)"
  ink-muted: "oklch(46% 0.035 55)"
  brand-accent: "oklch(44% 0.09 145)"
  brand-accent-text: "oklch(98% 0.005 80)"
  border-subtle: "oklch(86% 0.03 80)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 64: Cozy Claymorphism

## 1. Topologi & Layout
- **Dashboard Widget Style:** Halaman tidak terbagi menjadi seksi horizontal panjang, melainkan terdiri dari klaster widget kecil-kecil (Dashboard). 
- **Interactive Canvas:** Area tengah dikhususkan untuk visual interaktif besar, dikelilingi oleh menu panel di sisi kanan dan bawah.

## 2. Model Kedalaman (Depth & Geometry)
- **Claymorphism / Soft UI:** Tombol dan kartu tidak memiliki sudut tajam. Semuanya `rounded-2xl` atau `rounded-full`. 
- **Tactile Shadows:** Menggunakan perpaduan garis pinggir yang sangat pudar dengan bayangan dalam (`inner shadow`) lembut untuk memberi kesan empuk seperti marshmallow.

## 3. Eksekusi Tipografi & Warna
- Tinta tidak pernah menggunakan hitam murni, melainkan coklat gelap (`ink-primary`).
- Font menggunakan gaya membulat (`rounded`), baik untuk Serif maupun Sans-Serif.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
