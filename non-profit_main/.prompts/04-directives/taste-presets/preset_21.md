---
id: "21"
name: "Soft Claymorphism 3D"
archetype: "CLAY_3D_TACTILE"
feeling: "Sculpted, Bouncy, Tactile, Friendly, Dimensional"
brand_suitability: ["Casual Gaming", "Mobile Fintech", "Consumer Apps", "Creative Tech"]
hero_topology: "CLAY_EMBOSS_CENTER"
hero_topology_pool: ["CLAY_EMBOSS_CENTER", "DARK_INFLATABLE_SQUIRCLE_STAGE", "TACTILE_FLOATING_DECK"]
depth_model: "DUAL_INSET_CLAY_BEVEL"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "32px"
  button: "9999px"
motion_intensity: "3 (SPRING SQUISH FEEDBACK)"
typography:
  display: "'Fredoka', system-ui, sans-serif"
  body: "'Nunito', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Baloo 2', system-ui, sans-serif"
  body: "'Quicksand', system-ui, sans-serif"
  mono: "'Fira Code', ui-monospace, monospace"
colors:
  surface-ground: "#F3F0FF"
  surface-panel: "#FFFFFF"
  surface-hover: "#E9E5FF"
  ink-primary: "#1E1B4B"
  ink-muted: "#475569"
  brand-accent: "#6D28D9"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#D8D2F8"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 21: Soft Claymorphism 3D

## A. PRESET IDENTITY

**Archetype:** `CLAYMORPHISM / INFLATED PHYSICAL UI`

### Spatial Grammar
Large rounded masses with tactile depth; content sits on or inside inflated forms.

### Visual Rhythm
Soft, buoyant, repetitive physical rhythm.

### Composition Grammar
Controls and content behave like physical objects with thickness.

### Typography Behavior
Friendly rounded display; readable against low-contrast surfaces.

### Image Behavior
Soft illustrations, casual product imagery, friendly app scenes.

### Component Behavior
Inflated buttons, clay cards, bubbles, inset/extruded states.

### Motion Character
Small physical bounce/press behavior.

### Preset-Specific Anti-Slop
Do not introduce sharp borders, flat industrial modules, or high-contrast brutalist geometry.

### Distinctiveness Test
Even without color, the inflated/inset shadow physics must identify the preset.

## Overview
A soft and tactile 3D claymorphism system, making UI elements look as if they are made of soft clay (*inflated clay*). Utilizes a double shadow (inner shadow for material thickness + outer shadow for floating).

## Composition
* **Hero First Screen:** 3D clay panels emerge from a soft purple background (`#F3F0FF`), featuring bouncy physical buttons.
* **Clay Card Grid:** Thick 32px radius cards positioned closely together with a uniform 3D extruded effect.
* **Clay Bubbles:** Bouncy feature bubbles with soft white highlights on the top left corner.

## Graphics & Depth
* **Double Clay Shadow Formula:** `inset -8px -8px 16px rgba(255,255,255,0.6), inset 8px 8px 16px rgba(124,58,237,0.1), 8px 8px 16px rgba(124,58,237,0.15)`.

## Guardrails
* Do not use sharp 1px solid borders.
* Do not use small radii (<24px).
* Do not use solid black colors.

## Folded Variant (from Archived Preset 58: Tactile Inflatable Claymorphism)
- **Dark Polarity Option (`DARK_INFLATABLE_SQUIRCLE_STAGE`):** Switch surface ground to dark obsidian `#0F1015`, panel to `#181924`, primary ink to `#E0E7FF`, and accent to `#818CF8` (dark ink `#0F1015`) using dual directional inner bevel shadows (`24px` to `28px` squircles) for nocturnal consumer apps and 3D creative studios.
- **Surface Discipline:** Solid opaque clay surfaces only; reserve subtle backdrop blur strictly for floating navigation chrome.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
