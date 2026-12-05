---
id: "08"
name: "Athletic High-Impact Monochrome"
archetype: "MONOCHROME_PUNCH"
feeling: "Explosive, Kinetic, Stark, Uncompromising, Athletic"
brand_suitability: ["Sports Brand", "Streetwear", "Performance Gym", "Active Apparel"]
hero_topology: "MEDIA_FULLBLEED_CAPS"
hero_topology_pool: ["MEDIA_FULLBLEED_CAPS", "SPLIT_ACTION_POSTER", "STADIUM_TICKER_STAGE"]
depth_model: "ZERO_SHADOW_MONOCHROME"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "4 (SHARP ATHLETIC CUTS)"
typography:
  display: "'Oswald', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
typography_alt:
  display: "'Big Shoulders Display', system-ui, sans-serif"
  body: "'Overpass', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F5F5F5"
  surface-panel: "#FFFFFF"
  surface-hover: "#E5E5E5"
  ink-primary: "#111111"
  ink-muted: "#4A4A4A"
  brand-accent: "#111111"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#D4D4D4"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 08: Athletic High-Impact Monochrome

## A. PRESET IDENTITY

**Archetype:** `ATHLETIC IMPACT / MEDIA DOMINANCE`

### Spatial Grammar
Full-bleed media, compressed spacing, strong horizontal/diagonal energy, large type anchored to imagery.

### Visual Rhythm
Fast, punchy, campaign-like.

### Composition Grammar
Photography and typography can occupy the same plane. Text may overlap media when contrast remains accessible.

### Typography Behavior
Condensed uppercase display is a major visual shape, not just a heading.

### Image Behavior
Action, movement, body, product-in-use, and high-energy photography are primary.

### Component Behavior
Minimal UI chrome; buttons and labels should remain subordinate to the campaign image.

### Motion Character
Quick entrance, hover, or media transitions; avoid slow luxury motion.

### Preset-Specific Anti-Slop
Do not dilute the athletic identity with soft cards, pastel surfaces, or dense SaaS modules.

### Distinctiveness Test
Grayscale should still reveal media dominance, condensed type, and campaign rhythm.

## Overview
Massive weight and high-energy athletic system. Relies on giant uppercase condensed headlines (ultra-tight 0.90 line-height) overlaying *full-bleed edge-to-edge* action photos. The entire interface is pure monochrome (`#111111`), letting color originate 100% from photographic content.

## Composition
* **Hero First Screen:** High-resolution *full-bleed edge-to-edge* photo without border-radius with a thin black gradient overlay at the bottom, overlaid by an 80px/96px uppercase headline and solid black pill buttons.
* **Dense Media Grid:** Dense photo card grid with tight gaps (4px - 8px) in 16:9 or 1:1 square ratio without rounded corners, with 14px uppercase category text.
* **Statement Promo Band:** Solid black banner stretching across the screen with large uppercase declarative text.

## Graphics & Depth
* **Shadows:** Zero shadow across the entire page.
* **Depth:** Created purely from the stark contrast of monochrome UI elements against saturated color photos.

## Guardrails
* FORBIDDEN to use border-radius on photos or showcase containers (must be 0px).
* FORBIDDEN to use accent colors outside monochrome black/white.
* FORBIDDEN to use lowercase letters on hero display headlines.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
