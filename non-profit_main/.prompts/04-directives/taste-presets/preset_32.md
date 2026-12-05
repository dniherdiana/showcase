---
id: "32"
name: "Curated Stay Photography Bazaar"
archetype: "PHOTO_BAZAAR"
feeling: "Visual, Browseable, Welcoming, Trustworthy, Hospitality-First"
brand_suitability: ["Property Listing", "Travel Marketplace", "Curated Stays", "UMKM Catalog"]
hero_topology: "LISTING_BAZAAR_BAR"
hero_topology_pool: ["LISTING_BAZAAR_BAR", "DESTINATION_MOSAIC_HERO", "HOST_STORY_SPLIT"]
depth_model: "SOFT_PHOTO_CARD_HAIRLINE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "20px"
  button: "9999px"
motion_intensity: "2 (INSTANT GALLERY HOVER)"
typography:
  display: "'Figtree', system-ui, sans-serif"
  body: "'Be Vietnam Pro', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Onest', system-ui, sans-serif"
  body: "'Mulish', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FFFFFF"
  surface-panel: "#F7F7F7"
  surface-hover: "#EFEFEF"
  ink-primary: "#222222"
  ink-muted: "#595959"
  brand-accent: "#D11E46"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#DDDDDD"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: conversion-ready grid and clear pricing hierarchy, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Conditional: add restrained Protected GSAP accents on Desktop, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 32: Curated Stay Photography Bazaar

## A. PRESET IDENTITY

**Archetype:** `PHOTO BAZAAR / BROWSING SYSTEM`

### Spatial Grammar
Dense media-first grid with strong browsing lanes and optional horizontal category navigation.

### Visual Rhythm
Browse → inspect → compare → select.

### Composition Grammar
The listing image leads; metadata supports scanning below or beside it.

### Typography Behavior
Compact, highly legible, utility-first.

### Image Behavior
Photography is the main content. Crops should remain consistent enough for comparison.

### Component Behavior
Listing cards, filters, category navigation, price/location metadata.

### Motion Character
Small hover/image interactions; do not distract from browsing.

### Preset-Specific Anti-Slop
Do not invent categories, availability, pricing, or dense grids when inventory is small.

### Distinctiveness Test
Without color, the browsing/listing structure must remain unmistakable.

## Overview
A visual storefront magazine system (*photography bazaar*). Led by a horizontally scrollable pill-shaped category bar, followed by a dense 3 to 4 column photo listing card grid with a 20px radius and a warm 3-layer shadow.

## Composition
* **Hero First Screen:** A centrally aligned action bar with a row of photo listings protruding beneath as tangible visual proof.
* **Category Pill Bar:** A horizontal pill category row (icon + label) that leads directly into the photo grid.
* **Dense Listing Grid:** A dense 3 or 4-column grid of 16:10 ratio photo cards featuring title, location, and tabular pricing below the image.

## Graphics & Depth
* **3-Layer Warm Shadow:** `rgba(0,0,0,0.08) 0 2px 6px, rgba(0,0,0,0.05) 0 6px 16px, rgba(0,0,0,0.08) 0 12px 28px`.

## Guardrails
* Do not create text-only cards (photography must lead in every card).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
