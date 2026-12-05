> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 02 — HAUTE-COUTURE EDITORIAL (Luxury & Architecture)

## A. PRESET IDENTITY

**Archetype:** `EDITORIAL / ASYMMETRIC NARRATIVE`

### Spatial Grammar
Unequal columns; deliberate offsets; strong left/right tension; negative space is structural.

### Visual Rhythm
Alternates dense image moments with quiet text intervals.

### Composition Grammar
Image and text do not need equal weight. Use editorial imbalance to establish narrative priority.

### Typography Behavior
Serif display acts as editorial voice; sans/mono metadata acts as catalog annotation.

### Image Behavior
Photography leads the story. Vary crop, scale, and aspect ratio intentionally.

### Component Behavior
Prefer frames, captions, rules, and editorial blocks over conventional UI cards.

### Motion Character
Slow image reveal or subtle position shift; motion should feel like page movement.

### Preset-Specific Anti-Slop
Do not normalize the layout into equal columns, rounded cards, or startup-style feature grids.

### Distinctiveness Test
Remove the colors: the asymmetry, editorial frames, and image-led sequencing must still identify the preset.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 02: HAUTE-COUTURE EDITORIAL (Luxury & Architecture)
================================================================================
---
version: "superdesign-alpha"
name: "Haute-couture editorial"
archetype: "ARCHETYPE_EDITORIAL_ASYMMETRY"
description: "High-contrast architectural and fashion editorial system defined by full-bleed portrait photography, Cormorant display serif typography, 1px brass hairlines, and asymmetric sticky storytelling."
colors:
  background: "#FDFBF7"
  surface: "#F3EFE6"
  surface-dark: "#1A1817"
  text-primary: "#1A1817"
  text-secondary: "#66635B"
  accent: "#C5A059"
  link: "#C5A059"
typography:
  display-lg:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "52px"
    fontWeight: 500
    lineHeight: "1.05"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: "1.15"
    letterSpacing: "0px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.65"
    letterSpacing: "-0.1px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.25em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "64px"
rounded:
  control: "0px"
  card: "0px"
  pill: "0px"
components:
  navbar:
    background: "#FDFBF7"
    backdrop-filter: "none"
    height: "64px"
    border-bottom: "1px solid rgba(26, 24, 23, 0.12)"
  button-primary-hero:
    background: "#1A1817"
    text-color: "#FDFBF7"
    radius: "0px"
    height: "46px"
    padding: "12px 28px"
    hover-background: "#C5A059"
  button-outline:
    background: "transparent"
    text-color: "#1A1817"
    radius: "0px"
    height: "46px"
    padding: "12px 28px"
    border: "1px solid #1A1817"
  card-panel:
    background: "#F3EFE6"
    radius: "0px"
    border: "1px solid rgba(26, 24, 23, 0.15)"
  card-panel-dark:
    background: "#1A1817"
    radius: "0px"
    text-color: "#FDFBF7"
---

## Overview
Luxury editorial and architectural magazine system. Grounded on warm paper (`#FDFBF7`), smooth taupe panels (`#F3EFE6`), and deep charcoal contrast (`#1A1817`). The structure comes alive from column asymmetry, elegant serif typography, and 1px gold hairline dividers (`#C5A059`).

## Composition
* **Hero First Screen:** Asymmetric Editorial Split. The left column (7 cols) contains a large serif headline and straightforward narrative, the right column (5 cols) contains a 4:5 ratio vertical photo frame framed by a 1px border with an authentic archive stamp below it.
* **Services / Specialization:** 2-Column Sticky Architecture. Left section title that is sticky when scrolled, right specification list with variable-width architectural images interspersed with italicized pull-quotes.
* **Portfolio Showcase:** Full-Width Single-Card Focus or Asymmetrical Masonry of varying dimensions (16:10 landscape and 4:5 portrait) complete with budget and project duration metric data.

## Graphics & Depth
* **Shadows:** Zero conventional drop-shadows. Visual depth is built from stacked 1px-lined photo frames and canvas transitions to dark blocks `#1A1817`.
* **Hairline Dividers:** Uses `border-b border-black/10` and `divide-y divide-black/10` to organize data.

## Guardrails
* FORBIDDEN to use rounded corners (radius must be sharply 0px on all elements).
* FORBIDDEN to use rounded geometric sans-serifs as display headings.
* FORBIDDEN to wrap content in rounded cards with soft gray shadows.
```

---

