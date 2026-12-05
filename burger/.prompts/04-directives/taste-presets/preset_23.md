> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 23 — HAND-DRAWN INDIE SKETCH (Artisan, Bakery & Handmade)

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

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 23: HAND-DRAWN INDIE SKETCH (Artisan, Bakery & Handmade)
================================================================================
---
version: "superdesign-alpha"
name: "Hand-drawn indie sketch"
archetype: "ARCHETYPE_INDIE_SCRAPBOOK"
description: "Charming artisanal system featuring Caveat script headlines, irregular wavy border radii, -2° rotated photos, and paper textures."
colors:
  background: "#FFFDF9"
  surface: "#F7F3E9"
  surface-dark: "#292524"
  text-primary: "#1C1917"
  text-secondary: "#57534E"
  accent: "#EA580C"
  link: "#EA580C"
typography:
  display-lg:
    fontFamily: "Caveat, cursive"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "1.15"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "Caveat, cursive"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "52px"
rounded:
  control: "9999px"
  card: "255px 15px 225px 15px/15px 225px 15px 255px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFDF9"
    height: "56px"
    border-bottom: "1px solid rgba(28, 25, 23, 0.1)"
  button-primary-hero:
    background: "#EA580C"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "42px"
    padding: "10px 22px"
    hover-background: "#C2410C"
  button-outline:
    background: "transparent"
    text-color: "#1C1917"
    radius: "9999px"
    height: "42px"
    padding: "10px 22px"
    border: "1.5px solid #1C1917"
  card-panel:
    background: "#F7F3E9"
    radius: "255px 15px 225px 15px/15px 225px 15px 255px"
    border: "1.5px solid rgba(28, 25, 23, 0.15)"
---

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
```

---

