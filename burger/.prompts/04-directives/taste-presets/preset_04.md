> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 04 — MODERN TRACKER PRECISION (Issue-Tracker & Developer Workspace)

## A. PRESET IDENTITY

**Archetype:** `DARK WORKSPACE / LUMINANCE STACK`

### Spatial Grammar
Nested dark surfaces create depth instead of conventional shadows. Compact horizontal structures are favored.

### Visual Rhythm
Dense functional zones separated by small luminance changes.

### Composition Grammar
Interface-like composition: surface → panel → elevated state. Avoid large decorative empty stages.

### Typography Behavior
Neutral sans for hierarchy; mono for identifiers, commands, and technical metadata.

### Image Behavior
Product interface and workflow evidence dominate; decorative photography is secondary.

### Component Behavior
Panels, rows, states, and compact controls are more important than marketing cards.

### Motion Character
Hover/state feedback and focused transitions; no cinematic movement.

### Preset-Specific Anti-Slop
Do not add bright gradients, oversized marketing bands, or decorative glass cards.

### Distinctiveness Test
In grayscale, luminance stepping and workspace density must still distinguish the preset.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 04: MODERN TRACKER PRECISION (Issue-Tracker & Developer Workspace)
================================================================================
---
version: "superdesign-alpha"
name: "Modern Issue Trackers dark precision"
archetype: "ARCHETYPE_LUMINANCE_STACK"
description: "Dark-native system built on stepped background luminance surfaces, semi-transparent white hairline borders, and singular indigo accents."
colors:
  background: "#08090A"
  surface: "#0F1011"
  surface-elevated: "#191A1B"
  text-primary: "#F7F8F8"
  text-secondary: "#8A8F98"
  accent: "#5E6AD2"
  link: "#7170FF"
typography:
  display-lg:
    fontFamily: "Geist, Plus Jakarta Sans, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: "1.08"
    letterSpacing: "-1.5px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "1.15"
    letterSpacing: "-0.8px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "-0.1px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "56px"
rounded:
  control: "6px"
  card: "8px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(8, 9, 10, 0.8)"
    backdrop-filter: "blur(16px)"
    height: "52px"
    border-bottom: "1px solid rgba(255, 255, 255, 0.08)"
  button-primary-hero:
    background: "#5E6AD2"
    text-color: "#FFFFFF"
    radius: "6px"
    height: "40px"
    padding: "9px 16px"
    hover-background: "#6F7BE0"
  button-outline:
    background: "rgba(255, 255, 255, 0.04)"
    text-color: "#F7F8F8"
    radius: "6px"
    height: "40px"
    padding: "9px 16px"
    border: "1px solid rgba(255, 255, 255, 0.1)"
  card-panel:
    background: "#0F1011"
    radius: "8px"
    border: "1px solid rgba(255, 255, 255, 0.08)"
---

## Overview
Measured dark interface system. Eliminates conventional drop-shadows (no black drop-shadows on dark backgrounds). Elevation is entirely determined by **Luminance Stepping** (increasing background surface brightness) framed by semi-transparent borders `rgba(255,255,255,0.08)`.

## Composition
* **Hero First Screen:** Pitch black canvas (`#08090A`) with a 56px weight-500 headline, transparent indigo action buttons, and application/architecture screenshots framed by thin glass borders.
* **Feature Grid:** Stepped dark panels (`#0F1011` $
ightarrow$ `#191A1B`), bright gray description text `#D0D6E0`, and static green status indicator dots (`#27A644`).
* **Workflow & Data Rows:** Horizontally lined rows with small monospace numbers and hairline dividers that only illuminate when touched by a cursor hover.

## Graphics & Depth
* **Luminance Stepping:**
  * Base Floor: `#08090A`
  * Panel Surface: `#0F1011` (`rgba(255,255,255,0.03)`)
  * Elevated Hover: `#191A1B` (`rgba(255,255,255,0.06)`)
* **Border:** `1px solid rgba(255, 255, 255, 0.08)`.
* **Accent Glow:** Subtle indigo glow only on focus areas `box-shadow: 0 0 20px rgba(94, 106, 210, 0.15)`.

## Guardrails
* FORBIDDEN to use pure white text `#FFFFFF` (must be `#F7F8F8`).
* FORBIDDEN to use solid black drop shadows to create elevation.
* FORBIDDEN to use striking neon gradients on heading text.
```

---

