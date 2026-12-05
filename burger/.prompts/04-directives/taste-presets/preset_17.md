> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 17 — PURE SWISS FLAT DESIGN (Data Portals & Infrastructure)

## A. PRESET IDENTITY

**Archetype:** `PURE SWISS FLAT / MODULAR BLOCKS`

### Spatial Grammar
Zero-gap modular blocks, hard boundaries, strong axes, flat planes.

### Visual Rhythm
Systematic and graphic; blocks form a visual syntax.

### Composition Grammar
Use contiguous modules and direct adjacency. White space is a deliberate block, not default padding.

### Typography Behavior
Bold neutral sans with strong labels and data hierarchy.

### Image Behavior
Use sparingly; diagrams and information blocks are usually stronger.

### Component Behavior
Flat modules, tables, dividers, and solid-color blocks.

### Motion Character
Minimal; state changes can be hard and immediate.

### Preset-Specific Anti-Slop
Do not add shadows, blur, soft gradients, or rounded containers.

### Distinctiveness Test
Without color, the block boundaries and zero-gap structure must remain unmistakable.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 17: PURE SWISS FLAT DESIGN (Data Portals & Infrastructure)
================================================================================
---
version: "superdesign-alpha"
name: "Pure swiss flat design"
archetype: "ARCHETYPE_SOLID_BLOCKS"
description: "Zero-shadow zero-blur flat system built on solid color modular blocks touching edge-to-edge with thick 2px borders."
colors:
  background: "#F4F4F6"
  surface: "#FFFFFF"
  surface-dark: "#1E293B"
  text-primary: "#0F172A"
  text-secondary: "#64748B"
  accent: "#2563EB"
  link: "#2563EB"
typography:
  display-lg:
    fontFamily: "Geist, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "1.0"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.55"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0.08em"
spacing:
  base: "8px"
  gap: "0px"
  section-padding: "52px"
rounded:
  control: "0px"
  card: "0px"
  pill: "0px"
components:
  navbar:
    background: "#FFFFFF"
    height: "52px"
    border-bottom: "2px solid #E2E8F0"
  button-primary-hero:
    background: "#2563EB"
    text-color: "#FFFFFF"
    radius: "0px"
    height: "42px"
    padding: "10px 20px"
    hover-background: "#1D4ED8"
  button-outline:
    background: "#FFFFFF"
    text-color: "#0F172A"
    radius: "0px"
    height: "42px"
    padding: "10px 20px"
    border: "2px solid #E2E8F0"
  card-panel:
    background: "#FFFFFF"
    radius: "0px"
    border: "2px solid #E2E8F0"
---

## Overview
Pure Swiss flat design system devoid of shadows and blur effects. Visual geometry is constructed from modular solid-color blocks adhering tightly without gaps (`gap-0`), delineated by rigid 2px solid borders.

## Composition
* **Hero First Screen:** Full solid-color block featuring an oversized headline within a bold 2px lined box, rejecting any floating photographic elements.
* **Modular Block Grid:** Distinct solid-color service boxes directly adjoining one another.
* **Data Matrix:** Monochrome data tables heavily lined in 2px borders, featuring assertive condensed numerals.

## Graphics & Depth
* **Zero Shadow & Zero Blur:** Depth is derived purely from the division of solid-color blocks and 2px border linework.

## Guardrails
* Strictly prohibit the use of any shadows (drop shadows, inner shadows).
* Strictly prohibit border-radius > 0px.
* Strictly prohibit color gradients.
```

---

