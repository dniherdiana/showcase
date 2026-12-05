---
id: "57"
name: "Modular Rectilinear Polyomino"
archetype: "POLYOMINO_MODULAR"
feeling: "Interlocking, Graphic, Bold, Systematic, Kinetic-Grid"
brand_suitability: ["Logistics Platforms", "Modular Storage", "Puzzle Games", "Industrial Systems"]
hero_topology: "POLYOMINO_INTERLOCK_GRID"
hero_topology_pool: ["POLYOMINO_INTERLOCK_GRID", "MODULAR_CRATE_SPLIT", "RECTILINEAR_MATRIX_STAGE"]
depth_model: "THICK_BLACK_FLAT_BLOCKS"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "3 (SNAP-LOCK MODULES)"
typography:
  display: "'Unbounded', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Martian Mono', ui-monospace, monospace"
typography_alt:
  display: "'Archivo Black', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F8FAFC"
  surface-panel: "#EDF1F6"
  surface-hover: "#E0E7F0"
  ink-primary: "#0F172A"
  ink-muted: "#334155"
  brand-accent: "#BE123C"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#0F172A"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 57: Modular Rectilinear Polyomino



## Overview
A playful yet disciplined structural architecture based on modular rectilinear packing. Cards interlock with tight precision like architectural floorplans or Tetris blocks, highlighted with bold black outlines and vivid primary accent hues.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
