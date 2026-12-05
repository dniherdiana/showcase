---
id: "37"
name: "Spatial Enterprise Layers"
archetype: "OPAQUE_SPATIAL_DEPTH"
feeling: "Deep-Tech, Spatial, Scalable, Executive, Layered"
brand_suitability: ["Enterprise Cloud", "Cybersecurity", "Next-Gen Infrastructure", "Spatial Computing"]
hero_topology: "SPATIAL_OVERLAP_CENTER"
hero_topology_pool: ["SPATIAL_OVERLAP_CENTER", "BLEED_EDGE_STAGE_SPLIT", "ELEVATED_MODULAR_DECK"]
depth_model: "OPAQUE_SPATIAL_LAYERS"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "4 (SMOOTH SPATIAL PARALLAX)"
typography:
  display: "'Supreme', system-ui, sans-serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bespoke Sans', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Fira Code', ui-monospace, monospace"
colors:
  surface-ground: "oklch(15% 0.02 260)"
  surface-panel: "oklch(22% 0.025 260)"
  surface-hover: "oklch(27% 0.03 260)"
  ink-primary: "oklch(96% 0.008 260)"
  ink-muted: "oklch(74% 0.02 260)"
  brand-accent: "oklch(72% 0.16 250)"
  brand-accent-text: "oklch(14% 0.02 260)"
  border-subtle: "oklch(34% 0.03 260)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 37: Spatial Enterprise Layers



## Overview
Executes the *Immersive Modern* aesthetic heavily constrained by the **Opaque Layered Spatial Depth** specifications. Blurs and translucency are strictly reserved for functional control layers (navbars, toolbars) floating over chromatic glows, while content remains grounded in solid, opaque materials for maximum legibility.

## Composition & Graphic Rules
* **Floating Chrome Discipline:** Keep content cards, lists, and reading surfaces strictly opaque matte (`surface-panel`). Restrict subtle translucent surfaces only to floating navigation capsules or compact toolbars.
* **Content Legibility Guardrail:** Do NOT apply frosted glass or backdrop blur to content cards, lists, or reading surfaces. The content layer MUST use solid opaque high-contrast matte materials (`surface-panel`) to ensure WCAG AA >= 4.5:1 accessibility and prevent visual fatigue. Restrict subtle translucent surfaces strictly to floating navigation chrome/capsules.
* **Spatial Overlap:** Elements MUST penetrate section boundaries (negative margins, high z-index) to appear spatially integrated (bleeding edges).
* **Alpha Layering:** There must be a chromatic *glow* (radial gradient) from the brand color positioned dynamically behind the glass functional elements to activate the blur.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
