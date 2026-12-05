---
id: "27"
name: "Quiet Luxury Minimal"
archetype: "WHITESPACE_FIRST"
feeling: "Serene, Unhurried, Architectural, Whispered, Timeless"
brand_suitability: ["High-End Spa", "Boutique Hotel", "Artisan Ceramics", "Minimalist Fashion"]
hero_topology: "SERIF_WHITESPACE_PAUSE"
hero_topology_pool: ["SERIF_WHITESPACE_PAUSE", "MONOLITH_RIGHT_CROP", "QUIET_FOLIO_BAND"]
depth_model: "ZERO_BORDER_WHITESPACE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "2 (SLOW ARCHITECTURAL FADE)"
typography:
  display: "'Instrument Serif', Georgia, serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Boska', Georgia, serif"
  body: "'Satoshi', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F7F5F0"
  surface-panel: "#ECE8DF"
  surface-hover: "#E2DDD1"
  ink-primary: "#1C1C1A"
  ink-muted: "#54524B"
  brand-accent: "#2E4A39"
  brand-accent-text: "#F7F5F0"
  border-subtle: "#D5CFC3"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 27: Quiet Luxury Minimal

## A. PRESET IDENTITY

**Archetype:** `QUIET LUXURY / WHITESPACE AS MATERIAL`

### Spatial Grammar
Extremely open composition, narrow text measures, isolated objects, long pauses.

### Visual Rhythm
Slow and sparse.

### Composition Grammar
A small number of elements receive disproportionate attention through space, not size.

### Typography Behavior
Serif voice with generous line-height and restrained scale.

### Image Behavior
Few, highly curated images; quality and context matter more than quantity.

### Component Behavior
Prefer naked content, rules, captions, and simple controls over cards.

### Motion Character
Slow fade/reveal only.

### Preset-Specific Anti-Slop
Do not fill empty space with cards, decorative shapes, or oversized marketing copy.

### Distinctiveness Test
If the page still looks crowded after removing color, the preset has failed.

## Overview
The most quiet and exclusive preset. Eliminates all card boxes, borders, and shadows. Expansive *whitespace* is the primary feature making a statement of luxury.

## Composition
* **Hero First Screen:** Elegant serif headline on the left with a vastly expansive empty space on the right before a small artistic photo appears.
* **Services Columns:** Narrow text columns without borders or cards, separated by extremely generous vertical spacing.
* **Single Image Portfolio:** 1 photo per slow-scroll viewport with a 1-line caption.

## Graphics & Depth
* **Zero Shadow & Zero Border:** Pure depth from the rhythm of empty spatial breaks.

## Guardrails
* Do not create any cards or borders.
* Do not display multiple small photos simultaneously in 1 viewport.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
