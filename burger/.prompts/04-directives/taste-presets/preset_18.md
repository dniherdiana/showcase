> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 18 — MATERIAL 3 EXPRESSIVE (Apps & Modern Community)

## A. PRESET IDENTITY

**Archetype:** `MATERIAL TACTILE / ELEVATION HIERARCHY`

### Spatial Grammar
Layered rounded surfaces with explicit physical elevation.

### Visual Rhythm
Stack → elevate → interact → settle.

### Composition Grammar
Surface hierarchy is central. Interactive layers should physically separate from background.

### Typography Behavior
Friendly modern sans; comfortable and app-like.

### Image Behavior
App states, community content, and friendly illustrations.

### Component Behavior
Elevated cards, sheets, chips, floating controls, and material surfaces.

### Motion Character
Physical transitions: lift, settle, expand, and state change.

### Preset-Specific Anti-Slop
Do not combine this with flat Swiss boundaries or sharp industrial geometry.

### Distinctiveness Test
In grayscale, elevation and rounded surface hierarchy must remain visible.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 18: MATERIAL 3 EXPRESSIVE (Apps & Modern Community)
================================================================================
---
version: "superdesign-alpha-m3-expressive"
name: "Material you dynamic system"
archetype: "ARCHETYPE_MATERIAL_ELEVATION"
description: "Upgraded Material Design 3 (Google I/O 2026). Features M3 Expressive layout, Tonal Elevation (no static shadows), 8dp spacing system, and dynamic shape morphing constraints."
colors:
  background: "#FBFDFA"
  surface: "#FBFDFA"
  surface-container-low: "#F3F5F1"
  surface-container: "#EDEFEA"
  surface-container-high: "#E7EAE5"
  text-primary: "#1A1C1A"
  text-secondary: "#424843"
  accent: "#126B4A"
  link: "#126B4A"
typography:
  display-lg:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "57px"
    fontWeight: 400
    lineHeight: "64px"
    letterSpacing: "-0.25px"
  headline-md:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: "36px"
    letterSpacing: "0px"
  body-lg:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0.5px"
  label-md:
    fontFamily: "Roboto, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.5px"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "48px"
rounded:
  control: "9999px"
  card: "28px" # extra-large for dialogs/cards
  card-increased: "32px" # extra-large-increased (Expressive update)
  pill: "9999px"
components:
  navbar:
    background: "#F3F5F1" # surface-container-low
    backdrop-filter: "none"
    height: "64px"
  button-primary:
    background: "#126B4A" # Primary
    text-color: "#FFFFFF" # On Primary
    radius: "9999px"
    height: "40px"
    padding: "0 24px"
    shadow: "none"
  button-elevated:
    background: "#F3F5F1"
    text-color: "#126B4A"
    radius: "9999px"
    shadow: "0 1px 3px rgba(0,0,0,0.12)" # L1 Elevation only on hover
  card-panel:
    background: "#EDEFEA" # surface-container
    radius: "28px"
    shadow: "none" # M3 uses tonal elevation, not shadows for resting state
---

## Overview
Fully upgraded to **Material Design 3 (M3 Expressive - Google I/O 2026)**. Drops heavy static drop shadows in favor of **Tonal Elevation**, introduces the strict 8dp spacing system, and utilizes the Expressive typography scale (Roboto, tracking-adjusted).

## Composition
* **Expressive Layout:** Spacing must be strictly derived from an 8dp scale (8px, 16px, 24px, 32px, 48px). Avoid random arbitrary gaps.
* **Giant Squircles:** Cards default to `28px` (extra-large), with the new Expressive update allowing `32px` or `48px` for massive hero containers.
* **Button Shapes:** Interactive controls must be `full` (9999px / rounded-full).

## Graphics & Depth (Tonal Elevation)
* **RESTING STATES HAVE NO SHADOWS.**
* Depth is communicated via **Tonal Surface Color**, getting lighter/darker based on the container tier:
  * Base: `bg-surface` (`#FBFDFA`)
  * Level 1: `bg-surface-container-low` (`#F3F5F1`)
  * Level 2: `bg-surface-container` (`#EDEFEA`)
  * Level 3: `bg-surface-container-high` (`#E7EAE5`)
* **Shadows (Level 1/2) appear ONLY on hover/focus states.**

## Guardrails
* Strictly prohibit arbitrary rounded corners (must be 4px, 8px, 12px, 16px, 28px, 32px, or 9999px).
* Strictly prohibit resting drop-shadows on cards. Use tonal background shifts instead.
* Use Roboto. Do not use Outfit or decorative sans-serifs for this preset.
```

---

