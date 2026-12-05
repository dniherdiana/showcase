---
id: "11"
name: "Cyber-Aesthetics Dark Mode"
archetype: "CAD_BLUEPRINT_DARK"
feeling: "Forensic, Schematic, Razor-Sharp, High-Contrast, Technical"
brand_suitability: ["Cybersecurity", "Deep Tech", "Hardware Firmware", "Security Audits"]
hero_topology: "CAD_BLUEPRINT_TERMINAL"
hero_topology_pool: ["CAD_BLUEPRINT_TERMINAL", "SCHEMATIC_COORDINATE_SPLIT", "MONOCHROME_NODE_LEDGER"]
depth_model: "CAD_GRID_HAIRLINE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "4px"
  button: "4px"
motion_intensity: "3 (SCHEMATIC GRID SNAP)"
typography:
  display: "'Oxanium', system-ui, sans-serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Tektur', system-ui, sans-serif"
  body: "'Overpass', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
colors:
  surface-ground: "#08080A"
  surface-panel: "#121318"
  surface-hover: "#1B1D24"
  ink-primary: "#F8FAFC"
  ink-muted: "#9CA3AF"
  brand-accent: "#00E5FF"
  brand-accent-text: "#08080A"
  border-subtle: "#262933"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 11: Cyber-Aesthetics Dark Mode

## A. PRESET IDENTITY

**Archetype:** `CYBER BLUEPRINT / TECHNICAL ATMOSPHERE`

### Spatial Grammar
Dark canvas with technical grid references, sharp panel geometry, and layered interface zones.

### Visual Rhythm
Dense technical information interrupted by deliberate atmospheric gaps.

### Composition Grammar
Blueprint/grid is the environmental layer; technical content sits on top of it.

### Typography Behavior
Oxanium for system identity; mono for technical notation.

### Image Behavior
Diagrams, schematics, terminal-like data, and technical visuals.

### Component Behavior
Glass/technical panels, labels, data matrices, system indicators.

### Motion Character
Reactive hover and small system-state animations.

### Preset-Specific Anti-Slop
Do not use neon glow as the sole source of identity; every technical graphic must have meaning.

### Distinctiveness Test
Remove the cyan: blueprint geometry and technical layering must still identify the preset.

## Overview
Technical dark canvas system resembling precision machine interfaces and CAD specification sheets. Grounded in a pitch-black background (`#08080A`), blueprint grid lines, and electric cyan accents (`#00F0FF`).

## Composition
* **Hero First Screen:** Dark canvas layered with a 32px technical grid. Oxanium headline featuring a subtle cyan glow on primary keywords, flanked by a terminal badge in the panel corner.
* **Services / Features:** Asymmetrical 3x3 bento layout featuring semi-transparent panels that emit a cyan glow border upon cursor hover.
* **Data Matrix Portfolio:** Dense thumbnail grid featuring instant technical data overlays on hover.

## Graphics & Depth
* **Blueprint Grid:** `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`.
* **Cyan Glow Elevation:** `box-shadow: 0 0 20px rgba(0, 240, 255, 0.15)`.

## Guardrails
* Strictly prohibit the use of serif or friendly rounded fonts.
* Strictly prohibit disruptive, repetitive pulse animations.
* Strictly prohibit multi-colored text gradients; utilize pure cyan exclusively.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
