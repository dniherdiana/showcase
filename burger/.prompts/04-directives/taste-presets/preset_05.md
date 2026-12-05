> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 05 — AVANT-GARDE KINETIC BRUTALISM (Creative Agency & Studio)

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

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 05: AVANT-GARDE KINETIC BRUTALISM (Creative Agency & Studio)
================================================================================
---
version: "superdesign-alpha"
name: "Avant-garde kinetic brutalism"
archetype: "ARCHETYPE_BRUTALIST_SPLIT"
description: "High-contrast graphic brutalism defined by thick 2px black borders, diagonal clip-path section dividers, hard solid 4px offset shadows, and kinetic marquee tickers."
colors:
  background: "#F0F0F0"
  surface: "#FFFFFF"
  surface-dark: "#000000"
  text-primary: "#000000"
  text-secondary: "#404040"
  accent: "#E2FF00"
  link: "#0038FF"
typography:
  display-lg:
    fontFamily: "Syne, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: "0.95"
    letterSpacing: "-1px"
  headline-md:
    fontFamily: "Syne, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "1.0"
    letterSpacing: "-0.5px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "56px"
rounded:
  control: "0px"
  card: "0px"
  pill: "0px"
components:
  navbar:
    background: "#F0F0F0"
    height: "56px"
    border-bottom: "2px solid #000000"
  button-primary-hero:
    background: "#E2FF00"
    text-color: "#000000"
    radius: "0px"
    height: "46px"
    padding: "12px 24px"
    border: "2px solid #000000"
    shadow: "4px 4px 0px #000000"
  button-outline:
    background: "#FFFFFF"
    text-color: "#000000"
    radius: "0px"
    height: "46px"
    padding: "12px 24px"
    border: "2px solid #000000"
    shadow: "4px 4px 0px #000000"
  card-panel:
    background: "#FFFFFF"
    radius: "0px"
    border: "2px solid #000000"
    shadow: "4px 4px 0px #000000"
---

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
```

---

