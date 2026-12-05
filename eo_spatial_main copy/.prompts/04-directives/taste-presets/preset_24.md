---
id: "24"
name: "Heavy Industrial Hardware"
archetype: "HAZARD_STEEL"
feeling: "Rugged, Mechanical, Heavy-Duty, Utilitarian, High-Torque"
brand_suitability: ["Manufacturing", "Heavy Machinery", "Logistics Fleet", "Construction Engineering"]
hero_topology: "HAZARD_STRIPE_BANNER"
hero_topology_pool: ["HAZARD_STRIPE_BANNER", "MACHINERY_SPEC_SPLIT", "STEEL_PLATE_LEDGER"]
depth_model: "THICK_STEEL_BORDER"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "2 (MECHANICAL CLAMP SNAP)"
typography:
  display: "'Oswald', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'Share Tech Mono', ui-monospace, monospace"
typography_alt:
  display: "'Teko', system-ui, sans-serif"
  body: "'Chivo', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#0F172A"
  surface-panel: "#1E293B"
  surface-hover: "#293548"
  ink-primary: "#F8FAFC"
  ink-muted: "#CBD5E1"
  brand-accent: "#FACC15"
  brand-accent-text: "#0F172A"
  border-subtle: "#334155"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 24: Heavy Industrial Hardware

## A. PRESET IDENTITY

**Archetype:** `INDUSTRIAL HARDWARE / SAFETY SYSTEM`

### Spatial Grammar
Rigid horizontal/vertical engineering structure; hard boundaries and technical zones.

### Visual Rhythm
Functional and robust, with occasional hazard emphasis.

### Composition Grammar
Specifications, capacity, dimensions, process, and equipment evidence dominate.

### Typography Behavior
Condensed uppercase is used for industrial authority and labeling.

### Image Behavior
Actual machinery, facilities, construction environments, materials.

### Component Behavior
Specification tables, hard panels, safety markers, technical labels.

### Motion Character
Functional status and mechanical transitions only.

### Preset-Specific Anti-Slop
Do not overuse hazard stripes; they are an emphasis device, not a background texture everywhere.

### Distinctiveness Test
The industrial technical structure must remain obvious without yellow.

## Overview
A rugged and masculine heavy industrial system. Utilizes a dark steel canvas (`#0F172A`), iron panels (`#1E293B`), and hazard yellow accents (`#FACC15`).

## Composition
* **Hero First Screen:** Large uppercase condensed headline set against a diagonal hazard-stripe (yellow-black) line as a visual divider, accompanied by a photo of heavy machinery/steel facade.
* **Technical Spec Grid:** Machine specification grid with thick 2px slate borders and real payload capacity labels.
* **Steel Footer:** Concludes with a dark steel footer featuring a hazard stripe on the top border.

## Graphics & Depth
* **Hazard Global Payment Leaders Pattern:** `repeating-linear-gradient(45deg, #FACC15, #FACC15 10px, #000000 10px, #000000 20px)`.
* **Border:** `2px solid #334155`.

## Guardrails
* Do not use serif fonts or rounded corners (must be strictly sharp 0px).
* Do not use soft pastel colors.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
