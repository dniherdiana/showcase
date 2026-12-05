---
id: "02"
name: "Haute-Couture Editorial"
archetype: "EDITORIAL_ASYMMETRY"
feeling: "Refined, Architectural, Poised, High-Fashion, Curated"
brand_suitability: ["Fashion Atelier", "Luxury Retail", "Architecture", "Editorial Magazine"]
hero_topology: "EDITORIAL_7_5_ATELIER"
hero_topology_pool: ["EDITORIAL_7_5_ATELIER", "LOOKBOOK_STAGGERED_SPREAD", "RUNWAY_INDEX_MARGINALIA"]
depth_model: "HAIRLINE_BRASS_STACK"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "3 (DELIBERATE EDITORIAL DRIFT)"
typography:
  display: "'Cormorant Garamond', Georgia, serif"
  body: "'Jost', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Gilda Display', Georgia, serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FDFBF7"
  surface-panel: "#F3EFE6"
  surface-hover: "#EAE4D7"
  ink-primary: "#1A1817"
  ink-muted: "#57534C"
  brand-accent: "#8A6824"
  brand-accent-text: "#FDFBF7"
  border-subtle: "#D5C9B4"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 02: Haute-Couture Editorial

## A. PRESET IDENTITY

**Archetype:** `EDITORIAL / ASYMMETRIC NARRATIVE`

### Spatial Grammar
Unequal columns; deliberate offsets; strong left/right tension; negative space is structural.

### Visual Rhythm
Alternates dense image moments with quiet text intervals.

### Composition Grammar
Image and text do not need equal weight. Use editorial imbalance to establish narrative priority.

### Typography Behavior
Serif display acts as editorial voice; sans/mono metadata acts as catalog annotation.

### Image Behavior
Photography leads the story. Vary crop, scale, and aspect ratio intentionally.

### Component Behavior
Prefer frames, captions, rules, and editorial blocks over conventional UI cards.

### Motion Character
Slow image reveal or subtle position shift; motion should feel like page movement.

### Preset-Specific Anti-Slop
Do not normalize the layout into equal columns, rounded cards, or startup-style feature grids.

### Distinctiveness Test
Remove the colors: the asymmetry, editorial frames, and image-led sequencing must still identify the preset.

## Overview
Luxury editorial and architectural magazine system. Grounded on warm paper (`#FDFBF7`), smooth taupe panels (`#F3EFE6`), and deep charcoal contrast (`#1A1817`). The structure comes alive from column asymmetry, elegant serif typography, and 1px gold hairline dividers (`#C5A059`).

## Composition
* **Hero First Screen:** Asymmetric Editorial Split. The left column (7 cols) contains a large serif headline and straightforward narrative, the right column (5 cols) contains a 4:5 ratio vertical photo frame framed by a 1px border with an authentic archive stamp below it.
* **Services / Specialization:** 2-Column Sticky Architecture. Left section title that is sticky when scrolled, right specification list with variable-width architectural images interspersed with italicized pull-quotes.
* **Portfolio Showcase:** Full-Width Single-Card Focus or Asymmetrical Masonry of varying dimensions (16:10 landscape and 4:5 portrait) complete with budget and project duration metric data.

## Graphics & Depth
* **Shadows:** Zero conventional drop-shadows. Visual depth is built from stacked 1px-lined photo frames and canvas transitions to dark blocks `#1A1817`.
* **Hairline Dividers:** Uses `border-b border-black/10` and `divide-y divide-black/10` to organize data.

## Guardrails
* FORBIDDEN to use rounded corners (radius must be sharply 0px on all elements).
* FORBIDDEN to use rounded geometric sans-serifs as display headings.
* FORBIDDEN to wrap content in rounded cards with soft gray shadows.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
