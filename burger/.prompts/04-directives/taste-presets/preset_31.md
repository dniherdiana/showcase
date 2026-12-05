> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 31 — IMMERSIVE MODERN (Cinematic & Virtual Media)

## A. PRESET IDENTITY

**Archetype:** `IMMERSIVE CINEMATIC / LAYERED DEPTH`

### Spatial Grammar
Foreground, midground, background are explicitly separated; depth replaces flat section stacking.

### Visual Rhythm
Scene-based, with visual transitions between layers.

### Composition Grammar
Text can sit between visual planes, but the primary CTA must remain anchored and readable.

### Typography Behavior
Expressive display with enough weight to survive imagery.

### Image Behavior
Cinematic full-bleed media is central.

### Component Behavior
Layered media frames rather than conventional cards.

### Motion Character
Slow depth, parallax, reveal, or camera-like transitions when performance permits.

### Preset-Specific Anti-Slop
Do not use flat 2D blocks as the dominant composition.

### Distinctiveness Test
If all imagery is replaced by gray rectangles, the layer hierarchy should still be visible.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 31: IMMERSIVE MODERN (Cinematic & Virtual Media)
================================================================================
---
version: "superdesign-alpha"
name: "Immersive modern"
archetype: "ARCHETYPE_CINEMATIC_DEPTH"
description: "Dark cinematic media system built on 3-tier layering depth (foreground, midground, background) and dramatic atmospheric scale."
colors:
  background: "#0D0E0C"
  surface: "#181A17"
  surface-dark: "#222520"
  text-primary: "#FAF9F6"
  text-secondary: "#8C8B82"
  accent: "#667A68"
  link: "#667A68"
typography:
  display-lg:
    fontFamily: "Syne, sans-serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  headline-md:
    fontFamily: "Syne, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.1px"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.15em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "64px"
rounded:
  control: "4px"
  card: "4px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(13, 14, 12, 0.85)"
    backdrop-filter: "blur(16px)"
    height: "56px"
    border-bottom: "1px solid rgba(255, 255, 255, 0.08)"
  button-primary-hero:
    background: "#FAF9F6"
    text-color: "#0D0E0C"
    radius: "4px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#667A68"
  button-outline:
    background: "transparent"
    text-color: "#FAF9F6"
    radius: "4px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid rgba(255, 255, 255, 0.2)"
  card-panel:
    background: "#181A17"
    radius: "4px"
    border: "1px solid rgba(255, 255, 255, 0.08)"
---

## Overview
A layered dark cinematic system (*layered cinematic depth*). It rejects flat 2D layouts and creates tiered visual depth among foreground text elements, midground photography, and atmospheric background textures.

## Composition
* **Hero First Screen:** Layered full-bleed photography with headline text emerging between visual layers.
* **Services Bands:** Wide dark bands with cinematic visual pauses.
* **Portfolio Showcase:** Scrollable showcase with tiered visual depth effects.

## Graphics & Depth
* **Cinematic Floating Shadow:** `0 20px 60px rgba(0, 0, 0, 0.5)`.

## Guardrails
* Strictly prohibit the creation of flat 2D layouts lacking layer depth.
```

---

