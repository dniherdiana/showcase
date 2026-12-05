> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 15 — ULTRA-MODERN FLUID MINIMALIST (Creative Tech & Studio)

## A. PRESET IDENTITY

**Archetype:** `FLUID GRID / CREATIVE SYSTEM`

### Spatial Grammar
12-column system with persistent relationships, but composition can shift within the grid.

### Visual Rhythm
Content-led; metadata and narrative maintain separate lanes.

### Composition Grammar
Use the grid as an invisible coordinate system rather than a visible template.

### Typography Behavior
Strong geometric display with concise metadata.

### Image Behavior
Projects, process, and visual artifacts can occupy variable grid spans.

### Component Behavior
Sidebar metadata, filters, project modules, and modular content blocks.

### Motion Character
Sticky relationships and scroll-linked context are more important than decorative animation.

### Preset-Specific Anti-Slop
Do not blindly force 8/4 everywhere when the content needs another relationship.

### Distinctiveness Test
The underlying grid logic must be apparent even when the exact column ratios change.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 15: ULTRA-MODERN FLUID MINIMALIST (Creative Tech & Studio)
================================================================================
---
version: "superdesign-alpha"
name: "Ultra-modern fluid minimalist"
archetype: "ARCHETYPE_SIDEBAR_MATRIX"
description: "Fluid 12-column architectural grid featuring an 8-column main content stream and a sticky 4-column metadata sidebar."
colors:
  background: "#FFFFFF"
  surface: "#F9FAFB"
  surface-dark: "#09090B"
  text-primary: "#111827"
  text-secondary: "#4B5563"
  accent: "#1D4ED8"
  link: "#1D4ED8"
typography:
  display-lg:
    fontFamily: "Cabinet Grotesk, Plus Jakarta Sans, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "1.05"
    letterSpacing: "-0.6px"
  headline-md:
    fontFamily: "Cabinet Grotesk, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "1.15"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "60px"
rounded:
  control: "9999px"
  card: "8px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "56px"
    border-bottom: "1px solid #E5E7EB"
  button-primary-hero:
    background: "#111827"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "42px"
    padding: "10px 22px"
    hover-background: "#1D4ED8"
  button-outline:
    background: "#FFFFFF"
    text-color: "#111827"
    radius: "9999px"
    height: "42px"
    padding: "10px 22px"
    border: "1px solid #D1D5DB"
  card-panel:
    background: "#F9FAFB"
    radius: "8px"
    border: "1px solid #E5E7EB"
---

## Overview
Consistent and fluid 12-column grid system. Its defining characteristic is a rigidly stable layout division across all pages: 8 columns dedicated to core narrative content and 4 columns allocated for a sticky, scrolling metadata/statistics sidebar.

## Composition
* **Hero First Screen:** Asymmetrical 12-column grid (8 columns for headline + CTA, 4 columns for technical metadata and coordinates).
* **Services Breakdown:** Scope content spans the 8-column lane, while the 4-column lane surfaces duration summaries and deliverables.
* **Portfolio Filter Stream:** Projects stream through the main 8-column lane, with interactive category filters residing in the 4-column sidebar.

## Graphics & Depth
* **Shadows:** L0 flat, L1 `0 1px 2px rgba(0, 0, 0, 0.04)` combined with a subtle 1px border.
* **Depth:** Engineered via the kinetic motion of the sticky metadata sidebar against the primary scrolling content.

## Guardrails
* Strictly prohibit violating the 8/4 grid pattern that forms the core identity of this preset.
* Strictly prohibit heavy dramatic shadows or large border-radii.
```

---

