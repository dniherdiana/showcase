> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 10 — SERVERLESS ENGINEERING MINIMAL (Cloud Platform & DevTools)

## A. PRESET IDENTITY

**Archetype:** `ENGINEERING MINIMAL / SYSTEM EXPLANATION`

### Spatial Grammar
Clean white field, strong alignment, compact technical modules, deliberate vertical sequencing.

### Visual Rhythm
Problem → mechanism → workflow → evidence.

### Composition Grammar
Prefer diagrams, workflows, and architecture over decorative blocks.

### Typography Behavior
Geometric sans for engineering clarity; mono for technical labels.

### Image Behavior
Screenshots, architecture diagrams, code-adjacent visuals, and system relationships.

### Component Behavior
Workflow nodes, technical panels, documentation-like blocks.

### Motion Character
Functional diagram transitions and subtle state feedback.

### Preset-Specific Anti-Slop
Do not invent a mandatory three-step pipeline when the real workflow has another structure.

### Distinctiveness Test
The page must read as an engineered system, not a generic startup landing page.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 10: SERVERLESS ENGINEERING MINIMAL (Cloud Platform & DevTools)
================================================================================
---
version: "superdesign-alpha"
name: "Top Serverless Platforms engineering minimal"
archetype: "ARCHETYPE_SHADOW_BORDER"
description: "Gallery-white engineering system replacing all physical borders with 1px shadow rings, structured around a 3-step connected workflow pipeline centerpiece."
colors:
  background: "#FFFFFF"
  surface: "#FAFAFA"
  surface-dark: "#171717"
  text-primary: "#171717"
  text-secondary: "#4D4D4D"
  accent: "#0A72EF"
  link: "#0A72EF"
typography:
  display-lg:
    fontFamily: "Geist, sans-serif"
    fontSize: "52px"
    fontWeight: 600
    lineHeight: "1.08"
    letterSpacing: "-2.0px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: "1.15"
    letterSpacing: "-1.0px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.55"
    letterSpacing: "-0.2px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.08em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "56px"
rounded:
  control: "8px"
  card: "8px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(255, 255, 255, 0.85)"
    backdrop-filter: "blur(16px)"
    height: "56px"
    shadow: "0 0 0 1px rgba(0, 0, 0, 0.08)"
  button-primary-hero:
    background: "#171717"
    text-color: "#FFFFFF"
    radius: "8px"
    height: "40px"
    padding: "10px 18px"
    hover-background: "#000000"
  button-outline:
    background: "#FFFFFF"
    text-color: "#171717"
    radius: "8px"
    height: "40px"
    padding: "10px 18px"
    shadow: "0 0 0 1px rgba(0, 0, 0, 0.12)"
  card-panel:
    background: "#FFFFFF"
    radius: "8px"
    shadow: "0 0 0 1px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)"
---

## Overview
Pure white gallery minimalist engineering system. Replaces all physical `border` properties with a 1px shadow ring (`box-shadow: 0 0 0 1px rgba(0,0,0,0.08)`). Its main hallmark is a 3-stage Workflow Pipeline diagram connected by precision lines with specific color accents per phase.

## Composition
* **Hero First Screen:** Gallery white canvas with a very tight tracking Geist headline (-2.0px), measured gray subhead, solid black + outline buttons with ring shadows, and a very soft pastel gradient background.
* **Workflow Pipeline Centerpiece:** A 3-stage process section arranged horizontally, connected by active link lines with uppercase monospace labels.
* **Screenshot & Metric Grid:** App screenshot cards with 8px top-radius floating above a 1px ring shadow.

## Graphics & Depth
* **Shadow-as-Border:** `box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08)`.
* **Elevated Shadow:** `box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.06)`.

## Guardrails
* FORBIDDEN to use physical CSS `border` properties on cards (must use box-shadow rings).
* FORBIDDEN to use full round pill buttons (must be 8px radius).
* FORBIDDEN to use display serif fonts.
```

---

