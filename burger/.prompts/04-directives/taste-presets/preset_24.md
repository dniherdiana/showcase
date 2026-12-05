> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 24 — HEAVY INDUSTRIAL HARDWARE (Machinery & Construction)

## A. PRESET IDENTITY

**Archetype:** `INDUSTRIAL HARDWARE / SAFETY SYSTEM`

### Spatial Grammar
Rigid horizontal/vertical engineering structure; hard boundaries and technical zones.

### Visual Rhythm
Functional and robust, with occasional hazard emphasis.

### Composition Grammar
Specifications, capacity, dimensions, process, and equipment evidence dominate.

### Typography Behavior
Condensed uppercase is used for industrial authority and labeling.

### Image Behavior
Actual machinery, facilities, construction environments, materials.

### Component Behavior
Specification tables, hard panels, safety markers, technical labels.

### Motion Character
Functional status and mechanical transitions only.

### Preset-Specific Anti-Slop
Do not overuse hazard stripes; they are an emphasis device, not a background texture everywhere.

### Distinctiveness Test
The industrial technical structure must remain obvious without yellow.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 24: HEAVY INDUSTRIAL HARDWARE (Machinery & Construction)
================================================================================
---
version: "superdesign-alpha"
name: "Heavy industrial hardware"
archetype: "ARCHETYPE_HAZARD_STEEL"
description: "Rugged industrial system defined by condensed uppercase Oswald headlines, yellow hazard-stripes, and thick 2px slate borders."
colors:
  background: "#0F172A"
  surface: "#1E293B"
  surface-dark: "#000000"
  text-primary: "#F8FAFC"
  text-secondary: "#94A3B8"
  accent: "#FACC15"
  link: "#FACC15"
typography:
  display-lg:
    fontFamily: "Oswald, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: "1.0"
    letterSpacing: "1px"
  headline-md:
    fontFamily: "Oswald, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "1.1"
    letterSpacing: "0.5px"
  body-md:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Oswald, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0.15em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "56px"
rounded:
  control: "0px"
  card: "0px"
  pill: "0px"
components:
  navbar:
    background: "#0F172A"
    height: "56px"
    border-bottom: "2px solid #FACC15"
  button-primary-hero:
    background: "#FACC15"
    text-color: "#0F172A"
    radius: "0px"
    height: "44px"
    padding: "11px 22px"
    hover-background: "#EAB308"
  button-outline:
    background: "transparent"
    text-color: "#FACC15"
    radius: "0px"
    height: "44px"
    padding: "11px 22px"
    border: "2px solid #FACC15"
  card-panel:
    background: "#1E293B"
    radius: "0px"
    border: "2px solid #334155"
---

## Overview
A rugged and masculine heavy industrial system. Utilizes a dark steel canvas (`#0F172A`), iron panels (`#1E293B`), and hazard yellow accents (`#FACC15`).

## Composition
* **Hero First Screen:** Large uppercase condensed headline set against a diagonal hazard-stripe (yellow-black) line as a visual divider, accompanied by a photo of heavy machinery/steel facade.
* **Technical Spec Grid:** Machine specification grid with thick 2px slate borders and real payload capacity labels.
* **Steel Footer:** Concludes with a dark steel footer featuring a hazard stripe on the top border.

## Graphics & Depth
* **Hazard Global Payment Leaders Pattern:** `repeating-linear-gradient(45deg, #FACC15, #FACC15 10px, #000000 10px, #000000 20px)`.
* **Border:** `2px solid #334155`.

## Guardrails
* Do not use serif fonts or rounded corners (must be strictly sharp 0px).
* Do not use soft pastel colors.
```

---

