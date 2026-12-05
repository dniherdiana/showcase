> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 34 — Immersive Audio Compact (Audio & Streaming Media)

## A. PRESET IDENTITY

**Archetype:** `COMPACT MEDIA APP / BROWSING DENSITY`

### Spatial Grammar
Dense dark surface hierarchy, compact rows, media grids, and clear active states.

### Visual Rhythm
Browse → play/open → continue.

### Composition Grammar
Media thumbnails and lists carry most of the visual load; typography remains compact.

### Typography Behavior
Compact sans; hierarchy comes from size, weight, and luminance rather than giant type.

### Image Behavior
Cover art/media is the main color source.

### Component Behavior
Media cards, rows, controls, active states, compact navigation.

### Motion Character
Hover lightening, play-state transitions, and immediate feedback.

### Preset-Specific Anti-Slop
Do not apply giant marketing heroes or spacious editorial sections to a compact media product.

### Distinctiveness Test
Even in grayscale, dense browsing, media thumbnails, and active-state hierarchy must remain obvious.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 34: Immersive Audio Compact (Audio & Streaming Media)
================================================================================
---
version: "superdesign-alpha"
name: "Immersive Audio Compact"
archetype: "ARCHETYPE_COMPACT_APP"
description: "Dense dark app system built on compact headlines (24px-32px), pill/circle controls, and achromatic canvas where color comes 100% from media cover art."
colors:
  background: "#121212"
  surface: "#181818"
  surface-dark: "#282828"
  text-primary: "#FFFFFF"
  text-secondary: "#B3B3B3"
  accent: "#1ED760"
  link: "#1ED760"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "1.15"
    letterSpacing: "-0.3px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "-0.1px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0.15em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "48px"
rounded:
  control: "9999px"
  card: "8px"
  pill: "9999px"
components:
  navbar:
    background: "#121212"
    height: "56px"
  button-primary-hero:
    background: "#1ED760"
    text-color: "#000000"
    radius: "9999px"
    height: "40px"
    padding: "10px 24px"
    hover-background: "#22E567"
  button-outline:
    background: "#181818"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "40px"
    padding: "10px 24px"
    hover-background: "#282828"
  card-panel:
    background: "#181818"
    radius: "8px"
    hover-background: "#282828"
---

## Overview
A dark compact application system (*compact dark app*). Rejects giant headlines in favor of highly functional, compact typography (28px). The entire canvas is achromatic black (`#121212`), allowing visual color to radiate entirely from media cover art photography, utilizing vibrant neon green (`#1ED760`) accents for active states and play buttons.

## Composition
* **Hero First Screen:** Centered compact headline featuring large-dimension album/project cover art as the primary color source.
* **Dense Media Cards:** A dense grid of borderless `#181818` cards that emit a lightening hover transition (`#282828`).
* **Track-List Timeline:** Timeline rows featuring gray hairline dividers and active status badges.

## Graphics & Depth
* **Hover Lightening Transition:** Card background transitions from `#181818` to `#282828` on hover.
* **Shadows:** Deep solid shadows `rgba(0, 0, 0, 0.4) 0 8px 24px`.

## Guardrails
* Do not use giant headlines exceeding 36px in the Hero section.
* Do not apply physical borders on primary cards (hover lightening is mandatory).
```

---

