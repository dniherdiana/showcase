> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 13 — NEO-BRUTALIST POP (Youth Media, Creator & Edutech)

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

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 13: NEO-BRUTALIST POP (Youth Media, Creator & Edutech)
================================================================================
---
version: "superdesign-alpha"
name: "Neo-brutalist pop"
archetype: "ARCHETYPE_STICKER_POP"
description: "High-energy playful scrapbook system featuring -2° rotated sticker boxes, 2px solid black borders, and heavy 6px offset hard shadows."
colors:
  background: "#FEF08A"
  surface: "#FCE7F3"
  surface-dark: "#000000"
  text-primary: "#000000"
  text-secondary: "#262626"
  accent: "#8B5CF6"
  link: "#8B5CF6"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: "1.0"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: "1.1"
    letterSpacing: "-0.2px"
  body-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "56px"
rounded:
  control: "12px"
  card: "12px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "60px"
    border-bottom: "2px solid #000000"
  button-primary-hero:
    background: "#8B5CF6"
    text-color: "#FFFFFF"
    radius: "12px"
    height: "46px"
    padding: "12px 24px"
    border: "2px solid #000000"
    shadow: "6px 6px 0px #000000"
  button-outline:
    background: "#FEF08A"
    text-color: "#000000"
    radius: "12px"
    height: "46px"
    padding: "12px 24px"
    border: "2px solid #000000"
    shadow: "6px 6px 0px #000000"
  card-panel:
    background: "#FFFFFF"
    radius: "12px"
    border: "2px solid #000000"
    shadow: "6px 6px 0px #000000"
---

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
```

---

