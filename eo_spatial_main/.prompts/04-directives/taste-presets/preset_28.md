---
id: "28"
name: "Soft Editorial"
archetype: "IMAGE_LED_JOURNAL"
feeling: "Literary, Intimate, Warm-Print, Photo-Led, Thoughtful"
brand_suitability: ["Digital Magazine", "Photography Portfolio", "Interior Design", "Culture Journal"]
hero_topology: "SOFT_SPLIT_4555"
hero_topology_pool: ["SOFT_SPLIT_4555", "JOURNAL_FEATURE_LEAD", "DIAPHRAGM_PHOTO_ESSAY"]
depth_model: "1PX_MICRO_FRAME"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "4px"
  button: "9999px"
motion_intensity: "2 (GENTLE EDITORIAL PACE)"
typography:
  display: "'Playfair Display', Georgia, serif"
  body: "'Source Serif 4', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Newsreader', Georgia, serif"
  body: "'Karla', system-ui, sans-serif"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#F6F3ED"
  surface-panel: "#ECE7DD"
  surface-hover: "#E2DBD0"
  ink-primary: "#1E1D1A"
  ink-muted: "#575249"
  brand-accent: "#8E442D"
  brand-accent-text: "#F6F3ED"
  border-subtle: "#D2C9BA"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 28: Soft Editorial

## A. PRESET IDENTITY

**Archetype:** `IMAGE-LED EDITORIAL / PUBLICATION`

### Spatial Grammar
Variable-width image blocks, editorial columns, asymmetric image/text relationships.

### Visual Rhythm
Image → caption → narrative → image; like a visual journal.

### Composition Grammar
Photography establishes the opening beat of each story unit.

### Typography Behavior
Serif editorial display plus small mono metadata.

### Image Behavior
Images are primary content, not decoration.

### Component Behavior
Captions, bylines, metadata, image frames, article blocks.

### Motion Character
Subtle editorial reveals; avoid app-like microinteractions.

### Preset-Specific Anti-Slop
Do not normalize every image to identical cards or dimensions.

### Distinctiveness Test
Grayscale must preserve the publication-like image sequencing.

## Overview
Visual magazine system where each item is introduced by a variable-sized leading photo before the description text below it (*image-led publication*).

## Composition
* **Hero First Screen:** Asymmetrical 45/55 split with a 1px micro-border surrounding the photo.
* **Image-Led Services:** Each service item is led by a photo first (variable width) followed by the description text.
* **Variable Width Blocks:** Portfolio photo arrangement of mixed dimensions (some full width, some half width).

## Graphics & Depth
* **Micro-Border:** `1px solid rgba(166, 93, 69, 0.15)`.
* **Shadow:** Very thin `0 1px 2px rgba(0, 0, 0, 0.04)`.

## Guardrails
* Do not lock photos into uniformly sized boxes.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
