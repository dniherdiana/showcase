---
id: "33"
name: "Wise Bold Billboard"
archetype: "BILLBOARD_SCALE"
feeling: "Direct, Confident, Transparent, High-Impact, Disruptive"
brand_suitability: ["Challenger Banks", "Consumer Fintech", "Disruptive Startups", "Direct Retail"]
hero_topology: "BILLBOARD_RAG_STAGE"
hero_topology_pool: ["BILLBOARD_RAG_STAGE", "RATE_CALCULATOR_SPLIT", "OVERSIZED_TYPE_LEDGER"]
depth_model: "SOFT_HAIRLINE_BILLBOARD"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "32px"
  button: "9999px"
motion_intensity: "3 (CONFIDENT BILLBOARD SNAP)"
typography:
  display: "'Archivo Black', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Panchang', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#EFF1F0"
  surface-panel: "#FFFFFF"
  surface-hover: "#E3E7E5"
  ink-primary: "#0E0F0C"
  ink-muted: "#454745"
  brand-accent: "#9FE870"
  brand-accent-text: "#0E0F0C"
  border-subtle: "#CFD5D2"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 33: Wise Bold Billboard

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

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
