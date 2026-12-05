---
id: "45"
name: "Dark Agency Kinetic Editorial"
archetype: "KINETIC_AGENCY_DARK"
feeling: "Cinematic, Kinetic, High-Craft, Typographic, Studio-Elite"
brand_suitability: ["Creative Agency", "Branding Studio", "Motion Design House", "Luxury B2B"]
hero_topology: "FULL_BLEED_KINETIC_LINES"
hero_topology_pool: ["FULL_BLEED_KINETIC_LINES", "REEL_MASK_VIEWPORT", "INDEX_CASE_STUDY_STAGE"]
depth_model: "ZERO_BORDER_DARK_MASK"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "5 (KINETIC TYPOGRAPHY REVEAL)"
typography:
  display: "'Oswald', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Big Shoulders Display', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(10% 0 0)"
  surface-panel: "oklch(16% 0.005 300)"
  surface-hover: "oklch(22% 0.01 300)"
  ink-primary: "oklch(96% 0 0)"
  ink-muted: "oklch(74% 0.01 300)"
  brand-accent: "oklch(74% 0.14 300)"
  brand-accent-text: "oklch(10% 0 0)"
  border-subtle: "oklch(28% 0.01 300)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 45: Dark Agency Kinetic Editorial



## Overview
An elite showreel style for world-class creative agencies that don't need to shout to prove their capabilities. Elements are chosen with high intention, without excessive decoration. The design relies on dramatic breathing room (whitespace) that immerses the user. Ground Truth reference: Hobro Digital.

## Composition & Graphic Rules
* **Deconstructed Grid:** The Portfolio section uses a masonry grid architecture that is consciously manipulated (random tile sizes: portrait, landscape, square) to destroy symmetrical boredom.
* **Giant Kinetic Marquee:** The list of services (What We Do) is not presented through static cards, but is animated as a horizontal Giant Ticker/Marquee across the screen, divided by a `border-bottom 1px solid` line.
* **Zero Decoration Policy:** 100% Black (`#0a0a0a`), White, and 1 Accent (Lavender). Zero colorfulness, zero decorative shadows, zero gradients (except transparent fine film grain noise).
* **Graphic Typography:** The "Core Vision" section is transformed into graphic artwork where giant Serif Italic text rules the full screen.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
