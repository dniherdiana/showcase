> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 50: Risograph Print Editorial

```yaml
preset_id: "PRESET_50"
preset_name: "Risograph Print Editorial"
tier: "Tier 2 (Agency Exclusive)"
archetype: "Tactile Halftone Spot-Color & Overprint Ink Layering"
industry_scope:
  - "Print Studios"
  - "Independent Publishers"
  - "Art Collectives"
  - "Cultural Zines"
design_dials:
  density: "Compact"
  elevation: "Flat with Ink Bleed"
  geometry: "Sharp Rectilinear"
  contrast: "Extreme Chromatic Contrast"
  kinetics: "Subtle Stamp Print"
colors:
  bg-canvas: "oklch(97% 0.01 85)" # Warm fibrous newsprint
  surface-card: "oklch(20% 0.04 350)" # Deep overprint dark
  brand-accent-pink: "oklch(65% 0.28 355)" # Fluorescent Risograph Pink (#FF3366)
  brand-accent-teal: "oklch(70% 0.18 190)" # Risograph Medium Teal
  text-ink-primary: "oklch(15% 0 0)"
  border-border-ink: "oklch(65% 0.28 355 / 0.40)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "0px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "none"
    border-bottom: "2px solid oklch(65% 0.28 355 / 0.4)"
    style: "Raw press header, bold serif masthead, mono issue number, zero blur"
  button-primary:
    background: "oklch(65% 0.28 355)"
    text-color: "oklch(98% 0 0)"
    radius: "0px"
    border: "2px solid oklch(15% 0.02 260)"
    shadow: "4px 4px 0px oklch(65% 0.28 355 / 0.3)"
  card-panel:
    background: "oklch(20% 0.04 350)"
    border: "2px solid oklch(65% 0.28 355 / 0.4)"
    radius: "0px"
    shadow: "4px 4px 0px oklch(65% 0.28 355 / 0.3)"
```

## Overview
A hyper-tactile print aesthetic inspired by Japanese Risograph stencil duplicators. Features deliberate spot-color ink misregistration, high-contrast duotone imagery, micro-halftone dot patterns, and warm fibrous unbleached paper textures. Ground Truth reference: Nieves Books.

---

