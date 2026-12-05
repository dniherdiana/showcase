---
id: "51"
name: "1-Bit Dithered Monochrome"
archetype: "DITHER_1BIT_TERMINAL"
feeling: "Stark, Cypherpunk, Retro-Binary, High-Contrast, Unfiltered"
brand_suitability: ["Hacker Zines", "Retro Tech", "Cypherpunk Tools", "Indie Software"]
hero_topology: "BITMAP_GRID_TERMINAL"
hero_topology_pool: ["BITMAP_GRID_TERMINAL", "DITHER_POSTER_SPLIT", "ASCII_INDEX_CONSOLE"]
depth_model: "1PX_HARSH_PIXEL_SHADOW"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "1 (BINARY STEP CUT)"
typography:
  display: "'Silkscreen', ui-monospace, monospace"
  body: "'IBM Plex Mono', ui-monospace, monospace"
  mono: "'VT323', ui-monospace, monospace"
typography_alt:
  display: "'Pixelify Sans', ui-monospace, monospace"
  body: "'Space Mono', ui-monospace, monospace"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#000000"
  surface-panel: "#0F0F0F"
  surface-hover: "#1E1E1E"
  ink-primary: "#FFFFFF"
  ink-muted: "#CCCCCC"
  brand-accent: "#FFFFFF"
  brand-accent-text: "#000000"
  border-subtle: "#FFFFFF"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 51: 1-Bit Dithered Monochrome



## Overview
A brutalist homage to 1984 Macintosh GUI and early binary computing. All photography and gradients are rendered as ordered 1-bit Floyd-Steinberg or Bayer dither matrices. Zero anti-aliased curves. Every visual asset is binary, high-speed, and ultra-crisp.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
