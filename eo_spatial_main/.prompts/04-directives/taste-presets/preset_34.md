---
id: "34"
name: "Immersive Audio Compact"
archetype: "COMPACT_MEDIA_APP"
feeling: "Sonic, Punchy, Compact, Energetic, Cover-Led"
brand_suitability: ["Music & Audio Apps", "Podcast Networks", "Entertainment", "Creator Platforms"]
hero_topology: "COMPACT_COVER_STAGE"
hero_topology_pool: ["COMPACT_COVER_STAGE", "ALBUM_SHELF_SPLIT", "TRACKLIST_MEDIA_RAIL"]
depth_model: "DARK_SURFACE_STEPS"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "3 (RHYTHMIC MEDIA HOVER)"
typography:
  display: "'Red Hat Display', system-ui, sans-serif"
  body: "'Red Hat Text', system-ui, sans-serif"
  mono: "'Red Hat Mono', ui-monospace, monospace"
typography_alt:
  display: "'Cabinet Grotesk', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "#121212"
  surface-panel: "#1C1C1C"
  surface-hover: "#282828"
  ink-primary: "#FFFFFF"
  ink-muted: "#B3B3B3"
  brand-accent: "#1ED760"
  brand-accent-text: "#0A0A0A"
  border-subtle: "#303030"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 34: Immersive Audio Compact

## A. PRESET IDENTITY

**Archetype:** `COMPACT MEDIA APP / BROWSING DENSITY`

### Spatial Grammar
Dense dark surface hierarchy, compact rows, media grids, and clear active states.

### Visual Rhythm
Browse → play/open → continue.

### Composition Grammar
Media thumbnails and lists carry most of the visual load; typography remains compact.

### Typography Behavior
Compact sans; hierarchy comes from size, weight, and luminance rather than giant type.

### Image Behavior
Cover art/media is the main color source.

### Component Behavior
Media cards, rows, controls, active states, compact navigation.

### Motion Character
Hover lightening, play-state transitions, and immediate feedback.

### Preset-Specific Anti-Slop
Do not apply giant marketing heroes or spacious editorial sections to a compact media product.

### Distinctiveness Test
Even in grayscale, dense browsing, media thumbnails, and active-state hierarchy must remain obvious.

## Overview
A dark compact application system (*compact dark app*). Rejects giant headlines in favor of highly functional, compact typography (28px). The entire canvas is achromatic black (`#121212`), allowing visual color to radiate entirely from media cover art photography, utilizing vibrant neon green (`#1ED760`) accents for active states and play buttons.

## Composition
* **Hero First Screen:** Centered compact headline featuring large-dimension album/project cover art as the primary color source.
* **Dense Media Cards:** A dense grid of borderless `#181818` cards that emit a lightening hover transition (`#282828`).
* **Track-List Timeline:** Timeline rows featuring gray hairline dividers and active status badges.

## Graphics & Depth
* **Hover Lightening Transition:** Card background transitions from `#181818` to `#282828` on hover.
* **Shadows:** Deep solid shadows `rgba(0, 0, 0, 0.4) 0 8px 24px`.

## Guardrails
* Do not use giant headlines exceeding 36px in the Hero section.
* Do not apply physical borders on primary cards (hover lightening is mandatory).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
