> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 29 — ORGANIC MODERN (Eco Living & Botanical Architecture)

## A. PRESET IDENTITY

**Archetype:** `ORGANIC MODERN / FLOWING ENVIRONMENT`

### Spatial Grammar
Curved masks, flowing edges, overlaps, and content that can bleed into neighboring regions.

### Visual Rhythm
Natural and continuous.

### Composition Grammar
Images and text should feel connected to the environment rather than boxed into modules.

### Typography Behavior
Modern geometric sans balances organic imagery.

### Image Behavior
Botanical, architecture, landscape, material, and natural-light photography.

### Component Behavior
Curved media, open text blocks, soft containers where necessary.

### Motion Character
Slow, fluid, natural movement.

### Preset-Specific Anti-Slop
Do not combine organic forms with rigid corporate cards or excessive rectangular framing.

### Distinctiveness Test
Without color, flowing masks and edge bleeding must remain identifiable.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 29: ORGANIC MODERN (Eco Living & Botanical Architecture)
================================================================================
---
version: "superdesign-alpha"
name: "Organic modern"
archetype: "ARCHETYPE_BLOB_MASK"
description: "Fluid living system defined by organic curved blob photo masks bleeding to viewport edges, fluid whitespace, and warm earth tones."
colors:
  background: "#F3EFE7"
  surface: "#DDE5DB"
  surface-dark: "#C2D0BF"
  text-primary: "#1C211B"
  text-secondary: "#5A6359"
  accent: "#A7654B"
  link: "#A7654B"
typography:
  display-lg:
    fontFamily: "Cabinet Grotesk, sans-serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  headline-md:
    fontFamily: "Cabinet Grotesk, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.1px"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.65"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "56px"
rounded:
  control: "9999px"
  card: "16px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(243, 239, 231, 0.85)"
    backdrop-filter: "blur(12px)"
    height: "60px"
  button-primary-hero:
    background: "#1C211B"
    text-color: "#F3EFE7"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#A7654B"
  button-outline:
    background: "transparent"
    text-color: "#1C211B"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid #1C211B"
  card-panel:
    background: "#DDE5DB"
    radius: "16px"
---

## Overview
Modern organic cardless system. Rejects rigid boxes and replaces them with organic curved masked photos (*blob mask*) that bleed to the edges of the screen.

## Composition
* **Hero First Screen:** Large photo with an organic curved mask bleeding into the right side of the viewport.
* **Fluid Flow Services:** Free-flowing text interspersed with organically contoured photos without card boxes.
* **Fluid Portfolio:** Photo gallery with a dynamic variety of curved mask shapes.

## Graphics & Depth
* **Blob Mask:** `clip-path` organik berkontur alami.
* **Shadow:** `0 4px 20px rgba(0, 0, 0, 0.06)`.

## Guardrails
* Do not use rigid rectangular card boxes.
```

---

