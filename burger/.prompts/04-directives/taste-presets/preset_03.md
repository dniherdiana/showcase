> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 03 — GLOBAL FINTECH PRECISION (Developer & High-Volume B2B)

## A. PRESET IDENTITY

**Archetype:** `INFRASTRUCTURE / CHROMATIC PRECISION`

### Spatial Grammar
Open white field with controlled content columns; technical panels occupy defined zones.

### Visual Rhythm
Narrative → technical proof → data → dark contrast break.

### Composition Grammar
Information is arranged like a product/infrastructure explanation rather than a magazine.

### Typography Behavior
Light display weight establishes calm technical authority; mono is reserved for data and implementation detail.

### Image Behavior
Product UI, architecture diagrams, workflow visuals, and measurable evidence outrank decorative photography.

### Component Behavior
Use panels for technical grouping and comparison; avoid decorative cards.

### Motion Character
Small state changes and functional transitions only.

### Preset-Specific Anti-Slop
Do not turn the system into a generic fintech landing page with fake dashboards or arbitrary metrics.

### Distinctiveness Test
Without color, the combination of light typography, technical evidence, and structured panels must remain distinctive.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 03: GLOBAL FINTECH PRECISION (Developer & High-Volume B2B)
================================================================================
---
version: "superdesign-alpha"
name: "Global Payment Leaders fintech precision"
archetype: "ARCHETYPE_CHROMATIC_MATRIX"
description: "Pure white high-trust infrastructure system featuring whisper-weight headlines (300 weight), chromatic blue-tinted shadows, and a dark navy mid-page contrast break."
colors:
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-panel: "#F8FAFC"
  surface-dark: "#061B31"
  text-primary: "#061B31"
  text-secondary: "#425466"
  accent: "#533AFD"
  link: "#533AFD"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, -apple-system, sans-serif"
    fontSize: "56px"
    fontWeight: 300
    lineHeight: "1.08"
    letterSpacing: "-1.4px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: "1.15"
    letterSpacing: "-0.8px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "-0.2px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "64px"
rounded:
  control: "6px"
  card: "8px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(255, 255, 255, 0.85)"
    backdrop-filter: "blur(16px)"
    height: "56px"
    border-bottom: "1px solid #E2E8F0"
  button-primary-hero:
    background: "#533AFD"
    text-color: "#FFFFFF"
    radius: "6px"
    height: "42px"
    padding: "10px 18px"
    hover-background: "#432EC7"
  button-outline:
    background: "transparent"
    text-color: "#061B31"
    radius: "6px"
    height: "42px"
    padding: "10px 18px"
    border: "1px solid #CBD5E1"
  card-panel:
    background: "#FFFFFF"
    radius: "8px"
    border: "1px solid #E5EDF5"
    shadow: "0 15px 35px rgba(50, 50, 93, 0.1), 0 5px 15px rgba(0, 0, 0, 0.07)"
  card-panel-dark:
    background: "#061B31"
    radius: "8px"
    text-color: "#FFFFFF"
---

## Overview
B2B enterprise precision system with a dominant white canvas (`#FFFFFF`), deep navy-blue text (`#061B31`), and electric indigo accents (`#533AFD`). Its hallmark is ultra-thin weight display typography (weight 300) that projects calm authority, and card shadows refracted with chromatic blue colors (`rgba(50,50,93,...)`).

## Composition
* **Hero First Screen:** Large thin-weight 300 headline on the left with tight tracking (-1.4px), 18px subhead, a pair of indigo + ghost buttons, and a technical mockup dashboard panel on the right with a multi-layer chromatic shadow.
* **Feature Grid:** 2 or 3-column feature card grid on a white background with soft blue shadows, broken by 1 full-width dark navy (`#061B31`) section band in the middle of the page.
* **Workflow Matrix:** Tabular data rows with monospace fonts for statistical numbers and thin horizontal hairline dividers.

## Graphics & Depth
* **Chromatic Multi-Layer Shadow:**
  * L1: `0 3px 6px rgba(50,50,93,0.06), 0 1px 3px rgba(0,0,0,0.08)`
  * L2: `0 15px 35px rgba(50,50,93,0.1), 0 5px 15px rgba(0,0,0,0.07)`
  * L3: `0 30px 60px -12px rgba(50,50,93,0.25), 0 18px 36px -18px rgba(0,0,0,0.3)`
* **Philosophy:** Shadows must be refracted with navy color (`#32325D`), forbidden to use neutral black-gray shadows.

## Guardrails
* FORBIDDEN to use font weight 600 or 700 on display headings (must be weight 300/400).
* FORBIDDEN to use pure black `#000000` for title texts (must be `#061B31`).
* FORBIDDEN to use full round pill-radius buttons (must be soft square 6px radius).
```

---

