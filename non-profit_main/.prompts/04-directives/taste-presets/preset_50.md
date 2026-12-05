---
id: "50"
name: "Risograph Print Editorial"
archetype: "RISO_OVERPRINT"
feeling: "Tactile, Zine-Craft, Overprint, Spot-Color, Editorial"
brand_suitability: ["Print Studios", "Independent Publishers", "Art Collectives", "Cultural Zines"]
hero_topology: "RISO_OFFSET_MASTHEAD"
hero_topology_pool: ["RISO_OFFSET_MASTHEAD", "DUOTONE_ZINE_SPLIT", "HALFTONE_ISSUE_INDEX"]
depth_model: "OFFSET_INK_BLOCK_4PX"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "2 (STAMP PRINT SNAP)"
typography:
  display: "'Fraunces', Georgia, serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Young Serif', Georgia, serif"
  body: "'Karla', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
colors:
  surface-ground: "oklch(97% 0.01 85)"
  surface-panel: "oklch(93% 0.015 85)"
  surface-hover: "oklch(89% 0.02 85)"
  ink-primary: "oklch(16% 0.02 350)"
  ink-muted: "oklch(40% 0.03 350)"
  brand-accent: "oklch(52% 0.24 355)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(58% 0.18 355)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 50: Risograph Print Editorial



## Overview
A hyper-tactile print aesthetic inspired by Japanese Risograph stencil duplicators. Features deliberate spot-color ink misregistration, high-contrast duotone imagery, micro-halftone dot patterns, and warm fibrous unbleached paper textures. Ground Truth reference: Nieves Books.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
