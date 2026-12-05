---
id: "43"
name: "Neo-Classic Avant-Garde"
archetype: "AVANT_GARDE_GALLERY"
feeling: "Audacious, High-Fashion, Sculptural, Unexpected, Artistic"
brand_suitability: ["Creative Studios", "Boutique Perfume", "Contemporary Fashion", "Art Direction"]
hero_topology: "FREEFORM_TYPOGRAPHY_ARC"
hero_topology_pool: ["FREEFORM_TYPOGRAPHY_ARC", "OFFSET_COLLAGE_FOLIO", "ASYM_RUNWAY_CANVAS"]
depth_model: "OFFSET_LAYERED_MEDIA"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "5 (EXPRESSIVE GALLERY CHOREOGRAPHY)"
typography:
  display: "'Syne', system-ui, sans-serif"
  body: "'Jost', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bodoni Moda', Georgia, serif"
  body: "'Satoshi', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(95% 0.012 310)"
  surface-panel: "oklch(99% 0.005 310)"
  surface-hover: "oklch(90% 0.02 310)"
  ink-primary: "oklch(16% 0.02 300)"
  ink-muted: "oklch(42% 0.03 300)"
  brand-accent: "oklch(50% 0.24 330)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(80% 0.025 310)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 43: Neo-Classic Avant-Garde



## Overview
A rebellion against traditional grids. Mixes decorative Serif typography (*Syne*) with modern Sans. Utilizes kinetic elements such as running marquees and images that appear (parallax) subtly following the scroll direction, creating a non-static narrative.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
