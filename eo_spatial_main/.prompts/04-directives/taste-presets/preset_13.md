---
id: "13"
name: "Neo-Brutalist Pop"
archetype: "STICKER_POP"
feeling: "Playful, Loud, Punchy, Expressive, Youth-Forward"
brand_suitability: ["Gen-Z Consumer Apps", "Creator Economy", "Marketing Agency", "Indie Startups"]
hero_topology: "STICKER_COLLAGE_STAGE"
hero_topology_pool: ["STICKER_COLLAGE_STAGE", "POP_ZINE_ASYM_SPLIT", "BADGE_TICKET_SHOWCASE"]
depth_model: "HARD_2PX_OFFSET_POP"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "12px"
  button: "9999px"
motion_intensity: "4 (TACTILE PRESS SNAP)"
typography:
  display: "'Bricolage Grotesque', system-ui, sans-serif"
  body: "'Outfit', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Archivo Black', system-ui, sans-serif"
  body: "'Rubik', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FEF08A"
  surface-panel: "#FFF7FB"
  surface-hover: "#FCE7F3"
  ink-primary: "#0A0A0A"
  ink-muted: "#333333"
  brand-accent: "#6D28D9"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#0A0A0A"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 13: Neo-Brutalist Pop

## A. PRESET IDENTITY

**Archetype:** `NEO-BRUTAL POP / STICKER GRAPHICS`

### Spatial Grammar
Graphic blocks, offsets, rotation, irregular scale, and strong edge contrast.

### Visual Rhythm
Playful interruption with repeated visual beats, not a calm vertical stack.

### Composition Grammar
Use graphic objects as active participants in composition; they can overlap text/media while preserving reading order.

### Typography Behavior
Heavy sans acts as poster lettering. Short phrases work better than long paragraphs.

### Image Behavior
Polaroid-like, creator, youth, food, and candid imagery.

### Component Behavior
Sticker panels, speech forms, hard-shadow buttons, and graphic labels.

### Motion Character
Snappy hover and micro-interactions; avoid elegant slow fades.

### Preset-Specific Anti-Slop
Do not make every element rotated or turn the system into random decoration.

### Distinctiveness Test
Even without color, hard shadows, sticker geometry, and graphic interruption must remain visible.

## Overview
High-energy, expressive neo-brutalist pop system. Merges vibrant yellow (`#FEF08A`), soft pink (`#FCE7F3`), and electric purple (`#8B5CF6`). Core visual signatures include -2° rotated sticker box elements and solid 6px black shadows with zero blur.

## Composition
* **Hero First Screen:** Bold headline contained within a -2° rotated sticker box featuring a 2px black border, surrounded by tilted polaroid-style photography accented with visual tape effects.
* **Services Grid:** High-contrast pastel cards connected by decisive graphic arrows, each anchored by a solid offset shadow `6px 6px 0 #000000`.
* **Testimonials:** Chunky pop-art speech bubbles with hard 6px drop shadows.

## Graphics & Depth
* **Hard Solid Shadows:** `6px 6px 0px #000000` applied to all buttons and card containers.
* **Border:** Mandatory `2px solid #000000`.

## Guardrails
* Strictly prohibit blurred shadows or soft gradients.
* Strictly prohibit serif fonts or formal corporate styling.
* Strictly prohibit muted, cold colors lacking high contrast.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
