---
id: "72"
name: "Midnight Whimsy"
archetype: "NOCTURNAL_WHIMSY_STAGE"
feeling: "Nocturnal, Story-Driven, Ethereal, Tactile, Luminous"
brand_suitability: ["Interactive Exhibits", "Creative AI Tools", "Astrology & Wellness", "Indie Games"]
hero_topology: "INTERACTIVE_CANVAS_CENTER"
hero_topology_pool: ["INTERACTIVE_CANVAS_CENTER", "FLOATING_RAIL_STORY_SPLIT", "CONSTELLATION_CARD_DECK"]
depth_model: "LUMINOUS_HAIRLINE_MATTE"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "24px"
  button: "9999px"
motion_intensity: "3 (GENTLE CELESTIAL DRIFT)"
typography:
  display: "'Alice', Georgia, serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
typography_alt:
  display: "'Gilda Display', Georgia, serif"
  body: "'Quicksand', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(22% 0.04 205)"
  surface-panel: "oklch(28% 0.045 205)"
  surface-hover: "oklch(33% 0.05 205)"
  ink-primary: "oklch(96% 0.015 205)"
  ink-muted: "oklch(79% 0.03 205)"
  brand-accent: "oklch(82% 0.11 200)"
  brand-accent-text: "oklch(16% 0.035 205)"
  border-subtle: "oklch(42% 0.05 205)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 72: Midnight Whimsy

## 1. Topologi & Layout
- **Floating Dock:** Sidebar navigasi tidak menempel ke tepi, melainkan mengambang sebagai pil vertikal (`rounded-full`) di sisi kiri.
- **Center Canvas:** Fokus utama adalah kanvas interaktif di tengah yang memadukan visual magis (awan, bintang) dengan elemen data.

## 2. Model Kedalaman (Depth & Geometry)
- **Glowing Wires:** Elemen UI dibingkai dengan garis rambut tipis yang terkesan menyala (glow) di atas latar belakang gelap.
- **Opaque Luminous Matte Cards:** Kartu-kartu konten di bawah menggunakan permukaan matte pekat solid (`surface-panel`) dengan garis rambut bercahaya halus agar keterbacaan teks tetap tinggi; transparansi halus hanya diperbolehkan pada kapsul navigasi mengambang.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
