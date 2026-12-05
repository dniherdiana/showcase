---
id: "39"
name: "Monolithic B2B Brutalism"
archetype: "SLAB_B2B_BRUTALISM"
feeling: "Authoritative, Disruptive, Stark, High-Contrast, Bold"
brand_suitability: ["Venture Capital", "Enterprise B2B", "Disruptive Startups", "Logistics Tech"]
hero_topology: "MASSIVE_TYPOGRAPHY_AXIS"
hero_topology_pool: ["MASSIVE_TYPOGRAPHY_AXIS", "SLAB_GRID_MANIFESTO", "HIGH_CONTRAST_LEDGER_SPLIT"]
depth_model: "HARSH_2PX_SLAB_BORDER"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "2 (RAW INSTANT SNAP)"
typography:
  display: "'Archivo Black', system-ui, sans-serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Unbounded', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(98% 0 0)"
  surface-panel: "oklch(93% 0.005 0)"
  surface-hover: "oklch(88% 0.008 0)"
  ink-primary: "oklch(12% 0 0)"
  ink-muted: "oklch(38% 0 0)"
  brand-accent: "oklch(52% 0.22 25)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(15% 0 0)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 39: Monolithic B2B Brutalism



## Overview
Measured visual brutality. It utilizes hard elements, solid color blocks, zero gradients, and zero rounded radii to project absolute business authority.

## Composition & Graphic Rules
* **0px Radius:** NO elements are permitted to be rounded. Buttons, images, and boxes must have 90-degree corners.
* **Typography as Graphic:** Bold Uppercase typography is utilized as a primary graphic object, not merely as a reading tool.
* **The Thunk Test:** Transition animations must not use slow *fade-ins*. Elements must shift or appear instantly and aggressively (150ms duration). Hard shadows (`shadow-[4px_4px_0px_#000]`).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
