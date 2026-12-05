---
id: "40"
name: "Museum Curatorial Archive"
archetype: "MUSEUM_CURATORIAL_ARCHIVE"
feeling: "Archival, Contemplative, Gallery-Quiet, Refined, Curated"
brand_suitability: ["Art Galleries", "Museums", "Boutique Hospitality", "Fine Dining", "Architecture"]
hero_topology: "ARCHIVE_PORTRAIT_PLINTH"
hero_topology_pool: ["ARCHIVE_PORTRAIT_PLINTH", "WABI_SABI_LEFT_RAIL_SIDEBAR", "CURATORIAL_PLATE_INDEX"]
depth_model: "FLAT_ARCHIVAL_HAIRLINE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "1 (GALLERY STILLNESS)"
typography:
  display: "'Libre Baskerville', Georgia, serif"
  body: "'Atkinson Hyperlegible', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Crimson Pro', Georgia, serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Martian Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(96% 0.018 82)"
  surface-panel: "oklch(99% 0.008 82)"
  surface-hover: "oklch(91% 0.02 82)"
  ink-primary: "oklch(20% 0.02 50)"
  ink-muted: "oklch(44% 0.025 50)"
  brand-accent: "oklch(34% 0.06 42)"
  brand-accent-text: "oklch(98% 0.005 82)"
  border-subtle: "oklch(76% 0.02 80)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 40: Museum Curatorial Archive



## Overview
The scroll speed is forced to be psychologically slow thanks to the exceptionally large vertical whitespace (`py-24` and above). Objects are exhibited like museum artifacts. Serif typography dominates elegantly.

## Folded Variant (from Archived Preset 62: Wabi-Sabi Editorial)
- **Topology Option (`WABI_SABI_LEFT_RAIL_SIDEBAR`):** Persistent left vertical navigation rail separated by a 1px hairline border, paired with left-anchored editorial copy and a dominant right-hand photograph (`rounded: 0px`, zero drop shadows, wide-tracked uppercase metadata).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
