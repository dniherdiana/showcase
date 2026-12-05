---
id: "38"
name: "Interactive 3D Teardown"
archetype: "INDUSTRIAL_BLUEPRINT_STAGE"
feeling: "Tactile, Engineered, Precision-Machined, Mechanical, Clear"
brand_suitability: ["Hardware Tech", "Automotive Engineering", "Robotics", "Industrial Manufacturing"]
hero_topology: "MONOLITHIC_TEARDOWN_STAGE"
hero_topology_pool: ["MONOLITHIC_TEARDOWN_STAGE", "EXPLODED_SPEC_SPLIT", "HOTSPOT_CALLOUT_RAIL"]
depth_model: "MECHANICAL_HAIRLINE_FLAT"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "5 (SCROLL-SYNCED HARDWARE STAGE)"
typography:
  display: "'Archivo', system-ui, sans-serif"
  body: "'Chivo', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Khand', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(96% 0.01 200)"
  surface-panel: "oklch(100% 0 0)"
  surface-hover: "oklch(91% 0.012 200)"
  ink-primary: "oklch(16% 0.015 220)"
  ink-muted: "oklch(42% 0.015 220)"
  brand-accent: "oklch(54% 0.18 40)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(82% 0.015 200)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 38: Interactive 3D Teardown



## Overview
Positions technical objects as the center point of a solar system. A highly functional, industrial design that is transparent regarding technical specifications without unnecessary ornamentation.

## Composition & Graphic Rules
* **Monolithic Center:** A single product object (hardware/3D) resides at the center of the screen. Content orbits it or is positioned beneath it in the form of a specification matrix table.
* **Zero Decorative Numbers:** Do not use giant decorative number texts (01, 02). Focus strictly on hard specifications. Lucide/Astro icons (Cpu, HardDrive, etc.) are mandatory.
* **B2B Elements:** Technical FAQs (load limits, ISO certifications) are mandatory at the bottom.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
