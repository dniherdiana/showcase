---
id: "69"
name: "Vibrant Urban Collage"
archetype: "URBAN_COLLAGE_DIRECTORY"
feeling: "Energetic, City-Guide, Editorial-Street, Scannable, Bright"
brand_suitability: ["City Guides", "Local Discovery", "Food Festivals", "Creative Directories"]
hero_topology: "FLOATING_SEARCH_COLLAGE"
hero_topology_pool: ["FLOATING_SEARCH_COLLAGE", "STREET_ZINE_SPLIT", "HIGHLIGHTER_INDEX_BAND"]
depth_model: "CRISP_PAPER_CARD_SHADOW"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "12px"
  button: "9999px"
motion_intensity: "3 (SNAPPY CARD LIFT)"
typography:
  display: "'Anton', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bebas Neue', system-ui, sans-serif"
  body: "'Be Vietnam Pro', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(95% 0.01 90)"
  surface-panel: "oklch(100% 0 0)"
  surface-hover: "oklch(91% 0.03 95)"
  ink-primary: "oklch(15% 0 0)"
  ink-muted: "oklch(42% 0 0)"
  brand-accent: "oklch(90% 0.19 98)"
  brand-accent-text: "oklch(14% 0 0)"
  border-subtle: "oklch(84% 0.01 90)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 69: Vibrant Urban Collage

## 1. Topologi & Layout
- **Floating Search Widget:** UI utama di Hero berupa form pencarian/booking (seperti Airbnb) berbentuk pil besar yang melayang di tengah layar.
- **Collage Background:** Latar belakang dipenuhi ilustrasi pop-art atau kolase foto yang sangat ramai, berwarna-warni (Pink, Kuning, Biru).

## 2. Model Kedalaman (Depth & Geometry)
- **Pill Shapes:** Semua elemen interaktif (tombol, input form) sangat membulat (`rounded-full`).
- **High Elevation:** Panel form yang melayang memiliki bayangan lembut namun luas (`shadow-2xl`) untuk memisahkannya dari background yang ramai.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
