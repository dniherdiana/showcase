---
id: "42"
name: "Obsidian Cinematic Noir"
archetype: "CINEMATIC_NOIR"
feeling: "Atmospheric, Dramatic, Filmic, Sculpted, High-Stakes"
brand_suitability: ["Premium Entertainment", "Luxury Automotive", "Film Studios", "Flagship Agencies"]
hero_topology: "FULL_BLEED_CINEMATIC_NOIR"
hero_topology_pool: ["FULL_BLEED_CINEMATIC_NOIR", "WIDESCREEN_LETTERBOX_STAGE", "FILM_CREDIT_ROLL_HERO"]
depth_model: "DIFFUSE_VIGNETTE_DEPTH"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "2px"
  button: "9999px"
motion_intensity: "5 (CINEMATIC SLOW-PAN)"
typography:
  display: "'Italiana', Georgia, serif"
  body: "'Spectral', Georgia, serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Prata', Georgia, serif"
  body: "'Newsreader', Georgia, serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(6% 0.005 260)"
  surface-panel: "oklch(13% 0.008 260)"
  surface-hover: "oklch(19% 0.01 260)"
  ink-primary: "oklch(95% 0.008 80)"
  ink-muted: "oklch(72% 0.015 80)"
  brand-accent: "oklch(75% 0.16 62)"
  brand-accent-text: "oklch(10% 0.01 62)"
  border-subtle: "oklch(28% 0.015 62)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 42: Obsidian Cinematic Noir



## Overview
Submerged in absolute black. This darkness is broken by radial gradients that simulate cinematic spotlight illumination behind critical elements. Demands strict adherence to OKLCH calculations where Text must maintain a Luminance distance of > 50% from the Background.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
