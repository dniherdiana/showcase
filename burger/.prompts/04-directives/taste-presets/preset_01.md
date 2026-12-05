> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 01 — PRODUCT-TILE WHITEOUT (Top-tier Tech Industrial Minimalist)

## A. PRESET IDENTITY

**Archetype:** `PRODUCT STAGE / CENTERED FOCUS`

### Spatial Grammar
Symmetrical axis; generous central field; horizontal staging; controlled vertical stacking.

### Visual Rhythm
Slow, sequential product reveal. One dominant object or proposition per visual field.

### Composition Grammar
Center-led composition. Product/media may extend beyond its stage, but text remains anchored to a stable central axis.

### Typography Behavior
Typography is product-label-like: restrained scale, tight hierarchy, minimal decorative treatment.

### Image Behavior
Product or service evidence is the visual hero. Prefer one strong image over collections of small images.

### Component Behavior
Sections are fields, not cards. Use cards only for genuinely independent products or comparisons.

### Motion Character
Subtle reveal, scale, or opacity transitions; no decorative continuous motion.

### Preset-Specific Anti-Slop
Do not convert the stage into a generic split hero, bento dashboard, or SaaS card grid.

### Distinctiveness Test
In grayscale, the centered product-stage grammar must remain immediately recognizable.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 01: PRODUCT-TILE WHITEOUT (Top-tier Tech Industrial Minimalist)
================================================================================
---
version: "superdesign-alpha"
name: "Product-tile whiteout"
archetype: "ARCHETYPE_SYMMETRICAL_STAGE"
description: "Light-mode-default industrial retail system built on flat off-white panels, edge-to-edge product renders bleeding from below headlines, and a single rationed blue lifted only for links and pill CTAs."
colors:
  background: "#F5F5F7"
  surface: "#FFFFFF"
  surface-dark: "#000000"
  text-primary: "#1D1D1F"
  text-secondary: "#6E6E73"
  accent: "#0071E3"
  link: "#0066CC"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, -apple-system, sans-serif"
    fontSize: "56px"
    fontWeight: 600
    lineHeight: "1.07"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, -apple-system, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.47"
    letterSpacing: "-0.37px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "0.2px"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "56px"
rounded:
  control: "980px"
  card: "0px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(245, 245, 247, 0.8)"
    backdrop-filter: "saturate(1.8) blur(20px)"
    height: "44px"
  button-primary-hero:
    background: "#0071E3"
    text-color: "#FFFFFF"
    radius: "980px"
    height: "44px"
    padding: "11px 21px"
  button-outline:
    background: "transparent"
    text-color: "#0071E3"
    radius: "980px"
    height: "44px"
    padding: "11px 21px"
    border: "1px solid #0071E3"
  card-panel:
    background: "#F5F5F7"
    radius: "0px"
    padding: "56px 0px 64px"
  card-panel-dark:
    background: "#000000"
    radius: "0px"
    padding: "56px 0px 64px"
  footer:
    background: "#F5F5F7"
---

## Overview
Retail industrial system with a dominant off-white canvas (`#F5F5F7`) and white panels (`#FFFFFF`) stacked without borders and without shadows. The structure is built purely from alternating color block contrast (off-white ↔ solid black) and firm medium-weight typography. The blue color (`#0071E3`) is highly rationalized and must only appear on pill buttons and link text.

## Composition
* **Hero First Screen:** Symmetrical centered structure. 1-line headline at the top, followed by a 1-line subhead, a pair of 2 pill buttons (solid + outline), then a large product/artwork photo bleeding downwards out of the text container. Rejects asymmetrical hero patterns.
* **Mid-Page Rhythm:** Full-width promo band rhythm (100/100/100) alternating between light and dark colors, then breaking into a 2x2 Bento Block (49/49 split), followed by a Media Horizontal Scrolling Rail for dynamic visual showcasing.
* **Footer:** Closed with a dense 5-column footer separated by thin 1px lines.

## Graphics & Depth
* **Shadows:** Zero shadow on content cards. Elevation L1 diffuse studio light `rgba(0,0,0,0.15) 0 20px 40px` only for floating mockup elements.
* **Navbar Glass:** `backdrop-filter: saturate(180%) blur(20px)` with a bottom border of `rgba(0,0,0,0.08) 1px solid`.

## Guardrails
* FORBIDDEN to add border or border-radius to section panels (must be 0px).
* FORBIDDEN to use blue accent colors on headings, icons, or section backgrounds.
* FORBIDDEN to use left-text/right-photo split hero layouts.
```

---

