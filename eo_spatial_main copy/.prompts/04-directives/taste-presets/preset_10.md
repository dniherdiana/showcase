---
id: "10"
name: "Serverless Engineering Minimal"
archetype: "SHADOW_BORDER_ENGINEER"
feeling: "Minimal, Deterministic, Fast, Monochromatic, Developer-Native"
brand_suitability: ["DevOps Platform", "Cloud Hosting", "Developer Tools", "Open Source"]
hero_topology: "PIPELINE_RAIL_LEFT"
hero_topology_pool: ["PIPELINE_RAIL_LEFT", "MONOSPACE_DEPLOY_STAGE", "ASYM_NODE_GRAPH_SPLIT"]
depth_model: "1PX_SHADOW_RING"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "2 (DETERMINISTIC SNAP)"
typography:
  display: "'Switzer', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Host Grotesk', system-ui, sans-serif"
  body: "'Atkinson Hyperlegible', system-ui, sans-serif"
  mono: "'Fira Code', ui-monospace, monospace"
colors:
  surface-ground: "#FCFCFC"
  surface-panel: "#F4F4F5"
  surface-hover: "#EAEAEF"
  ink-primary: "#141414"
  ink-muted: "#4D4D52"
  brand-accent: "#005CC5"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#E0E0E5"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 10: Serverless Engineering Minimal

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

## Overview
Pure white gallery minimalist engineering system. Replaces all physical `border` properties with a 1px shadow ring (`box-shadow: 0 0 0 1px rgba(0,0,0,0.08)`). Its main hallmark is a 3-stage Workflow Pipeline diagram connected by precision lines with specific color accents per phase.

## Composition
* **Hero First Screen:** Gallery white canvas with a very tight tracking Satoshi headline (-2.0px), measured gray subhead, solid black + outline buttons with ring shadows, and a very soft pastel gradient background.
* **Workflow Pipeline Centerpiece:** A 3-stage process section arranged horizontally, connected by active link lines with uppercase monospace labels.
* **Screenshot & Metric Grid:** App screenshot cards with 8px top-radius floating above a 1px ring shadow.

## Graphics & Depth
* **Shadow-as-Border:** `box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08)`.
* **Elevated Shadow:** `box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.06)`.

## Guardrails
* FORBIDDEN to use physical CSS `border` properties on cards (must use box-shadow rings).
* FORBIDDEN to use full round pill buttons (must be 8px radius).
* FORBIDDEN to use display serif fonts.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
