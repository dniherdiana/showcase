---
id: "26"
name: "Soft Tactile Neumorphism"
archetype: "TACTILE_NEUMORPH"
feeling: "Machined, Tactile, Calm, Hardware-Dial, Sculpted"
brand_suitability: ["Smart Home", "IoT Dashboards", "Audio Hardware", "Premium Appliances"]
hero_topology: "NEUMORPH_CENTER_CONSOLE"
hero_topology_pool: ["NEUMORPH_CENTER_CONSOLE", "HARDWARE_DIAL_SPLIT", "EXTRUDED_DECK_GRID"]
depth_model: "SOFT_DUAL_EXTRUDE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "20px"
  button: "9999px"
motion_intensity: "2 (PRESSED HARDWARE DETENT)"
typography:
  display: "'Urbanist', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Epilogue', system-ui, sans-serif"
  body: "'Figtree', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#E4E9F0"
  surface-panel: "#ECF0F5"
  surface-hover: "#DBE2EC"
  ink-primary: "#1E293B"
  ink-muted: "#475569"
  brand-accent: "#1D63B8"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#C7D1DF"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 26: Soft Tactile Neumorphism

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

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
