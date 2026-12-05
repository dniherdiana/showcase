> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 09 — Commerce Dark Theatre (Keynote & E-Commerce Flagship)

## A. PRESET IDENTITY

**Archetype:** `CINEMATIC THEATRE / PRODUCT REVEAL`

### Spatial Grammar
Large dark fields with spotlighted focal zones; content enters as staged scenes.

### Visual Rhythm
Slow scene-to-scene progression with substantial vertical breathing room.

### Composition Grammar
Treat each major section like a presentation stage. One focal message or object per scene.

### Typography Behavior
Featherlight monumental display type; weight contrast is more important than decorative effects.

### Image Behavior
Product renders, demonstrations, and controlled atmosphere are preferred.

### Component Behavior
Large stage surfaces rather than repeated cards.

### Motion Character
Slow reveal, camera-like movement, or subtle spotlight transitions; never constant motion.

### Preset-Specific Anti-Slop
Do not flatten the theatre into ordinary dark cards or neon dashboards.

### Distinctiveness Test
Without color, the staged focal zones and scene sequencing must remain recognizable.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 09: Commerce Dark Theatre (Keynote & E-Commerce Flagship)
================================================================================
---
version: "superdesign-alpha"
name: "Commerce Dark Theatre"
archetype: "ARCHETYPE_THEATRE_SPOTLIGHT"
description: "Cinematic dark forest-teal system featuring monumental 80px/300 featherlight headlines, subtle ambient radial spotlights, and bioluminescent neon green accents."
colors:
  background: "#02090A"
  surface: "#102620"
  surface-dark: "#02090A"
  text-primary: "#FFFFFF"
  text-secondary: "#A1A1AA"
  accent: "#36F4A4"
  link: "#36F4A4"
typography:
  display-lg:
    fontFamily: "Cabinet Grotesk, Syne, sans-serif"
    fontSize: "80px"
    fontWeight: 300
    lineHeight: "1.02"
    letterSpacing: "-1.5px"
  headline-md:
    fontFamily: "Cabinet Grotesk, sans-serif"
    fontSize: "40px"
    fontWeight: 300
    lineHeight: "1.1"
    letterSpacing: "-0.8px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "-0.1px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.15em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "72px"
rounded:
  control: "9999px"
  card: "16px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(2, 9, 10, 0.85)"
    backdrop-filter: "blur(20px)"
    height: "56px"
    border-bottom: "1px solid rgba(255, 255, 255, 0.08)"
  button-primary-hero:
    background: "#FFFFFF"
    text-color: "#02090A"
    radius: "9999px"
    height: "46px"
    padding: "12px 28px"
    hover-background: "#36F4A4"
  button-outline:
    background: "transparent"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "46px"
    padding: "12px 28px"
    border: "1px solid rgba(255, 255, 255, 0.2)"
  card-panel:
    background: "#102620"
    radius: "16px"
    border: "1px solid rgba(54, 244, 164, 0.15)"
---

## Overview
Dark theatrical system inspired by digital product launch stages (*keynote stage*). Grounded on a deep moss green dark canvas (`#02090A` $
ightarrow$ `#102620`). Headlines use monumental giant 80px size but with a featherlight weight (weight 300) illuminated by a soft gradient spotlight from behind.

## Composition
* **Hero First Screen:** Pitch black canvas with an 80px featherlight white headline, illuminated by a soft green-teal radial gradient spotlight behind the text, along with a pair of white pill buttons and outlines.
* **Keynote Slide Bands:** Each feature/service is presented like a single presentation slide with wide vertical spacing (72px - 96px), architectural screenshots in dark fine-framed containers, and neon green accents `#36F4A4` on data figures.
* **Stats Section:** Giant 80px thick-weight metric figures glowing in contrast above the dark canvas.

## Graphics & Depth
* **Theatre Spotlight Gradient:** `radial-gradient(circle at 50% 30%, rgba(16, 38, 32, 0.8) 0%, rgba(2, 9, 10, 0) 70%)`.
* **Card Glow:** `box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)`.

## Guardrails
* FORBIDDEN to use thick font weights (>400) on monumental hero headlines.
* FORBIDDEN to overuse neon green colors (only for focus accents and hover).
* FORBIDDEN to insert bright white sections in the middle of this dark theatrical page.
```

---

