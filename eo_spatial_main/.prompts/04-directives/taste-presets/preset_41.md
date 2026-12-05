---
id: "41"
name: "Heritage Print Monograph"
archetype: "PRINT_MONOGRAPH"
feeling: "Intellectual, Classic, Literary, Authoritative, Bookish"
brand_suitability: ["Publishing Houses", "Think Tanks", "Legal Firms", "Architectural Monographs"]
hero_topology: "SPLIT_EDITORIAL_FOLIO"
hero_topology_pool: ["SPLIT_EDITORIAL_FOLIO", "BOOK_SPREAD_COLUMNS", "MONOGRAPH_PLATE_COVER"]
depth_model: "PRINT_RULE_FLAT"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "1 (PAGE-TURN RESTRAINT)"
typography:
  display: "'Lora', Georgia, serif"
  body: "'PT Serif', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Vollkorn', Georgia, serif"
  body: "'Spectral', Georgia, serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(96% 0.012 95)"
  surface-panel: "oklch(91% 0.018 95)"
  surface-hover: "oklch(87% 0.022 95)"
  ink-primary: "oklch(16% 0.015 260)"
  ink-muted: "oklch(42% 0.015 260)"
  brand-accent: "oklch(22% 0.03 260)"
  brand-accent-text: "oklch(97% 0.008 95)"
  border-subtle: "oklch(76% 0.018 95)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 41: Heritage Print Monograph



## Overview
Transfers the layout structure of vintage print magazines into the DOM. Utilizes an 8/4 asymmetric column structure. The 4-span column is not filled with giant images, but rather functions as marginalia (margin footnotes), citation references, or sub-chapter navigation.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
