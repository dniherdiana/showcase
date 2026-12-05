> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 26 — SOFT TACTILE NEUMORPHISM (Smart Devices & Audio)

## A. PRESET IDENTITY

**Archetype:** `NEUMORPHIC DEVICE / PHYSICAL AFFORDANCE`

### Spatial Grammar
Single material plane; raised and recessed elements create the entire hierarchy.

### Visual Rhythm
Calm tactile repetition.

### Composition Grammar
Interactive objects should look physically pressable; static areas remain flatter.

### Typography Behavior
Neutral, highly legible sans because low-contrast surfaces already provide visual complexity.

### Image Behavior
Device controls, audio interfaces, tactile hardware.

### Component Behavior
Extruded controls, inset panels, physical knobs/tiles.

### Motion Character
Press, depress, release, and state transitions.

### Preset-Specific Anti-Slop
Do not add conventional borders or strong color blocks that destroy the material illusion.

### Distinctiveness Test
Remove all color differences: the shadow physics must still reveal the design system.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 26: SOFT TACTILE NEUMORPHISM (Smart Devices & Audio)
================================================================================
---
version: "superdesign-alpha"
name: "Soft tactile neumorphism"
archetype: "ARCHETYPE_TACTILE_NEUMORPH"
description: "Tactile device system where background and panels share the EXACT SAME COLOR (#E0E5EC), differentiated purely by extruded/inset shadows."
colors:
  background: "#E0E5EC"
  surface: "#E0E5EC"
  surface-dark: "#1E293B"
  text-primary: "#2D3748"
  text-secondary: "#718096"
  accent: "#4A90E2"
  link: "#4A90E2"
typography:
  display-lg:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "-0.3px"
  headline-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.1px"
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "56px"
rounded:
  control: "9999px"
  card: "20px"
  pill: "9999px"
components:
  navbar:
    background: "#E0E5EC"
    height: "60px"
  button-primary-hero:
    background: "#E0E5EC"
    text-color: "#4A90E2"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    shadow: "-6px -6px 12px #FFFFFF, 6px 6px 12px rgba(163, 177, 198, 0.6)"
  button-outline:
    background: "#E0E5EC"
    text-color: "#2D3748"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    shadow: "inset 4px 4px 8px rgba(163, 177, 198, 0.6), inset -4px -4px 8px #FFFFFF"
  card-panel:
    background: "#E0E5EC"
    radius: "20px"
    shadow: "-6px -6px 12px #FFFFFF, 6px 6px 12px rgba(163, 177, 198, 0.6)"
---

## Overview
Physical tactile neumorphic system for audio hardware. Key feature: **Background and Panel Colors are EXACTLY THE SAME (`#E0E5EC`)**. Shape depth is formed 100% by extruded (raised) and inset (sunken) shadows.

## Composition
* **Hero First Screen:** Headline within a subtly raised panel, featuring a physical pill button that appears to bounce out of the screen.
* **Tactile Button Grid:** Services are displayed as large pressable physical button panels.
* **Inset Testimonials:** Quotes inside sunken panels (inset shadow), contrasting with the raised service panels.

## Graphics & Depth
* **Extruded Shadow:** `-6px -6px 12px #FFFFFF, 6px 6px 12px rgba(163, 177, 198, 0.6)`.
* **Inset Shadow:** `inset 6px 6px 12px rgba(163, 177, 198, 0.6), inset -6px -6px 12px #FFFFFF`.

## Guardrails
* Do not use black borders or different background colors between the base and panels (must be strictly identical `#E0E5EC`).
```

---

