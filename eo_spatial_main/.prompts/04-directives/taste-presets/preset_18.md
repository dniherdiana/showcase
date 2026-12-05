---
id: "18"
name: "Material 3 Expressive"
archetype: "MATERIAL_TONAL_ELEVATION"
feeling: "Tactile, Approachable, Structured, Modern, Expressive"
brand_suitability: ["Consumer Apps", "Community Platforms", "Mobile Utilities", "Health Tech"]
hero_topology: "TONAL_ELEVATION_STAGE"
hero_topology_pool: ["TONAL_ELEVATION_STAGE", "EXPRESSIVE_CAPSULE_SPLIT", "MODULAR_TONAL_DECK"]
depth_model: "TONAL_SURFACE_STEPS"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "28px"
  button: "9999px"
motion_intensity: "3 (SPRING TONAL MORPH)"
typography:
  display: "'Wix Madefor Display', system-ui, sans-serif"
  body: "'Readex Pro', system-ui, sans-serif"
  mono: "'Red Hat Mono', ui-monospace, monospace"
typography_alt:
  display: "'Onest', system-ui, sans-serif"
  body: "'Lexend', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FBFDFA"
  surface-panel: "#EDF2EC"
  surface-hover: "#E1E9E0"
  ink-primary: "#1A1C1A"
  ink-muted: "#424843"
  brand-accent: "#126B4A"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#C7D2C6"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 18: Material 3 Expressive

## A. PRESET IDENTITY

**Archetype:** `MATERIAL TACTILE / ELEVATION HIERARCHY`

### Spatial Grammar
Layered rounded surfaces with explicit physical elevation.

### Visual Rhythm
Stack → elevate → interact → settle.

### Composition Grammar
Surface hierarchy is central. Interactive layers should physically separate from background.

### Typography Behavior
Friendly modern sans; comfortable and app-like.

### Image Behavior
App states, community content, and friendly illustrations.

### Component Behavior
Elevated cards, sheets, chips, floating controls, and material surfaces.

### Motion Character
Physical transitions: lift, settle, expand, and state change.

### Preset-Specific Anti-Slop
Do not combine this with flat Swiss boundaries or sharp industrial geometry.

### Distinctiveness Test
In grayscale, elevation and rounded surface hierarchy must remain visible.

## Overview
Fully upgraded to **Material Design 3 (M3 Expressive)**. Drops heavy static drop shadows in favor of **Tonal Elevation**, introduces the strict 8dp spacing system, and utilizes the Expressive typography scale (Wix Madefor Display + Readex Pro, tracking-adjusted).

## Composition
* **Expressive Layout:** Spacing must be strictly derived from an 8dp scale (8px, 16px, 24px, 32px, 48px). Avoid random arbitrary gaps.
* **Giant Squircles:** Cards default to `28px` (extra-large), with the new Expressive update allowing `32px` or `48px` for massive hero containers.
* **Button Shapes:** Interactive controls must be `full` (9999px / rounded-full).

## Graphics & Depth (Tonal Elevation)
* **RESTING STATES HAVE NO SHADOWS.**
* Depth is communicated via **Tonal Surface Color**, getting lighter/darker based on the container tier:
  * Base: `bg-surface` (`#FBFDFA`)
  * Level 1: `bg-surface-container-low` (`#F3F5F1`)
  * Level 2: `bg-surface-container` (`#EDEFEA`)
  * Level 3: `bg-surface-container-high` (`#E7EAE5`)
* **Shadows (Level 1/2) appear ONLY on hover/focus states.**

## Guardrails
* Strictly prohibit arbitrary rounded corners (must be 4px, 8px, 12px, 16px, 28px, 32px, or 9999px).
* Strictly prohibit resting drop-shadows on cards. Use tonal background shifts instead.
* Use the locked off-blacklist pairing (`Wix Madefor Display` / `Readex Pro` or `typography_alt`). Do not use overly decorative display serifs for this preset.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
