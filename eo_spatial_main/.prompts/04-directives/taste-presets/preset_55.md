---
id: "55"
name: "Architectural Blueprint and Draft"
archetype: "BLUEPRINT_DRAFT"
feeling: "Technical, Measured, Drafting-Board, Exact, Architectural"
brand_suitability: ["Architecture Firms", "Civil Engineering", "CAD Software", "Industrial Design"]
hero_topology: "DRAFT_GRID_ELEVATION"
hero_topology_pool: ["DRAFT_GRID_ELEVATION", "SECTION_DRAWING_SPLIT", "TITLE_BLOCK_SPEC_STAGE"]
depth_model: "1PX_DRAFTING_GRID"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "2 (PRECISION LINE DRAW)"
typography:
  display: "'Chakra Petch', system-ui, sans-serif"
  body: "'IBM Plex Mono', ui-monospace, monospace"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Barlow Condensed', system-ui, sans-serif"
  body: "'Overpass', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#0B192E"
  surface-panel: "#102442"
  surface-hover: "#173259"
  ink-primary: "#E0F2FE"
  ink-muted: "#9ACCF2"
  brand-accent: "#38BDF8"
  brand-accent-text: "#071426"
  border-subtle: "#285687"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 55: Architectural Blueprint and Draft



## Overview
Emulates physical cyanotype architectural blueprints. Features millimeter coordinate overlays, isometric drawing axes, dashed dimension callout lines, and engineering title blocks in the corner of sections.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
