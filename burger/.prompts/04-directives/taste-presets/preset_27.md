> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 27 — QUIET LUXURY MINIMAL (Private Bespoke & High Art)

## A. PRESET IDENTITY

**Archetype:** `QUIET LUXURY / WHITESPACE AS MATERIAL`

### Spatial Grammar
Extremely open composition, narrow text measures, isolated objects, long pauses.

### Visual Rhythm
Slow and sparse.

### Composition Grammar
A small number of elements receive disproportionate attention through space, not size.

### Typography Behavior
Serif voice with generous line-height and restrained scale.

### Image Behavior
Few, highly curated images; quality and context matter more than quantity.

### Component Behavior
Prefer naked content, rules, captions, and simple controls over cards.

### Motion Character
Slow fade/reveal only.

### Preset-Specific Anti-Slop
Do not fill empty space with cards, decorative shapes, or oversized marketing copy.

### Distinctiveness Test
If the page still looks crowded after removing color, the preset has failed.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 27: QUIET LUXURY MINIMAL (Private Bespoke & High Art)
================================================================================
---
version: "superdesign-alpha"
name: "Quiet luxury minimal"
archetype: "ARCHETYPE_WHITESPACE_FIRST"
description: "Extreme minimalist luxury system defined by massive deliberate whitespace, zero cards, zero borders, and slow single-image viewports."
colors:
  background: "#F7F5F0"
  surface: "#E8E4DC"
  surface-dark: "#D8D2C4"
  text-primary: "#1C1C1A"
  text-secondary: "#63615A"
  accent: "#3F5F4A"
  link: "#3F5F4A"
typography:
  display-lg:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "44px"
    fontWeight: 500
    lineHeight: "1.25"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "28px"
    fontWeight: 500
    lineHeight: "1.3"
    letterSpacing: "0px"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.75"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.2em"
spacing:
  base: "8px"
  gap: "24px"
  section-padding: "80px"
rounded:
  control: "0px"
  card: "0px"
  pill: "0px"
components:
  navbar:
    background: "#F7F5F0"
    height: "64px"
  button-primary-hero:
    background: "#1C1C1A"
    text-color: "#F7F5F0"
    radius: "0px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#3F5F4A"
  button-outline:
    background: "transparent"
    text-color: "#1C1C1A"
    radius: "0px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid #1C1C1A"
  card-panel:
    background: "transparent"
    radius: "0px"
---

## Overview
The most quiet and exclusive preset. Eliminates all card boxes, borders, and shadows. Expansive *whitespace* is the primary feature making a statement of luxury.

## Composition
* **Hero First Screen:** Elegant serif headline on the left with a vastly expansive empty space on the right before a small artistic photo appears.
* **Services Columns:** Narrow text columns without borders or cards, separated by extremely generous vertical spacing.
* **Single Image Portfolio:** 1 photo per slow-scroll viewport with a 1-line caption.

## Graphics & Depth
* **Zero Shadow & Zero Border:** Pure depth from the rhythm of empty spatial breaks.

## Guardrails
* Do not create any cards or borders.
* Do not display multiple small photos simultaneously in 1 viewport.
```

---

