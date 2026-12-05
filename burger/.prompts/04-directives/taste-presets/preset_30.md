> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 30 — SWISS MINIMAL (Graphic Bureau & Urban Analytics)

## A. PRESET IDENTITY

**Archetype:** `SWISS MINIMAL / ASYMMETRIC INFORMATION`

### Spatial Grammar
Uneven columns, strict alignment within each column, large negative space.

### Visual Rhythm
Quiet but intellectually tense through uneven proportions.

### Composition Grammar
Use metadata as a counterweight to narrative. Empty space is deliberately placed.

### Typography Behavior
Neutral sans + mono metadata; type size and position create the hierarchy.

### Image Behavior
Sparse and documentary; never decorative.

### Component Behavior
Rules, labels, tables, and open text blocks.

### Motion Character
Near-zero.

### Preset-Specific Anti-Slop
Do not turn Swiss asymmetry into arbitrary random placement.

### Distinctiveness Test
Remove color: column proportion, rules, and whitespace should identify it.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 30: SWISS MINIMAL (Graphic Bureau & Urban Analytics)
================================================================================
---
version: "superdesign-alpha"
name: "Swiss minimal"
archetype: "ARCHETYPE_ASYMMETRIC_SWISS"
description: "Ultra-calm Swiss system featuring deliberate uneven column widths (wide column 1, narrow column 2), razor-thin 1px borders, and pure whitespace."
colors:
  background: "#F5F5F2"
  surface: "#E5E5E0"
  surface-dark: "#D0D0C8"
  text-primary: "#181816"
  text-secondary: "#575650"
  accent: "#3F6B52"
  link: "#3F6B52"
typography:
  display-lg:
    fontFamily: "Geist, sans-serif"
    fontSize: "42px"
    fontWeight: 700
    lineHeight: "1.05"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: "1.15"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "0px"
  section-padding: "60px"
rounded:
  control: "2px"
  card: "2px"
  pill: "2px"
components:
  navbar:
    background: "#F5F5F2"
    height: "56px"
    border-bottom: "1px solid #D0D0C8"
  button-primary-hero:
    background: "#181816"
    text-color: "#F5F5F2"
    radius: "2px"
    height: "40px"
    padding: "10px 20px"
    hover-background: "#3F6B52"
  button-outline:
    background: "#F5F5F2"
    text-color: "#181816"
    radius: "2px"
    height: "40px"
    padding: "10px 20px"
    border: "1px solid #181816"
  card-panel:
    background: "#FFFFFF"
    radius: "2px"
    border: "1px solid #D0D0C8"
---

## Overview
The calmest and most authoritative Swiss grid system. Visual structure comes alive from deliberate column asymmetry (wide column 1 for narrative, narrow column 2 for metadata) with razor-thin 1px divider lines.

## Composition
* **Hero First Screen:** Logic grid with variable column widths (planned column asymmetry) and expansive whitespace.
* **Services Grid:** Non-uniform column grid with thin 1px lines.
* **Portfolio Table:** Asymmetrical data matrix using tabular fonts.

## Graphics & Depth
* **Razor-Thin Border:** `1px solid #D0D0C8`.
* **Zero Shadow:** Depth from precise grid asymmetry.

## Guardrails
* Do not use thick shadows or striking colors.
```

---

