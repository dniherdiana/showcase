> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 28 — SOFT EDITORIAL (Design Journals & Boutique Interiors)

## A. PRESET IDENTITY

**Archetype:** `IMAGE-LED EDITORIAL / PUBLICATION`

### Spatial Grammar
Variable-width image blocks, editorial columns, asymmetric image/text relationships.

### Visual Rhythm
Image → caption → narrative → image; like a visual journal.

### Composition Grammar
Photography establishes the opening beat of each story unit.

### Typography Behavior
Serif editorial display plus small mono metadata.

### Image Behavior
Images are primary content, not decoration.

### Component Behavior
Captions, bylines, metadata, image frames, article blocks.

### Motion Character
Subtle editorial reveals; avoid app-like microinteractions.

### Preset-Specific Anti-Slop
Do not normalize every image to identical cards or dimensions.

### Distinctiveness Test
Grayscale must preserve the publication-like image sequencing.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 28: SOFT EDITORIAL (Design Journals & Boutique Interiors)
================================================================================
---
version: "superdesign-alpha"
name: "Soft editorial"
archetype: "ARCHETYPE_IMAGE_LED_JOURNAL"
description: "Image-led publication layout where variable-width photography leads every section before narrative text, framed by 1px micro-borders."
colors:
  background: "#F6F3ED"
  surface: "#DDD7CC"
  surface-dark: "#C8C0B0"
  text-primary: "#1E1D1A"
  text-secondary: "#666157"
  accent: "#A65D45"
  link: "#A65D45"
typography:
  display-lg:
    fontFamily: "Playfair Display, serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: "1.15"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "Playfair Display, serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.65"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "60px"
rounded:
  control: "4px"
  card: "4px"
  pill: "9999px"
components:
  navbar:
    background: "#F6F3ED"
    height: "60px"
    border-bottom: "1px solid rgba(166, 93, 69, 0.15)"
  button-primary-hero:
    background: "#1E1D1A"
    text-color: "#F6F3ED"
    radius: "4px"
    height: "42px"
    padding: "10px 22px"
    hover-background: "#A65D45"
  button-outline:
    background: "transparent"
    text-color: "#1E1D1A"
    radius: "4px"
    height: "42px"
    padding: "10px 22px"
    border: "1px solid rgba(166, 93, 69, 0.3)"
  card-panel:
    background: "#F6F3ED"
    radius: "4px"
    border: "1px solid rgba(166, 93, 69, 0.15)"
---

## Overview
Visual magazine system where each item is introduced by a variable-sized leading photo before the description text below it (*image-led publication*).

## Composition
* **Hero First Screen:** Asymmetrical 45/55 split with a 1px micro-border surrounding the photo.
* **Image-Led Services:** Each service item is led by a photo first (variable width) followed by the description text.
* **Variable Width Blocks:** Portfolio photo arrangement of mixed dimensions (some full width, some half width).

## Graphics & Depth
* **Micro-Border:** `1px solid rgba(166, 93, 69, 0.15)`.
* **Shadow:** Very thin `0 1px 2px rgba(0, 0, 0, 0.04)`.

## Guardrails
* Do not lock photos into uniformly sized boxes.
```

---

