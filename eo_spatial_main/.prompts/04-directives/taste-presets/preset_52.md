---
id: "52"
name: "Mediterranean Terracotta"
archetype: "SUN_BAKED_TERRACOTTA"
feeling: "Sun-Warmed, Earthy, Coastal, Sculpted, Artisanal"
brand_suitability: ["Boutique Hospitality", "Artisan Ceramics", "Natural Wine", "Mediterranean Dining"]
hero_topology: "SUN_BAKED_ARCH_GALLERY"
hero_topology_pool: ["SUN_BAKED_ARCH_GALLERY", "TERRACOTTA_COURTYARD_SPLIT", "VINEYARD_FOLIO_BAND"]
depth_model: "WARM_BAKED_HAIRLINE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "2 (WARM UNHURRIED REVEAL)"
typography:
  display: "'Yeseva One', Georgia, serif"
  body: "'Karla', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Unna', Georgia, serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#FAF5EC"
  surface-panel: "#F1E8DA"
  surface-hover: "#E7DAC7"
  ink-primary: "#261C15"
  ink-muted: "#5C4A3D"
  brand-accent: "#A6360A"
  brand-accent-text: "#FAF5EC"
  border-subtle: "#D8C2AE"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 52: Mediterranean Terracotta



## Overview
Warm, tactile artisan Mediterranean luxury. Replaces cold tech dark modes with rich sun-baked earthenware, lime-washed limestone plaster, and golden hour lighting. Designed for natural wine makers, luxury ceramic studios, and boutique Aegean villas.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
