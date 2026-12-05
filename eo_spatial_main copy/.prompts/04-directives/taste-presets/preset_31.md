---
id: "31"
name: "Immersive Modern"
archetype: "CINEMATIC_DEPTH"
feeling: "Cinematic, Layered, Atmospheric, Expansive, Story-Led"
brand_suitability: ["Travel Luxury", "Automotive", "Film Production", "Spatial Showcase"]
hero_topology: "LAYERED_FULLBLEED_STAGE"
hero_topology_pool: ["LAYERED_FULLBLEED_STAGE", "PARALLAX_CHAPTER_SPLIT", "CINEMATIC_INDEX_COVER"]
depth_model: "LAYERED_PHOTO_DEPTH"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "4px"
  button: "9999px"
motion_intensity: "5 (CINEMATIC DEPTH SCROLL)"
typography:
  display: "'Syne', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Clash Display', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#0D0E0C"
  surface-panel: "#181A17"
  surface-hover: "#232621"
  ink-primary: "#FAF9F6"
  ink-muted: "#ABA99F"
  brand-accent: "#8BA68E"
  brand-accent-text: "#0D0E0C"
  border-subtle: "#2E322C"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 31: Immersive Modern

## A. PRESET IDENTITY

**Archetype:** `IMMERSIVE CINEMATIC / LAYERED DEPTH`

### Spatial Grammar
Foreground, midground, background are explicitly separated; depth replaces flat section stacking.

### Visual Rhythm
Scene-based, with visual transitions between layers.

### Composition Grammar
Text can sit between visual planes, but the primary CTA must remain anchored and readable.

### Typography Behavior
Expressive display with enough weight to survive imagery.

### Image Behavior
Cinematic full-bleed media is central.

### Component Behavior
Layered media frames rather than conventional cards.

### Motion Character
Slow depth, parallax, reveal, or camera-like transitions when performance permits.

### Preset-Specific Anti-Slop
Do not use flat 2D blocks as the dominant composition.

### Distinctiveness Test
If all imagery is replaced by gray rectangles, the layer hierarchy should still be visible.

## Overview
A layered dark cinematic system (*layered cinematic depth*). It rejects flat 2D layouts and creates tiered visual depth among foreground text elements, midground photography, and atmospheric background textures.

## Composition
* **Hero First Screen:** Layered full-bleed photography with headline text emerging between visual layers.
* **Services Bands:** Wide dark bands with cinematic visual pauses.
* **Portfolio Showcase:** Scrollable showcase with tiered visual depth effects.

## Graphics & Depth
* **Cinematic Floating Shadow:** `0 20px 60px rgba(0, 0, 0, 0.5)`.

## Guardrails
* Strictly prohibit the creation of flat 2D layouts lacking layer depth.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
