---
id: "09"
name: "Commerce Dark Theatre"
archetype: "THEATRE_SPOTLIGHT"
feeling: "Dramatic, Flagship, Luminous, Confident, Retail-Scale"
brand_suitability: ["Premium E-Commerce", "Flagship Retail", "Live Events", "Consumer Tech"]
hero_topology: "SPOTLIGHT_CENTER_STAGE"
hero_topology_pool: ["SPOTLIGHT_CENTER_STAGE", "KEYNOTE_PRODUCT_SPLIT", "CURATED_SHOWCASE_DECK"]
depth_model: "RADIAL_SPOTLIGHT_HAIRLINE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "3 (THEATRICAL SPOTLIGHT REVEAL)"
typography:
  display: "'Clash Display', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Ranade', system-ui, sans-serif"
  body: "'Figtree', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#02090A"
  surface-panel: "#0D211C"
  surface-hover: "#15322B"
  ink-primary: "#FFFFFF"
  ink-muted: "#A6BAB5"
  brand-accent: "#36F4A4"
  brand-accent-text: "#02090A"
  border-subtle: "#1E4037"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 09: Commerce Dark Theatre

## A. PRESET IDENTITY

**Archetype:** `CINEMATIC THEATRE / PRODUCT REVEAL`

### Spatial Grammar
Large dark fields with spotlighted focal zones; content enters as staged scenes.

### Visual Rhythm
Slow scene-to-scene progression with substantial vertical breathing room.

### Composition Grammar
Treat each major section like a presentation stage. One focal message or object per scene.

### Typography Behavior
Featherlight monumental display type; weight contrast is more important than decorative effects.

### Image Behavior
Product renders, demonstrations, and controlled atmosphere are preferred.

### Component Behavior
Large stage surfaces rather than repeated cards.

### Motion Character
Slow reveal, camera-like movement, or subtle spotlight transitions; never constant motion.

### Preset-Specific Anti-Slop
Do not flatten the theatre into ordinary dark cards or neon dashboards.

### Distinctiveness Test
Without color, the staged focal zones and scene sequencing must remain recognizable.

## Overview
Dark theatrical system inspired by digital product launch stages (*keynote stage*). Grounded on a deep moss green dark canvas (`#02090A` $
ightarrow$ `#102620`). Headlines use monumental giant 80px size but with a featherlight weight (weight 300) illuminated by a soft gradient spotlight from behind.

## Composition
* **Hero First Screen:** Pitch black canvas with an 80px featherlight white headline, illuminated by a soft green-teal radial gradient spotlight behind the text, along with a pair of white pill buttons and outlines.
* **Keynote Slide Bands:** Each feature/service is presented like a single presentation slide with wide vertical spacing (72px - 96px), architectural screenshots in dark fine-framed containers, and neon green accents `#36F4A4` on data figures.
* **Stats Section:** Giant 80px thick-weight metric figures glowing in contrast above the dark canvas.

## Graphics & Depth
* **Theatre Spotlight Gradient:** `radial-gradient(circle at 50% 30%, rgba(16, 38, 32, 0.8) 0%, rgba(2, 9, 10, 0) 70%)`.
* **Card Glow:** `box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)`.

## Guardrails
* FORBIDDEN to use thick font weights (>400) on monumental hero headlines.
* FORBIDDEN to overuse neon green colors (only for focus accents and hover).
* FORBIDDEN to insert bright white sections in the middle of this dark theatrical page.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
