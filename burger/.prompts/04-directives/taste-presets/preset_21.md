> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 21 — SOFT CLAYMORPHISM 3D (Casual Fintech & Edutech Apps)

## A. PRESET IDENTITY

**Archetype:** `CLAYMORPHISM / INFLATED PHYSICAL UI`

### Spatial Grammar
Large rounded masses with tactile depth; content sits on or inside inflated forms.

### Visual Rhythm
Soft, buoyant, repetitive physical rhythm.

### Composition Grammar
Controls and content behave like physical objects with thickness.

### Typography Behavior
Friendly rounded display; readable against low-contrast surfaces.

### Image Behavior
Soft illustrations, casual product imagery, friendly app scenes.

### Component Behavior
Inflated buttons, clay cards, bubbles, inset/extruded states.

### Motion Character
Small physical bounce/press behavior.

### Preset-Specific Anti-Slop
Do not introduce sharp borders, flat industrial modules, or high-contrast brutalist geometry.

### Distinctiveness Test
Even without color, the inflated/inset shadow physics must identify the preset.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 21: SOFT CLAYMORPHISM 3D (Casual Fintech & Edutech Apps)
================================================================================
---
version: "superdesign-alpha"
name: "Soft claymorphism 3d"
archetype: "ARCHETYPE_CLAY_3D"
description: "Tactile inflated 3D clay system built on double inner/outer shadow physics, 32px bulbous curves, and soft pastel purple tones."
colors:
  background: "#F3F0FF"
  surface: "#E0E7FF"
  surface-dark: "#2E1065"
  text-primary: "#1E1B4B"
  text-secondary: "#475569"
  accent: "#7C3AED"
  link: "#7C3AED"
typography:
  display-lg:
    fontFamily: "Outfit, sans-serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  headline-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.1px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "56px"
rounded:
  control: "9999px"
  card: "32px"
  pill: "9999px"
components:
  navbar:
    background: "#F3F0FF"
    height: "60px"
  button-primary-hero:
    background: "#7C3AED"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "46px"
    padding: "12px 24px"
    shadow: "inset -4px -4px 8px rgba(255, 255, 255, 0.4), inset 4px 4px 8px rgba(0, 0, 0, 0.2), 6px 6px 16px rgba(124, 58, 237, 0.3)"
  button-outline:
    background: "#E0E7FF"
    text-color: "#1E1B4B"
    radius: "9999px"
    height: "46px"
    padding: "12px 24px"
    shadow: "inset -4px -4px 8px rgba(255, 255, 255, 0.6), inset 4px 4px 8px rgba(124, 58, 237, 0.1)"
  card-panel:
    background: "#E0E7FF"
    radius: "32px"
    shadow: "inset -8px -8px 16px rgba(255, 255, 255, 0.6), inset 8px 8px 16px rgba(124, 58, 237, 0.1), 8px 8px 16px rgba(124, 58, 237, 0.15)"
---

## Overview
A soft and tactile 3D claymorphism system, making UI elements look as if they are made of soft clay (*inflated clay*). Utilizes a double shadow (inner shadow for material thickness + outer shadow for floating).

## Composition
* **Hero First Screen:** 3D clay panels emerge from a soft purple background (`#F3F0FF`), featuring bouncy physical buttons.
* **Clay Card Grid:** Thick 32px radius cards positioned closely together with a uniform 3D extruded effect.
* **Clay Bubbles:** Bouncy feature bubbles with soft white highlights on the top left corner.

## Graphics & Depth
* **Double Clay Shadow Formula:** `inset -8px -8px 16px rgba(255,255,255,0.6), inset 8px 8px 16px rgba(124,58,237,0.1), 8px 8px 16px rgba(124,58,237,0.15)`.

## Guardrails
* Do not use sharp 1px solid borders.
* Do not use small radii (<24px).
* Do not use solid black colors.
```

---

