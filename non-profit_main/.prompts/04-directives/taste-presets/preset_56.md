---
id: "56"
name: "Artisan Tailored Stitch"
archetype: "TAILORED_STITCH"
feeling: "Bespoke, Leather-Craft, Heritage, Tactile, Atelier"
brand_suitability: ["Bespoke Tailoring", "Leather Goods", "Heritage Craft", "Luxury Workshops"]
hero_topology: "STITCH_LINE_ATELIER"
hero_topology_pool: ["STITCH_LINE_ATELIER", "PATTERN_CUT_SPLIT", "WORKSHOP_SWATCH_LEDGER"]
depth_model: "DASHED_STITCH_BORDER"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "4px"
  button: "9999px"
motion_intensity: "2 (MEASURED CRAFT REVEAL)"
typography:
  display: "'Cormorant Garamond', Georgia, serif"
  body: "'Source Serif 4', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Playfair Display', Georgia, serif"
  body: "'Karla', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#181512"
  surface-panel: "#231E19"
  surface-hover: "#2E2720"
  ink-primary: "#FEF3C7"
  ink-muted: "#CFC099"
  brand-accent: "#F59E0B"
  brand-accent-text: "#181512"
  border-subtle: "#59472B"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 56: Artisan Tailored Stitch



## Overview
Inspired by bespoke hand-tailored suiting and heritage leathercraft. Cards and section dividers feature delicate dashed needle stitches, fabric swatch preview cards, and measuring tape scale increments.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
