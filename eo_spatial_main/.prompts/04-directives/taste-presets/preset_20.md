---
id: "20"
name: "Playful Geometric Memphis"
archetype: "MEMPHIS_SHAPES"
feeling: "Joyful, Graphic, Energetic, Colorful, Pop-Festival"
brand_suitability: ["EdTech", "Kids Brands", "Event Organizers", "Creative F&B"]
hero_topology: "CENTERED_MEMPHIS_ORNAMENTS"
hero_topology_pool: ["CENTERED_MEMPHIS_ORNAMENTS", "GEOMETRIC_CONFECT_SPLIT", "POSTER_BLOCK_CAROUSEL"]
depth_model: "FLAT_GRAPHIC_SHAPES"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "24px"
  button: "9999px"
motion_intensity: "3 (BOUNCY GEOMETRIC POP)"
typography:
  display: "'Fredoka', system-ui, sans-serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Baloo 2', system-ui, sans-serif"
  body: "'Quicksand', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
colors:
  surface-ground: "#FEF9C3"
  surface-panel: "#FFFFFF"
  surface-hover: "#FDF2F8"
  ink-primary: "#111827"
  ink-muted: "#374151"
  brand-accent: "#7E22CE"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#111827"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 20: Playful Geometric Memphis

## A. PRESET IDENTITY

**Archetype:** `MEMPHIS / GEOMETRIC PLAY`

### Spatial Grammar
Asymmetric placement of circles, lines, triangles, and blocks around a stable content core.

### Visual Rhythm
Irregular, cheerful, rhythmic.

### Composition Grammar
Content remains structurally clear while geometry creates peripheral energy.

### Typography Behavior
Bold friendly sans; short copy supports visual play.

### Image Behavior
Bright food, children, creators, events, and colorful scenes.

### Component Behavior
Graphic containers, shapes, labels, and playful blocks.

### Motion Character
Small bounces or quick transitions can reinforce playfulness.

### Preset-Specific Anti-Slop
Do not scatter shapes into reading paths or use geometry without compositional purpose.

### Distinctiveness Test
The geometric grammar should remain visible even if all colors are converted to gray.

## Overview
Cheerful Memphis-style system flooded with abstract geometric forms (triangles, circles, squiggles). Interweaves a bright yellow background (`#FEF9C3`), pink panels (`#F472B6`), and light blue (`#38BDF8`), all bound by thick 3px black outlines.

## Composition
* **Hero First Screen:** Central bold headline engulfed by scattered geometric ornaments dominating the periphery.
* **Masonry Asymmetrical Grid:** Variably sized, multicolored service cards intersected by geometric elements nested within the grid gaps.
* **Testimonials:** Irregular geometric forms containing highly contrasting quote text.

## Graphics & Depth
* **Hard Offset Shadows:** `4px 4px 0px #000000`.
* **Border:** `3px solid #000000`.

## Guardrails
* Strictly prohibit rigid monochrome or silent minimalist styling.
* Strictly prohibit soft, blurred shadows.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
