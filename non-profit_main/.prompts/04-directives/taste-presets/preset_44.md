---
id: "44"
name: "Pop-Culture Editorial Maximalism"
archetype: "POP_MAXIMALISM"
feeling: "Explosive, Tactile, Unapologetic, Joyful, FMCG-Vibrant"
brand_suitability: ["Subscription Box", "Youth E-Commerce", "Book Club", "Beverage & FMCG"]
hero_topology: "DIAGONAL_MAXIMALIST_STAGE"
hero_topology_pool: ["DIAGONAL_MAXIMALIST_STAGE", "STICKER_BOMB_SHOWCASE", "MARQUEE_PRODUCT_BENTO"]
depth_model: "HEAVY_OFFSET_POP_SHADOW"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "24px"
  button: "9999px"
motion_intensity: "4 (SNAP POP & MARQUEE)"
typography:
  display: "'Anton', system-ui, sans-serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Bricolage Grotesque', system-ui, sans-serif"
  body: "'Rubik', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
colors:
  surface-ground: "oklch(88% 0.15 92)"
  surface-panel: "oklch(98% 0.005 250)"
  surface-hover: "oklch(93% 0.06 92)"
  ink-primary: "oklch(14% 0.03 250)"
  ink-muted: "oklch(36% 0.04 250)"
  brand-accent: "oklch(44% 0.16 230)"
  brand-accent-text: "oklch(99% 0 0)"
  border-subtle: "oklch(18% 0.04 250)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 44: Pop-Culture Editorial Maximalism



## Overview
Design DNA that feels like a cult indie magazine printed on bubblegum. Not a single pixel is boring. Created with the principles of color-blocking and giant typography. Ground Truth reference: Aardvark Book Club.

## Composition & Graphic Rules
* **Floating Spatial Overflow:** Objects (such as 3D books/products) are not placed inside neat boxes, but are positioned absolute/floating penetrating the section borders between colors (Spatial Overlap).
* **Section Color Shifts:** Sections must not be only white. Backgrounds must alternate dramatically (Yellow -> White -> Cyan -> Magenta -> Yellow).
* **Giant Bold Diagonals:** Hero typography uses extremely large Extra Bold Sans fonts (`text-6xl`), slanted (italic/diagonal), with `leading-none`.
* **Thick Outlines:** Every card or pill button must have a solid black `border-2` or `border-3`, complemented by a hard shadow `shadow-[4px_4px_0px_#000]`.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
