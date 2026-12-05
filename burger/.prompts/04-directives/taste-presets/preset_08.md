> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 08 — Athletic High-Impact Monochrome (High-Impact & Streetwear)

## A. PRESET IDENTITY

**Archetype:** `ATHLETIC IMPACT / MEDIA DOMINANCE`

### Spatial Grammar
Full-bleed media, compressed spacing, strong horizontal/diagonal energy, large type anchored to imagery.

### Visual Rhythm
Fast, punchy, campaign-like.

### Composition Grammar
Photography and typography can occupy the same plane. Text may overlap media when contrast remains accessible.

### Typography Behavior
Condensed uppercase display is a major visual shape, not just a heading.

### Image Behavior
Action, movement, body, product-in-use, and high-energy photography are primary.

### Component Behavior
Minimal UI chrome; buttons and labels should remain subordinate to the campaign image.

### Motion Character
Quick entrance, hover, or media transitions; avoid slow luxury motion.

### Preset-Specific Anti-Slop
Do not dilute the athletic identity with soft cards, pastel surfaces, or dense SaaS modules.

### Distinctiveness Test
Grayscale should still reveal media dominance, condensed type, and campaign rhythm.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 08: Athletic High-Impact Monochrome (High-Impact & Streetwear)
================================================================================
---
version: "superdesign-alpha"
name: "Athletic High-Impact Monochrome"
archetype: "ARCHETYPE_MONOCHROME_PUNCH"
description: "Monumental high-impact system featuring 96px uppercase condensed headlines punching through full-bleed action imagery with pure monochrome UI controls."
colors:
  background: "#F5F5F5"
  surface: "#FFFFFF"
  surface-dark: "#111111"
  text-primary: "#111111"
  text-secondary: "#525252"
  accent: "#111111"
  link: "#111111"
typography:
  display-lg:
    fontFamily: "Oswald, Impact, sans-serif"
    fontSize: "80px"
    fontWeight: 700
    lineHeight: "0.90"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Oswald, sans-serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "0.95"
    letterSpacing: "0px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "1.4"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Oswald, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: "1.0"
    letterSpacing: "0.15em"
spacing:
  base: "8px"
  gap: "8px"
  section-padding: "48px"
rounded:
  control: "40px"
  card: "0px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "60px"
    border-bottom: "1px solid #E5E5E5"
  button-primary-hero:
    background: "#111111"
    text-color: "#FFFFFF"
    radius: "40px"
    height: "44px"
    padding: "12px 24px"
    hover-background: "#333333"
  button-outline:
    background: "transparent"
    text-color: "#111111"
    radius: "40px"
    height: "44px"
    padding: "12px 24px"
    border: "1.5px solid #111111"
  card-panel:
    background: "#FFFFFF"
    radius: "0px"
    padding: "0px"
---

## Overview
Massive weight and high-energy athletic system. Relies on giant uppercase condensed headlines (ultra-tight 0.90 line-height) overlaying *full-bleed edge-to-edge* action photos. The entire interface is pure monochrome (`#111111`), letting color originate 100% from photographic content.

## Composition
* **Hero First Screen:** High-resolution *full-bleed edge-to-edge* photo without border-radius with a thin black gradient overlay at the bottom, overlaid by an 80px/96px uppercase headline and solid black pill buttons.
* **Dense Media Grid:** Dense photo card grid with tight gaps (4px - 8px) in 16:9 or 1:1 square ratio without rounded corners, with 14px uppercase category text.
* **Statement Promo Band:** Solid black banner stretching across the screen with large uppercase declarative text.

## Graphics & Depth
* **Shadows:** Zero shadow across the entire page.
* **Depth:** Created purely from the stark contrast of monochrome UI elements against saturated color photos.

## Guardrails
* FORBIDDEN to use border-radius on photos or showcase containers (must be 0px).
* FORBIDDEN to use accent colors outside monochrome black/white.
* FORBIDDEN to use lowercase letters on hero display headlines.
```

---

