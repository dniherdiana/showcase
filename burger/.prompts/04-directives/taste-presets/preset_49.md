> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 49 — PLAYFUL EDTECH ILLUSTRATION

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "49"
name: "Playful EdTech Illustration"
archetype: "Illustrated Learning Platform / Warm Educational Stage"
feeling: "Warm, inclusive, cheerful, empowering. Feels like a serious playground but not scary. Full of inviting, non-intimidating illustrative characters"
brand_suitability: ["EdTech", "Children Education", "Workforce Training", "E-Learning", "Non-Profit Education", "Tutoring Platform"]
hero_topology: "ILLUSTRATED_SCATTER_HERO"
depth_model: "FLAT_ILLUSTRATION_LAYER"
layout_symmetry: "ORGANIC_FREEFORM"
radius_scope: "rounded-2xl" # 16px to 24px, cards feel soft
motion_intensity: "6 (FLOATING ILLUSTRATION WOBBLE)"
typography:
  display: "Nunito, Poppins, Fredoka One"
  heading: "Nunito Black, Poppins Bold"
  body: "Nunito, Poppins"
  accent: "Fredoka One"
colors:
  surface-ground: "oklch(90% 0.15 145)"
  surface-warm: "oklch(95% 0.05 80)"
  surface-dark: "oklch(15% 0.01 260)"
  surface-pink: "oklch(82% 0.15 340)"
  brand-accent-green: "oklch(65% 0.22 145)"
  brand-accent-yellow: "oklch(85% 0.20 90)"
  brand-accent-blue: "oklch(60% 0.22 255)"
  brand-accent-red: "oklch(60% 0.25 25)"
  text-ink-primary: "oklch(15% 0.01 260)"
  text-ink-light: "oklch(98% 0 0)"
  border-border-subtle: "oklch(80% 0.10 145)"
tokens:
  radius:
    hero: "24px"
    card: "20px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(90% 0.15 145)"
    backdrop-filter: "none"
    border-bottom: "none"
    style: "Flat navbar, logo on left, nav links on right, CTA pill"
  button-primary:
    background: "oklch(85% 0.20 90)"
    text-color: "oklch(15% 0.01 260)"
    radius: "9999px"
    border: "none"
    font-weight: "800"
  card-panel:
    background: "oklch(98% 0 0)"
    border: "none"
    radius: "20px"
    shadow: "0 8px 32px oklch(65% 0.22 145 / 0.20)"
```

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

---

