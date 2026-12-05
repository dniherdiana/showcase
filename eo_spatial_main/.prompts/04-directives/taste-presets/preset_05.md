---
id: "05"
name: "Avant-Garde Kinetic Brutalism"
archetype: "BRUTALIST_SPLIT"
feeling: "Bold, Raw, Kinetic, Unapologetic, Gallery-Grade"
brand_suitability: ["Creative Agency", "Design Studio", "Art Exhibition", "Cultural Festival"]
hero_topology: "BRUTAL_COLLAGE_SPLIT"
hero_topology_pool: ["BRUTAL_COLLAGE_SPLIT", "DIAGONAL_POSTER_STACK", "EXPOSED_GRID_MANIFESTO"]
depth_model: "HARD_OFFSET_SHADOW_2PX"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "5 (HARD SNAP KINETICS)"
typography:
  display: "'Syne', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bricolage Grotesque', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F0F0F0"
  surface-panel: "#FFFFFF"
  surface-hover: "#E4E4E0"
  ink-primary: "#0A0A0A"
  ink-muted: "#3F3F3F"
  brand-accent: "#E2FF00"
  brand-accent-text: "#0A0A0A"
  border-subtle: "#0A0A0A"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 05: Avant-Garde Kinetic Brutalism

## A. PRESET IDENTITY

**Archetype:** `GRAPHIC BRUTALISM / VISUAL TENSION`

### Spatial Grammar
Hard axes with deliberate imbalance, scale collisions, blocks, and occasional diagonal cuts.

### Visual Rhythm
Interrupted and energetic rather than evenly spaced.

### Composition Grammar
Use visual confrontation: oversized type against hard blocks, strong borders, offset objects, and controlled imbalance.

### Typography Behavior
Display typography is a graphic object. Scale and weight are primary compositional tools.

### Image Behavior
High-contrast photography or graphic media can collide with typography rather than sit politely beside it.

### Component Behavior
Hard-edged controls and panels; component boundaries can become graphic elements.

### Motion Character
Short, decisive interaction feedback; kinetic effects only when they reinforce the graphic language.

### Preset-Specific Anti-Slop
Do not soften the system into rounded SaaS cards or neutral editorial minimalism.

### Distinctiveness Test
If all color is removed, hard edges, scale contrast, and imbalance must still make it recognizable.

## Overview
International-class avant-garde graphic system. Rejects rounded corners and blurred shadows. Structure is enforced by thick solid black 2px lines, hard offset shadows, and acid neon color accents (`#E2FF00`) as well as cobalt blue (`#0038FF`).

## Composition
* **Hero First Screen:** Large diagonally skewed/transformed headline with solid color blocks cut by diagonal lines (`clip-path`), alongside high-contrast black-and-white photo frames.
* **Kinetic Marquee:** 1 pure-CSS scrolling text ribbon across the section with a black background and acid neon text.
* **Feature & Portfolio:** Slightly rotated cards (-2° / 2°) that straighten upon cursor hover, each carrying a solid shadow `4px 4px 0 #000000`.

## Graphics & Depth
* **Hard Offset Shadows:**
  * Default: `4px 4px 0px #000000`
  * Active/Elevated: `8px 8px 0px #000000`
  * Zero blur, zero transparency.
* **Section Dividers:** At least 1 diagonal slicer `clip-path: polygon(0 0, 100% 4vw, 100% 100%, 0 100%)` between sections.

## Guardrails
* FORBIDDEN to use blurred shadows or smooth gradients.
* FORBIDDEN to use border-radius > 0px.
* FORBIDDEN to use dim pastel colors.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
