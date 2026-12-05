---
id: "07"
name: "Analog Productivity Canvas"
archetype: "ANALOG_WHISPER"
feeling: "Calm, Structured, Tactile, Clear, Paper-Like"
brand_suitability: ["Productivity Apps", "Knowledge Base", "EdTech", "Studio Documentation"]
hero_topology: "DOC_CENTER_CANVAS"
hero_topology_pool: ["DOC_CENTER_CANVAS", "NOTEBOOK_MARGIN_SPLIT", "CHAPTER_INDEX_WORKBENCH"]
depth_model: "WHISPER_HAIRLINE_SHADOW"
layout_symmetry: "QUASI_SYMMETRICAL"
rounded:
  card: "12px"
  button: "9999px"
motion_intensity: "1 (QUIET FUNCTIONAL)"
typography:
  display: "'Newsreader', Georgia, serif"
  body: "'Atkinson Hyperlegible', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Lora', Georgia, serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#FFFFFF"
  surface-panel: "#F6F5F4"
  surface-hover: "#ECEAE7"
  ink-primary: "#2D2C2A"
  ink-muted: "#57534F"
  brand-accent: "#0067C2"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#E2DFDA"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 07: Analog Productivity Canvas

## A. PRESET IDENTITY

**Archetype:** `ANALOG WORKSPACE / INFORMATION QUIET`

### Spatial Grammar
Document-like columns and modest surfaces; hierarchy comes from tonal paper changes.

### Visual Rhythm
Consistent and calm, similar to reading a well-organized workspace.

### Composition Grammar
Content blocks resemble notes, documents, or workspace objects rather than marketing cards.

### Typography Behavior
Highly readable sans hierarchy; utility labels remain subordinate.

### Image Behavior
Diagrams, screenshots, notes, and real working material are more appropriate than cinematic photography.

### Component Behavior
Small utility panels, notes, lists, and document blocks; cards should feel functional.

### Motion Character
Minimal. State changes should be nearly instantaneous.

### Preset-Specific Anti-Slop
Do not make every element a floating rounded card or fake productivity dashboard.

### Distinctiveness Test
The preset should feel like an organized workspace even when color and imagery are removed.

## Overview
Warm analog system with a working paper nuance (*analog workspace*). Uses an alternating rhythm between pure white (`#FFFFFF`) and warm white (`#F6F5F4`). Text uses charcoal-weight warm gray (`#31302E`), and all boundary lines are designed to be extremely subtle (*whisper border* `rgba(0,0,0,0.08)`).

## Composition
* **Hero First Screen:** Clean white canvas with a bold 52px headline, 6px radius blue action buttons, and an architectural illustration/mockup framed by a whisper border.
* **Alternating Sections:** Each section transition alternates backgrounds between `#FFFFFF` and `#F6F5F4` to create natural boundaries without thick lines.
* **Grid Cards:** 2 or 3-column card grid floored on `#F6F5F4` with 12px radius and very thin shadows (almost invisible, but felt).

## Graphics & Depth
* **Whisper Shadow:**
  * L1: `0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)`
  * L2: `0 4px 12px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.03)`
* **Philosophy:** Shadows are "felt, not seen".

## Guardrails
* FORBIDDEN to use cool bluish-gray colors (must have a warm brown/cream undertone).
* FORBIDDEN to use borders thicker than 1px or border opacity > 0.1.
* FORBIDDEN to use solid shadows or colorful gradients.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
