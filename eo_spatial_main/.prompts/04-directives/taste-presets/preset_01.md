---
id: "01"
name: "Product-Tile Whiteout"
archetype: "SYMMETRICAL_PRODUCT_STAGE"
feeling: "Industrial, Crisp, Clinical, Product-First, Restrained"
brand_suitability: ["Consumer Electronics", "Retail Hardware", "Gadgets", "Direct-to-Consumer"]
hero_topology: "CENTERED_PRODUCT_STAGE"
hero_topology_pool: ["CENTERED_PRODUCT_STAGE", "DUAL_SPEC_STAGE_BLEED", "ALTERNATING_BAND_SHOWCASE"]
depth_model: "FLAT_COLOR_BLOCKS"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "2 (RESTRAINED PRODUCT REVEAL)"
typography:
  display: "'Manrope', system-ui, sans-serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Albert Sans', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F5F5F7"
  surface-panel: "#FFFFFF"
  surface-hover: "#EAEAEF"
  ink-primary: "#1D1D1F"
  ink-muted: "#515156"
  brand-accent: "#0066CC"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#D2D2D7"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 01: Product-Tile Whiteout

## A. PRESET IDENTITY

**Archetype:** `PRODUCT STAGE / CENTERED FOCUS`

### Spatial Grammar
Symmetrical axis; generous central field; horizontal staging; controlled vertical stacking.

### Visual Rhythm
Slow, sequential product reveal. One dominant object or proposition per visual field.

### Composition Grammar
Center-led composition. Product/media may extend beyond its stage, but text remains anchored to a stable central axis.

### Typography Behavior
Typography is product-label-like: restrained scale, tight hierarchy, minimal decorative treatment.

### Image Behavior
Product or service evidence is the visual hero. Prefer one strong image over collections of small images.

### Component Behavior
Sections are fields, not cards. Use cards only for genuinely independent products or comparisons.

### Motion Character
Subtle reveal, scale, or opacity transitions; no decorative continuous motion.

### Preset-Specific Anti-Slop
Do not convert the stage into a generic split hero, bento dashboard, or SaaS card grid.

### Distinctiveness Test
In grayscale, the centered product-stage grammar must remain immediately recognizable.

## Overview
Retail industrial system with a dominant off-white canvas (`#F5F5F7`) and white panels (`#FFFFFF`) stacked without borders and without shadows. The structure is built purely from alternating color block contrast (off-white ↔ solid black) and firm medium-weight typography. The blue color (`#0071E3`) is highly rationalized and must only appear on pill buttons and link text.

## Composition
* **Hero First Screen:** Symmetrical centered structure. 1-line headline at the top, followed by a 1-line subhead, a pair of 2 pill buttons (solid + outline), then a large product/artwork photo bleeding downwards out of the text container. Rejects asymmetrical hero patterns.
* **Mid-Page Rhythm:** Full-width promo band rhythm (100/100/100) alternating between light and dark colors, then breaking into a 2x2 Bento Block (49/49 split), followed by a Media Horizontal Scrolling Rail for dynamic visual showcasing.
* **Footer:** Closed with a dense 5-column footer separated by thin 1px lines.

## Graphics & Depth
* **Shadows:** Zero shadow on content cards. Elevation L1 diffuse studio light `rgba(0,0,0,0.15) 0 20px 40px` only for floating mockup elements.
* **Navbar Glass:** `subtle translucent chrome reserved strictly for floating navigation capsules` with a bottom border of `rgba(0,0,0,0.08) 1px solid`.

## Guardrails
* FORBIDDEN to add border or border-radius to section panels (must be 0px).
* FORBIDDEN to use blue accent colors on headings, icons, or section backgrounds.
* FORBIDDEN to use left-text/right-photo split hero layouts.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
