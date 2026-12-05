---
id: "49"
name: "Playful EdTech Illustration"
archetype: "PLAYFUL_EDTECH_WORLD"
feeling: "Encouraging, Cheerful, Clear, Illustrated, Accessible"
brand_suitability: ["EdTech", "Children Education", "E-Learning", "Tutoring Platform"]
hero_topology: "ILLUSTRATED_SCATTER_HERO"
hero_topology_pool: ["ILLUSTRATED_SCATTER_HERO", "STORYBOOK_LEARNING_SPLIT", "MODULE_ISLAND_DECK"]
depth_model: "BOUNCY_TACTILE_SHADOW"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "20px"
  button: "9999px"
motion_intensity: "3 (FRIENDLY PLAYFUL EASE)"
typography:
  display: "'Baloo 2', system-ui, sans-serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Fredoka', system-ui, sans-serif"
  body: "'Lexend', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(94% 0.06 145)"
  surface-panel: "oklch(99% 0.008 90)"
  surface-hover: "oklch(90% 0.08 145)"
  ink-primary: "oklch(18% 0.02 250)"
  ink-muted: "oklch(40% 0.025 250)"
  brand-accent: "oklch(44% 0.16 145)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(78% 0.08 145)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 49: Playful EdTech Illustration



## Overview
An educational platform that uses 2D character illustrations as its primary visual language. Strong primary colors (Green, Yellow, Red, Blue) are used boldly to create positive and inclusive energy. Academic content is presented visually through illustration cards that "fly" and stack, rather than dry data tables. Ground Truth reference: Maxima (maximalearn.com).

## Composition & Graphic Rules
* **Illustrated Hero Scatter:** The Hero MUST use 2D character illustrations positioned freeform (tilted, floating, stacked) on a solid color background. Not product photos and not videos.
* **Section Color Blocking:** Each main section uses a different solid background color (Bright Green, Warm Cream, Black, Pink) alternating to create a visual rhythm like a storybook.
* **Giant Kinetic Word Art:** Key conceptual words (like "learn") are displayed in giant sizes (`text-6xl` max) with differently colored letters and slightly tilted, serving as dramatic visual anchors.
* **Floating Cloud Elements:** Decorative cloud elements (simple SVGs) are placed randomly as texture overlays to reinforce the atmosphere of an imaginative children's world.
* **Card Stack 3D Tilt:** Content cards (courses, features) are tilted with varying CSS `rotate`, creating the illusion of a stack of papers scattered on a desk.
* **Bold Educational CTA:** CTA buttons use Extra Bold/Black fonts with high contrast colors (Yellow on Green, White on Black). CTA text must be empowering and enthusiastic.
* **Mascot Footer:** The page closes with a large brand mascot character alongside a giant typography logo, on a Pink background or the most festive brand color.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
