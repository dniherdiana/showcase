---
id: "14"
name: "Editorial Dark Luxury"
archetype: "DARK_EDITORIAL_SPLIT"
feeling: "Nocturnal, Intimate, Opulent, Architectural, Bespoke"
brand_suitability: ["Fine Jewelry", "Luxury Hospitality", "Private Lounge", "Bespoke Architecture"]
hero_topology: "HOSPITALITY_SPLIT_5050"
hero_topology_pool: ["HOSPITALITY_SPLIT_5050", "OFFSET_PORTRAIT_GALLERY", "ATELIER_CHAPTER_FOLIO"]
depth_model: "HAIRLINE_GOLD_DIVISION"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "3 (MEASURED CINEMATIC EASE)"
typography:
  display: "'Cormorant Garamond', Georgia, serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bodoni Moda', Georgia, serif"
  body: "'Jost', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
colors:
  surface-ground: "#0B0B0C"
  surface-panel: "#141416"
  surface-hover: "#1E1E22"
  ink-primary: "#F4F4F5"
  ink-muted: "#A1A1AA"
  brand-accent: "#D6B46C"
  brand-accent-text: "#0B0B0C"
  border-subtle: "#2E2A22"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 14: Editorial Dark Luxury

## A. PRESET IDENTITY

**Archetype:** `DARK EDITORIAL / NIGHT LUXURY`

### Spatial Grammar
Large dark fields, narrow text columns, image/text tension, fine framing.

### Visual Rhythm
Slow, quiet, cinematic.

### Composition Grammar
Image and text may occupy unequal territory; use darkness as negative space.

### Typography Behavior
Serif display provides sophistication; sans utility text stays quiet.

### Image Behavior
Atmospheric architecture, interiors, fashion, and night photography.

### Component Behavior
Frames, captions, rules, and large media; avoid generic card systems.

### Motion Character
Slow fade/reveal with restrained timing.

### Preset-Specific Anti-Slop
Do not use neon, colorful gradients, or dense dashboard UI.

### Distinctiveness Test
The combination of darkness, serif typography, and fine framing must survive grayscale.

## Overview
Graceful and silent restrained dark luxury system. Utilizes a charcoal black canvas (`#0B0B0C`), deep dark panels (`#141416`), and pure gold accent linework (`#D4AF37`).

## Composition
* **Hero First Screen:** Full-bleed 50/50 vertical split. The left side showcases high-resolution dramatic atmospheric photography; the right side features text framed by a 1px gold border and a gold pill button.
* **Services Bands:** Elongated, atmospheric horizontal bands featuring dim, low-light photography and subtle gold typography.
* **Portfolio Showcase:** Sequential full-bleed imagery driven by a slow scroll cadence, anchored by minimalist technical captions in the lower corners.

## Graphics & Depth
* **Shadows:** Dramatic deep shadows `0 20px 60px rgba(0, 0, 0, 0.6)`.
* **Border:** Thin gold hairline `1px solid rgba(212, 175, 55, 0.2)`.

## Guardrails
* Strictly prohibit bright, glaring colors or neon gradients.
* Strictly prohibit heavy sans-serif typefaces for display headlines.
* Strictly prohibit border-radius on card panels (mandatory 0px).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
