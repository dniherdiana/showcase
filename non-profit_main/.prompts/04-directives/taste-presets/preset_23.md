---
id: "23"
name: "Hand-Drawn Indie Sketch"
archetype: "INDIE_SCRAPBOOK"
feeling: "Handmade, Personal, Warm, Witty, Notebook-Craft"
brand_suitability: ["Indie Maker", "Artisan Bakery", "Personal Blog", "Creative Portfolio", "EdTech"]
hero_topology: "INDIE_CENTER_SCRIBBLE"
hero_topology_pool: ["INDIE_CENTER_SCRIBBLE", "SKETCHBOOK_ANNOTATION_SIDEBAR", "SCRAPBOOK_PINBOARD_SPLIT"]
depth_model: "INK_SCRIBBLE_OFFSET"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "2 (HANDMADE WIGGLE & TILT)"
typography:
  display: "'Caveat', cursive"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Patrick Hand', cursive"
  body: "'Quicksand', system-ui, sans-serif"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#FFFDF7"
  surface-panel: "#F7F2E6"
  surface-hover: "#EFE7D4"
  ink-primary: "#1C1917"
  ink-muted: "#57534E"
  brand-accent: "#C2410C"
  brand-accent-text: "#FFFDF7"
  border-subtle: "#292524"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 23: Hand-Drawn Indie Sketch

## A. PRESET IDENTITY

**Archetype:** `INDIE SCRAPBOOK / HANDMADE IMPERFECTION`

### Spatial Grammar
Irregular edges, rotated media, overlapping paper-like objects, but stable reading order.

### Visual Rhythm
Human and slightly unpredictable.

### Composition Grammar
Controlled imperfection: not every object aligns, but important content remains easy to scan.

### Typography Behavior
Handwritten display is an accent voice; body remains highly readable.

### Image Behavior
Real process, handmade objects, workspace, food, maker portraits.

### Component Behavior
Paper notes, taped images, irregular frames, handwritten labels.

### Motion Character
Small hand-made feel: subtle tilt/reveal; avoid polished corporate transitions.

### Preset-Specific Anti-Slop
Do not make every element crooked or fill the page with fake tape/doodles.

### Distinctiveness Test
Grayscale should retain paper, rotation, and handmade framing.

## Overview
A warm and personal artisanal scrapbook system. Uses handwritten Caveat font for headlines, naturally wavy irregular border-radii (*wavy irregular radius*), and photos placed at a slight tilt (-2° to 2°).

## Composition
* **Hero First Screen:** Handwritten headline with a hand-drawn underline, accompanied by a -2° tilted product photo in a physical album style.
* **Scrapbook Services:** Cards with organic asymmetrical borders softly overlapping each other.
* **Paper Note Testimonials:** Quotes on torn paper textured panels.

## Graphics & Depth
* **Wavy Irregular Radius:** `border-radius: 255px 15px 225px 15px/15px 225px 15px 255px`.
* **Shadows:** Very soft shadows `0 4px 12px rgba(0, 0, 0, 0.05)`.

## Guardrails
* Do not use rigid geometric fonts.
* Do not use perfectly upright photos without scrapbook rotation.

## Folded Variant (from Archived Preset 70: Sketchbook Doodle)
- **Topology Option (`SKETCHBOOK_ANNOTATION_SIDEBAR`):** Left notebook table-of-contents sidebar paired with hand-drawn callout arrows, subtle 1-degree card tilts, rigid `4px 4px 0px` ink offset shadows, and highlighter marker emphasis for educational docs and indie portfolios.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
