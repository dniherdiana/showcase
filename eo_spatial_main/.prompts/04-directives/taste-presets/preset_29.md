---
id: "29"
name: "Organic Modern"
archetype: "BOTANICAL_MASK"
feeling: "Fresh, Botanical, Fluid, Natural, Restorative"
brand_suitability: ["Skincare", "Organic Food", "Eco Brands", "Botanical Architecture", "Parks & Daycare"]
hero_topology: "BOTANICAL_MASK_BLEED"
hero_topology_pool: ["BOTANICAL_MASK_BLEED", "ILLUSTRATED_ORGANIC_BLOB_MASK", "SOFT_CANOPY_SPLIT"]
depth_model: "FLAT_CURVED_MASK"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "3 (ORGANIC CONTOUR DRIFT)"
typography:
  display: "'Outfit', system-ui, sans-serif"
  body: "'Quicksand', system-ui, sans-serif"
  mono: "'Red Hat Mono', ui-monospace, monospace"
typography_alt:
  display: "'Epilogue', system-ui, sans-serif"
  body: "'Lexend', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F3F2EC"
  surface-panel: "#E6ECE4"
  surface-hover: "#DAE4D7"
  ink-primary: "#1C241B"
  ink-muted: "#475446"
  brand-accent: "#2D5E3E"
  brand-accent-text: "#F3F2EC"
  border-subtle: "#C7D3C4"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 29: Organic Modern

## A. PRESET IDENTITY

**Archetype:** `ORGANIC MODERN / FLOWING ENVIRONMENT`

### Spatial Grammar
Curved masks, flowing edges, overlaps, and content that can bleed into neighboring regions.

### Visual Rhythm
Natural and continuous.

### Composition Grammar
Images and text should feel connected to the environment rather than boxed into modules.

### Typography Behavior
Modern geometric sans balances organic imagery.

### Image Behavior
Botanical, architecture, landscape, material, and natural-light photography.

### Component Behavior
Curved media, open text blocks, soft containers where necessary.

### Motion Character
Slow, fluid, natural movement.

### Preset-Specific Anti-Slop
Do not combine organic forms with rigid corporate cards or excessive rectangular framing.

### Distinctiveness Test
Without color, flowing masks and edge bleeding must remain identifiable.

## Overview
Modern organic cardless system. Rejects rigid boxes and replaces them with organic curved masked photos (*blob mask*) that bleed to the edges of the screen.

## Composition
* **Hero First Screen:** Large photo with an organic curved mask bleeding into the right side of the viewport.
* **Fluid Flow Services:** Free-flowing text interspersed with organically contoured photos without card boxes.
* **Fluid Portfolio:** Photo gallery with a dynamic variety of curved mask shapes.

## Graphics & Depth
* **Blob Mask:** `clip-path` organik berkontur alami.
* **Shadow:** `0 4px 20px rgba(0, 0, 0, 0.06)`.

## Guardrails
* Do not use rigid rectangular card boxes.

## Folded Variant (from Archived Preset 71: Organic Blob)
- **Topology Option (`ILLUSTRATED_ORGANIC_BLOB_MASK`):** Playful organic SVG or CSS `border-radius: 40% 60% 70% 30%` image masks over flat solid color blocks (zero shadows, `rounded-2xl` friendly cards) suited for eco-friendly family brands, health food catalogs, and parks.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
