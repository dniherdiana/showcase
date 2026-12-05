> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 12 — SWISS CORPORATE PRECISION (Audit, Law & Enterprise)

## A. PRESET IDENTITY

**Archetype:** `SWISS CORPORATE / REPORT STRUCTURE`

### Spatial Grammar
Rigid grid, clear axes, strong vertical/horizontal rules, low ornamental variance.

### Visual Rhythm
Stable and systematic; information appears in ordered modules.

### Composition Grammar
Use tables, matrices, columns, and document-like structures when content supports them.

### Typography Behavior
Neutral sans with tabular/mono utility data. Typography establishes hierarchy through scale, not decoration.

### Image Behavior
Evidence-oriented corporate photography; never let imagery overpower operational information.

### Component Behavior
Tables and structured panels are preferred over floating feature cards.

### Motion Character
Near-zero except interaction feedback.

### Preset-Specific Anti-Slop
Do not use arbitrary asymmetric hero layouts, floating cards, or decorative statistics.

### Distinctiveness Test
The grid and information architecture must remain identifiable without color.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 12: SWISS CORPORATE PRECISION (Audit, Law & Enterprise)
================================================================================
---
version: "superdesign-alpha"
name: "Swiss corporate precision"
archetype: "ARCHETYPE_REPORT_MATRIX"
description: "Formal structured Swiss layout defined by 4-column grids, razor-thin vertical dividers, and oversized metric data anchors."
colors:
  background: "#F8FAFC"
  surface: "#FFFFFF"
  surface-dark: "#0F172A"
  text-primary: "#0F172A"
  text-secondary: "#475569"
  accent: "#0284C7"
  link: "#0284C7"
typography:
  display-lg:
    fontFamily: "Geist, Plus Jakarta Sans, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.2px"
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
    letterSpacing: "0.08em"
spacing:
  base: "8px"
  gap: "0px"
  section-padding: "60px"
rounded:
  control: "4px"
  card: "4px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "56px"
    border-bottom: "1px solid #E2E8F0"
  button-primary-hero:
    background: "#0F172A"
    text-color: "#FFFFFF"
    radius: "4px"
    height: "40px"
    padding: "10px 20px"
    hover-background: "#0284C7"
  button-outline:
    background: "#FFFFFF"
    text-color: "#0F172A"
    radius: "4px"
    height: "40px"
    padding: "10px 20px"
    border: "1px solid #CBD5E1"
  card-panel:
    background: "#FFFFFF"
    radius: "4px"
    border: "1px solid #E2E8F0"
---

## Overview
Swiss corporate precision system engineered to establish high-trust environments. Eliminates unrestrained decorative elements, relying instead on the strict order of a 4-column grid with thin vertical dividers (`divide-x divide-slate-200`) and oversized statistical figures serving as visual anchors.

## Composition
* **Hero First Screen:** The left column houses an assertive formal headline alongside a singular oversized statistic (e.g., 99.2% or 42 Projects); the right column contains crisp corporate photography with a 1px border.
* **Services Matrix:** A contiguous 4-column grid with zero gaps, separated by precise 1px vertical dividers, each module containing functional icons and exact deliverable breakdowns.
* **Portfolio Table:** Immaculately structured multi-column comparison table utilizing tabular figures (`tabular-nums`).

## Graphics & Depth
* **Shadows:** L0 flat, L1 `0 1px 3px rgba(15, 23, 42, 0.06)`.
* **Dividers:** Utilize `border-t border-slate-200` and `divide-x divide-slate-200`.

## Guardrails
* Strictly prohibit chaotic asymmetrical layouts or randomly floating cards.
* Strictly prohibit large rounded corners (maximum radius 4px).
* Strictly prohibit decorative serif fonts.
```

---

