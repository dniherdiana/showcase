> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 33 — WISE BOLD BILLBOARD (Fintech Disruptor & Transparency)

## A. PRESET IDENTITY

**Archetype:** `BILLBOARD / STATEMENT SCALE`

### Spatial Grammar
Large typographic fields, strong horizontal statements, oversized CTA moments.

### Visual Rhythm
Statement → explanation → comparison → statement.

### Composition Grammar
Typography is the primary visual object. Cards are secondary support.

### Typography Behavior
Extremely heavy display type with tight leading; short, direct phrases.

### Image Behavior
Limited; use imagery only when it strengthens the statement.

### Component Behavior
Large statement blocks, comparison ledgers, bold CTA surfaces.

### Motion Character
Small CTA response; avoid excessive scaling.

### Preset-Specific Anti-Slop
Do not shrink the identity into normal marketing headings or fill every section with rounded cards.

### Distinctiveness Test
Grayscale must preserve the typographic billboard effect.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 33: WISE BOLD BILLBOARD (Fintech Disruptor & Transparency)
================================================================================
---
version: "superdesign-alpha"
name: "Wise bold billboard"
archetype: "ARCHETYPE_BILLBOARD_SCALE"
description: "Ultra-heavy billboard system defined by 80px/900 weight ultra-tight headlines (0.85 line-height), large 32px rounded cards, and growing Lime Green pill CTAs."
colors:
  background: "#EFF1F0"
  surface: "#FFFFFF"
  surface-dark: "#0E0F0C"
  text-primary: "#0E0F0C"
  text-secondary: "#454745"
  accent: "#9FE870"
  link: "#163300"
typography:
  display-lg:
    fontFamily: "Outfit, sans-serif"
    fontSize: "80px"
    fontWeight: 900
    lineHeight: "0.85"
    letterSpacing: "-1.5px"
  headline-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "44px"
    fontWeight: 900
    lineHeight: "0.9"
    letterSpacing: "-0.8px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Outfit, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "60px"
rounded:
  control: "9999px"
  card: "32px"
  pill: "9999px"
components:
  navbar:
    background: "#EFF1F0"
    height: "60px"
  button-primary-hero:
    background: "#9FE870"
    text-color: "#163300"
    radius: "9999px"
    height: "48px"
    padding: "12px 28px"
    hover-transform: "scale(1.05)"
  button-outline:
    background: "#FFFFFF"
    text-color: "#0E0F0C"
    radius: "9999px"
    height: "48px"
    padding: "12px 28px"
    border: "1px solid #CBD5E1"
  card-panel:
    background: "#FFFFFF"
    radius: "32px"
    shadow: "0 0 0 1px rgba(14, 15, 12, 0.08), 0 8px 24px rgba(14, 15, 12, 0.06)"
---

## Overview
An ultra-heavy billboard banner system (*bold billboard*). Its primary visual characteristic is a 900-weight headline with extremely tight line-height (0.85) and Lime Green (`#9FE870`) capsule action buttons that enlarge on hover (`scale(1.05)`).

## Composition
* **Hero First Screen:** A warm off-white canvas with an ultra-tight 80px/900 headline, accompanied by a Lime Green pill button that expands on hover.
* **Bold Feature Statements:** Direct feature statements paired with 44px/900 sub-headings within 32px radius cards.
* **Transparent Rate Ledger:** A transparent comparison data table utilizing large-radius cards.

## Graphics & Depth
* **Ring Shadow:** `0 0 0 1px rgba(14, 15, 12, 0.08), 0 8px 24px rgba(14, 15, 12, 0.06)`.
* **Hover Interaction:** `transform: scale(1.05)` on primary action buttons.

## Guardrails
* Strictly prohibit the use of small or thin headlines.
* Do not use sharp card corners (wide rounded 32px radius is mandatory).
```

---

