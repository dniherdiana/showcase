> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 06 — ORGANIC CRAFT & WARM LIVING (F&B, Artisanal & Wellness)

## A. PRESET IDENTITY

**Archetype:** `ORGANIC CRAFT / NATURAL RHYTHM`

### Spatial Grammar
Soft offsets, overlapping media, curved boundaries, and irregular but intentional spacing.

### Visual Rhythm
Flowing and tactile; avoid mechanically repeating equal blocks.

### Composition Grammar
Let imagery and curved forms interrupt the grid. Alignment can breathe rather than remain rigid.

### Typography Behavior
Friendly geometric display with comfortable line-height; typography should feel human rather than institutional.

### Image Behavior
Material, people, food, interiors, and process photography are primary evidence.

### Component Behavior
Soft containers may group related content, but not every section becomes a card.

### Motion Character
Slow, organic movement; gentle reveal or drift only.

### Preset-Specific Anti-Slop
Do not impose rigid symmetrical grids, hard borders, or cold corporate spacing.

### Distinctiveness Test
In grayscale, curved media, overlap, and irregular rhythm must remain obvious.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 06: ORGANIC CRAFT & WARM LIVING (F&B, Artisanal & Wellness)
================================================================================
---
version: "superdesign-alpha"
name: "Organic craft & warm living"
archetype: "ARCHETYPE_ORGANIC_STAGGERED"
description: "Warm nature-grounded system built on soft oatmeal bases, terracotta accents, large pill curves, and negative-margin staggered photo overlaps."
colors:
  background: "#FAF8F5"
  surface: "#FFFFFF"
  surface-panel: "#E8EFE9"
  surface-dark: "#1C2A23"
  text-primary: "#1C2A23"
  text-secondary: "#525E54"
  accent: "#D96B43"
  link: "#D96B43"
typography:
  display-lg:
    fontFamily: "Outfit, sans-serif"
    fontSize: "52px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: "1.15"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.65"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "60px"
rounded:
  control: "9999px"
  card: "24px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(250, 248, 245, 0.85)"
    backdrop-filter: "blur(12px)"
    height: "60px"
    border-bottom: "1px solid rgba(28, 42, 35, 0.08)"
  button-primary-hero:
    background: "#1C2A23"
    text-color: "#FAF8F5"
    radius: "9999px"
    height: "46px"
    padding: "12px 28px"
    hover-background: "#D96B43"
  button-outline:
    background: "transparent"
    text-color: "#1C2A23"
    radius: "9999px"
    height: "46px"
    padding: "12px 28px"
    border: "1px solid #1C2A23"
  card-panel:
    background: "#FFFFFF"
    radius: "24px"
    shadow: "0 8px 24px rgba(28, 42, 35, 0.06)"
  card-panel-sage:
    background: "#E8EFE9"
    radius: "24px"
---

## Overview
Organic system inspired by nature, earth, and tactile materials. Uses a warm cream canvas (`#FAF8F5`), sage green panels (`#E8EFE9`), and terracotta accents (`#D96B43`). The visual rhythm flows freely through wide rounded corners (24px radius) and staggered photo arrangements overlapping softly.

## Composition
* **Hero First Screen:** Warm headline on the top left, alongside soft-contoured landscape/interior photos on the right protruding outside the container bounds (*negative-margin overlap*) to the section below.
* **Services Staggered Grid:** Alternating up-and-down service cards (offset masonry), each white-backed with very soft natural shadows.
* **Proof & Testimonial:** 1 large warm italicized quote inside a 24px radius sage green container.

## Graphics & Depth
* **Soft Natural Shadows:**
  * L1: `0 8px 24px rgba(28, 42, 35, 0.06)`
  * L2: `0 16px 40px rgba(28, 42, 35, 0.1)`
* **Philosophy:** Diffused warm shadows like natural sunlight reflections on paper.

## Guardrails
* FORBIDDEN to use 0px sharp corners or thick black borders.
* FORBIDDEN to use cool bluish-gray colors.
* FORBIDDEN to create rigid symmetrical card arrangements.
```

---

