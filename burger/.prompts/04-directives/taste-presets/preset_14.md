> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 14 — EDITORIAL DARK LUXURY (VIP Lounge & Night Architecture)

## A. PRESET IDENTITY

**Archetype:** `DARK EDITORIAL / NIGHT LUXURY`

### Spatial Grammar
Large dark fields, narrow text columns, image/text tension, fine framing.

### Visual Rhythm
Slow, quiet, cinematic.

### Composition Grammar
Image and text may occupy unequal territory; use darkness as negative space.

### Typography Behavior
Serif display provides sophistication; sans utility text stays quiet.

### Image Behavior
Atmospheric architecture, interiors, fashion, and night photography.

### Component Behavior
Frames, captions, rules, and large media; avoid generic card systems.

### Motion Character
Slow fade/reveal with restrained timing.

### Preset-Specific Anti-Slop
Do not use neon, colorful gradients, or dense dashboard UI.

### Distinctiveness Test
The combination of darkness, serif typography, and fine framing must survive grayscale.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 14: EDITORIAL DARK LUXURY (VIP Lounge & Night Architecture)
================================================================================
---
version: "superdesign-alpha"
name: "Editorial dark luxury"
archetype: "ARCHETYPE_DARK_EDITORIAL"
description: "Restrained dark luxury system built on a 50/50 vertical split hero, Cormorant Garamond display typography, and 1px gold hairline framing."
colors:
  background: "#0B0B0C"
  surface: "#141416"
  surface-dark: "#000000"
  text-primary: "#F4F4F5"
  text-secondary: "#71717A"
  accent: "#D4AF37"
  link: "#D4AF37"
typography:
  display-lg:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "48px"
    fontWeight: 500
    lineHeight: "1.15"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0px"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.2em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "64px"
rounded:
  control: "9999px"
  card: "0px"
  pill: "9999px"
components:
  navbar:
    background: "#0B0B0C"
    height: "64px"
    border-bottom: "1px solid rgba(212, 175, 55, 0.2)"
  button-primary-hero:
    background: "#D4AF37"
    text-color: "#0B0B0C"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#E5C158"
  button-outline:
    background: "transparent"
    text-color: "#D4AF37"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid rgba(212, 175, 55, 0.4)"
  card-panel:
    background: "#141416"
    radius: "0px"
    border: "1px solid rgba(212, 175, 55, 0.15)"
---

## Overview
Graceful and silent restrained dark luxury system. Utilizes a charcoal black canvas (`#0B0B0C`), deep dark panels (`#141416`), and pure gold accent linework (`#D4AF37`).

## Composition
* **Hero First Screen:** Full-bleed 50/50 vertical split. The left side showcases high-resolution dramatic atmospheric photography; the right side features text framed by a 1px gold border and a gold pill button.
* **Services Bands:** Elongated, atmospheric horizontal bands featuring dim, low-light photography and subtle gold typography.
* **Portfolio Showcase:** Sequential full-bleed imagery driven by a slow scroll cadence, anchored by minimalist technical captions in the lower corners.

## Graphics & Depth
* **Shadows:** Dramatic deep shadows `0 20px 60px rgba(0, 0, 0, 0.6)`.
* **Border:** Thin gold hairline `1px solid rgba(212, 175, 55, 0.2)`.

## Guardrails
* Strictly prohibit bright, glaring colors or neon gradients.
* Strictly prohibit heavy sans-serif typefaces for display headlines.
* Strictly prohibit border-radius on card panels (mandatory 0px).
```

---

