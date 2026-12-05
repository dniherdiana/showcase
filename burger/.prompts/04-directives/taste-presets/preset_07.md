> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 07 — Analog Productivity Canvas (Productivity, Studio & Docs)

## A. PRESET IDENTITY

**Archetype:** `ANALOG WORKSPACE / INFORMATION QUIET`

### Spatial Grammar
Document-like columns and modest surfaces; hierarchy comes from tonal paper changes.

### Visual Rhythm
Consistent and calm, similar to reading a well-organized workspace.

### Composition Grammar
Content blocks resemble notes, documents, or workspace objects rather than marketing cards.

### Typography Behavior
Highly readable sans hierarchy; utility labels remain subordinate.

### Image Behavior
Diagrams, screenshots, notes, and real working material are more appropriate than cinematic photography.

### Component Behavior
Small utility panels, notes, lists, and document blocks; cards should feel functional.

### Motion Character
Minimal. State changes should be nearly instantaneous.

### Preset-Specific Anti-Slop
Do not make every element a floating rounded card or fake productivity dashboard.

### Distinctiveness Test
The preset should feel like an organized workspace even when color and imagery are removed.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 07: Analog Productivity Canvas (Productivity, Studio & Docs)
================================================================================
---
version: "superdesign-alpha"
name: "Analog Productivity Canvas"
archetype: "ARCHETYPE_ANALOG_WHISPER"
description: "Warm-white analog workspace defined by alternating cream surfaces (#F6F5F4), whisper-light 1px borders, and ultra-subtle sub-0.04 opacity shadows."
colors:
  background: "#FFFFFF"
  surface: "#F6F5F4"
  surface-dark: "#31302E"
  text-primary: "#31302E"
  text-secondary: "#615D59"
  accent: "#0075DE"
  link: "#0075DE"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "-1.2px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.5px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "-0.1px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "52px"
rounded:
  control: "6px"
  card: "12px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "52px"
    border-bottom: "1px solid rgba(0, 0, 0, 0.08)"
  button-primary-hero:
    background: "#0075DE"
    text-color: "#FFFFFF"
    radius: "6px"
    height: "38px"
    padding: "8px 16px"
    hover-background: "#0066C4"
  button-outline:
    background: "#FFFFFF"
    text-color: "#31302E"
    radius: "6px"
    height: "38px"
    padding: "8px 16px"
    border: "1px solid rgba(0, 0, 0, 0.12)"
  card-panel:
    background: "#F6F5F4"
    radius: "12px"
    border: "1px solid rgba(0, 0, 0, 0.08)"
---

## Overview
Warm analog system with a working paper nuance (*analog workspace*). Uses an alternating rhythm between pure white (`#FFFFFF`) and warm white (`#F6F5F4`). Text uses charcoal-weight warm gray (`#31302E`), and all boundary lines are designed to be extremely subtle (*whisper border* `rgba(0,0,0,0.08)`).

## Composition
* **Hero First Screen:** Clean white canvas with a bold 52px headline, 6px radius blue action buttons, and an architectural illustration/mockup framed by a whisper border.
* **Alternating Sections:** Each section transition alternates backgrounds between `#FFFFFF` and `#F6F5F4` to create natural boundaries without thick lines.
* **Grid Cards:** 2 or 3-column card grid floored on `#F6F5F4` with 12px radius and very thin shadows (almost invisible, but felt).

## Graphics & Depth
* **Whisper Shadow:**
  * L1: `0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)`
  * L2: `0 4px 12px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03)`
* **Philosophy:** Shadows are "felt, not seen".

## Guardrails
* FORBIDDEN to use cool bluish-gray colors (must have a warm brown/cream undertone).
* FORBIDDEN to use borders thicker than 1px or border opacity > 0.1.
* FORBIDDEN to use solid shadows or colorful gradients.
```

---

