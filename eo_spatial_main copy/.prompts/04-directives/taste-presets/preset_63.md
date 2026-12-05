---
id: "63"
name: "Rubberhose Neo-Brutalist"
archetype: "RUBBERHOSE_RETRO_PRINT"
feeling: "Vintage-Cartoon, Tactile, Ink-Heavy, Bold, Playful-Raw"
brand_suitability: ["Streetwear", "Craft Beverage", "Indie Studios", "Creative Campaigns"]
hero_topology: "SPLIT_LEFT_RUBBERHOSE_MEDIA"
hero_topology_pool: ["SPLIT_LEFT_RUBBERHOSE_MEDIA", "COMIC_PANEL_STAGGER", "POSTER_INK_SHOWCASE"]
depth_model: "HARD_INK_OFFSET_BORDER"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "3 (CARTOON SNAP HOVER)"
typography:
  display: "'Shrikhand', Georgia, serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Fraunces', Georgia, serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(92% 0.015 90)"
  surface-panel: "oklch(97% 0.01 90)"
  surface-hover: "oklch(87% 0.02 90)"
  ink-primary: "oklch(12% 0 0)"
  ink-muted: "oklch(36% 0.01 90)"
  brand-accent: "oklch(14% 0 0)"
  brand-accent-text: "oklch(96% 0.01 90)"
  border-subtle: "oklch(15% 0 0)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 63: Rubberhose Neo-Brutalist

## 1. Topologi & Layout
- **Bento & Pill Menus:** Navigasi atas menggunakan tombol berbentuk pil (`rounded-full`) dengan garis luar hitam tebal.
- **Hero:** Judul berukuran masif di sebelah kiri, dengan ilustrasi karakter besar di sebelah kanan. Layout bawah hero langsung dilanjutkan dengan grid Bento yang padat.

## 2. Model Kedalaman (Depth & Geometry)
- **Thick Outlines:** Dilarang menggunakan bayangan transparan. Semua elemen UI, tombol, dan kartu wajib memiliki garis luar hitam pekat setebal 2px atau 3px (`border-2 border-black`).
- **Heavy Radius:** Kartu (Bento) menggunakan sudut sangat membulat (`rounded-3xl` atau `rounded-2xl`).

## 3. Eksekusi Tipografi
- Judul sangat tebal dan bulat (Chunky). Teks body menggunakan font yang lebih rapat/kondensata agar seimbang dengan judul yang memakan banyak tempat.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
