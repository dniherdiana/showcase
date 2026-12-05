---
id: "61"
name: "Automotive Radical Subtraction"
archetype: "RADICAL_SUBTRACTION"
feeling: "Machine-Engineered, Minimal, Hero-Photo, Direct, Uncluttered"
brand_suitability: ["Electric Vehicles", "High-End Mobility", "Industrial Hardware", "Clean Energy"]
hero_topology: "FULLBLEED_100VH_SUBTRACTION"
hero_topology_pool: ["FULLBLEED_100VH_SUBTRACTION", "SPEC_SHEET_OVERLAY_STAGE", "DUAL_TRIM_SHOWCASE_BAND"]
depth_model: "ZERO_SHADOW_FLAT_STAGE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "4px"
  button: "4px"
motion_intensity: "2 (SILENT PRECISION TRANSITION)"
typography:
  display: "'Albert Sans', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Host Grotesk', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FFFFFF"
  surface-panel: "#F4F4F4"
  surface-hover: "#E8E8E8"
  ink-primary: "#171A20"
  ink-muted: "#52555A"
  brand-accent: "#2D59D1"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#D9DCE0"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 61: Automotive Radical Subtraction (EV and High-End Mobility)

## Overview
A machine-engineered automotive design language built on radical subtraction. Full-viewport cinematic photography carries 90% of the emotional weight above the fold, transitioning into stark white content sections with zero shadows and sharp 4px hardware geometry.

## Composition and Hero Pool
- **Primary (`FULLBLEED_100VH_SUBTRACTION`):** Exactly `min-h-screen` full-bleed dark-graded hero photography with transparent floating desktop nav and clean centered headline + sharp CTA controls.
- **Alternates (`SPEC_SHEET_OVERLAY_STAGE`, `DUAL_TRIM_SHOWCASE_BAND`):** Offset performance telemetry strip or dual-trim comparison band below full-bleed media so sibling mobility clients never share a wireframe.

## Graphics, Depth and Guardrails
- **Zero Shadows:** Depth is achieved purely through photography, tonal surface shift (`#FFFFFF` to `#F4F4F4`), and whitespace.
- **Sharp Geometry:** `4px` corners on cards and buttons; no pill bloat.
- **Rationed Accent:** Reserve the brand accent exclusively for primary conversion buttons.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
