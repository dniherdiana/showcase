---
id: "06"
name: "Organic Craft and Warm Living"
archetype: "ORGANIC_STAGGERED"
feeling: "Warm, Artisanal, Grounded, Tactile, Inviting"
brand_suitability: ["Specialty Coffee", "F&B Hospitality", "Artisan Goods", "Wellness Studio"]
hero_topology: "ORGANIC_OVERLAP_BLEED"
hero_topology_pool: ["ORGANIC_OVERLAP_BLEED", "CRAFT_WORKBENCH_STAGGER", "WARM_STORY_RAIL"]
depth_model: "WARM_DIFFUSED_ELEVATION"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "24px"
  button: "9999px"
motion_intensity: "3 (SOFT ORGANIC EASE)"
typography:
  display: "'Fraunces', Georgia, serif"
  body: "'Mulish', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Young Serif', Georgia, serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'Courier Prime', ui-monospace, monospace"
colors:
  surface-ground: "#FAF8F5"
  surface-panel: "#FFFFFF"
  surface-hover: "#F0ECE4"
  ink-primary: "#1C2A23"
  ink-muted: "#4A574D"
  brand-accent: "#B24C27"
  brand-accent-text: "#FAF8F5"
  border-subtle: "#DFD8CC"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 06: Organic Craft and Warm Living

## A. PRESET IDENTITY

**Archetype:** `ORGANIC CRAFT / NATURAL RHYTHM`

### Spatial Grammar
Soft offsets, overlapping media, curved boundaries, and irregular but intentional spacing.

### Visual Rhythm
Flowing and tactile; avoid mechanically repeating equal blocks.

### Composition Grammar
Let imagery and curved forms interrupt the grid. Alignment can breathe rather than remain rigid.

### Typography Behavior
Friendly geometric display with comfortable line-height; typography should feel human rather than institutional.

### Image Behavior
Material, people, food, interiors, and process photography are primary evidence.

### Component Behavior
Soft containers may group related content, but not every section becomes a card.

### Motion Character
Slow, organic movement; gentle reveal or drift only.

### Preset-Specific Anti-Slop
Do not impose rigid symmetrical grids, hard borders, or cold corporate spacing.

### Distinctiveness Test
In grayscale, curved media, overlap, and irregular rhythm must remain obvious.

## Overview
Organic system inspired by nature, earth, and tactile materials. Uses a warm cream canvas (`#FAF8F5`), sage green panels (`#E8EFE9`), and terracotta accents (`#D96B43`). The visual rhythm flows freely through wide rounded corners (24px radius) and staggered photo arrangements overlapping softly.

## Composition
* **Hero First Screen:** Warm headline on the top left, alongside soft-contoured landscape/interior photos on the right protruding outside the container bounds (*negative-margin overlap*) to the section below.
* **Services Staggered Grid:** Alternating up-and-down service cards (offset masonry), each white-backed with very soft natural shadows.
* **Proof & Testimonial:** 1 large warm italicized quote inside a 24px radius sage green container.

## Graphics & Depth
* **Soft Natural Shadows:**
  * L1: `0 8px 24px rgba(28, 42, 35, 0.06)`
  * L2: `0 16px 40px rgba(28, 42, 35, 0.1)`
* **Philosophy:** Diffused warm shadows like natural sunlight reflections on paper.

## Guardrails
* FORBIDDEN to use 0px sharp corners or thick black borders.
* FORBIDDEN to use cool bluish-gray colors.
* FORBIDDEN to create rigid symmetrical card arrangements.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
