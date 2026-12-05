---
id: "30"
name: "Swiss Minimal"
archetype: "ASYMMETRIC_SWISS"
feeling: "Mathematical, Rational, Architectural, Calm, Grid-Pure"
brand_suitability: ["Architecture Firm", "Graphic Design Bureau", "Typography Studio", "Urban Analytics"]
hero_topology: "LOGIC_GRID_ASYM"
hero_topology_pool: ["LOGIC_GRID_ASYM", "SWISS_INDEX_COLUMN_RAIL", "OFFSET_SPECIMEN_CANVAS"]
depth_model: "PRECISION_HAIRLINE_GRID"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "2px"
  button: "2px"
motion_intensity: "1 (MATHEMATICAL PRECISION)"
typography:
  display: "'Hanken Grotesk', system-ui, sans-serif"
  body: "'Libre Franklin', system-ui, sans-serif"
  mono: "'Martian Mono', ui-monospace, monospace"
typography_alt:
  display: "'Albert Sans', system-ui, sans-serif"
  body: "'Chivo', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F5F5F0"
  surface-panel: "#EAEAE3"
  surface-hover: "#DFDFD6"
  ink-primary: "#181816"
  ink-muted: "#51504A"
  brand-accent: "#2E5A44"
  brand-accent-text: "#F5F5F0"
  border-subtle: "#CFCFC5"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 30: Swiss Minimal

## A. PRESET IDENTITY

**Archetype:** `SWISS MINIMAL / ASYMMETRIC INFORMATION`

### Spatial Grammar
Uneven columns, strict alignment within each column, large negative space.

### Visual Rhythm
Quiet but intellectually tense through uneven proportions.

### Composition Grammar
Use metadata as a counterweight to narrative. Empty space is deliberately placed.

### Typography Behavior
Neutral sans + mono metadata; type size and position create the hierarchy.

### Image Behavior
Sparse and documentary; never decorative.

### Component Behavior
Rules, labels, tables, and open text blocks.

### Motion Character
Near-zero.

### Preset-Specific Anti-Slop
Do not turn Swiss asymmetry into arbitrary random placement.

### Distinctiveness Test
Remove color: column proportion, rules, and whitespace should identify it.

## Overview
The calmest and most authoritative Swiss grid system. Visual structure comes alive from deliberate column asymmetry (wide column 1 for narrative, narrow column 2 for metadata) with razor-thin 1px divider lines.

## Composition
* **Hero First Screen:** Logic grid with variable column widths (planned column asymmetry) and expansive whitespace.
* **Services Grid:** Non-uniform column grid with thin 1px lines.
* **Portfolio Table:** Asymmetrical data matrix using tabular fonts.

## Graphics & Depth
* **Razor-Thin Border:** `1px solid #D0D0C8`.
* **Zero Shadow:** Depth from precise grid asymmetry.

## Guardrails
* Do not use thick shadows or striking colors.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
