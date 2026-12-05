---
id: "15"
name: "Ultra-Modern Fluid Minimalist"
archetype: "SIDEBAR_MATRIX"
feeling: "Fluid, Swiss-Modern, Studio-Grade, Crisp, Coordinate-Driven"
brand_suitability: ["Design Agency", "Modern SaaS", "Creative Tech", "Product Studio"]
hero_topology: "ASYM_8_4_META"
hero_topology_pool: ["ASYM_8_4_META", "COORDINATE_RAIL_SPLIT", "CLEAN_TYPO_LEDGER"]
depth_model: "HAIRLINE_META_RAIL"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "3 (FLUID STUDIO TRANSITIONS)"
typography:
  display: "'Cabinet Grotesk', system-ui, sans-serif"
  body: "'Figtree', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
typography_alt:
  display: "'Satoshi', system-ui, sans-serif"
  body: "'Be Vietnam Pro', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FFFFFF"
  surface-panel: "#F8FAFC"
  surface-hover: "#EEF2F6"
  ink-primary: "#111827"
  ink-muted: "#4B5563"
  brand-accent: "#1D4ED8"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#E2E8F0"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 15: Ultra-Modern Fluid Minimalist

## A. PRESET IDENTITY

**Archetype:** `FLUID GRID / CREATIVE SYSTEM`

### Spatial Grammar
12-column system with persistent relationships, but composition can shift within the grid.

### Visual Rhythm
Content-led; metadata and narrative maintain separate lanes.

### Composition Grammar
Use the grid as an invisible coordinate system rather than a visible template.

### Typography Behavior
Strong geometric display with concise metadata.

### Image Behavior
Projects, process, and visual artifacts can occupy variable grid spans.

### Component Behavior
Sidebar metadata, filters, project modules, and modular content blocks.

### Motion Character
Sticky relationships and scroll-linked context are more important than decorative animation.

### Preset-Specific Anti-Slop
Do not blindly force 8/4 everywhere when the content needs another relationship.

### Distinctiveness Test
The underlying grid logic must be apparent even when the exact column ratios change.

## Overview
Consistent and fluid 12-column grid system. Its defining characteristic is a rigidly stable layout division across all pages: 8 columns dedicated to core narrative content and 4 columns allocated for a sticky, scrolling metadata/statistics sidebar.

## Composition
* **Hero First Screen:** Asymmetrical 12-column grid (8 columns for headline + CTA, 4 columns for technical metadata and coordinates).
* **Services Breakdown:** Scope content spans the 8-column lane, while the 4-column lane surfaces duration summaries and deliverables.
* **Portfolio Filter Stream:** Projects stream through the main 8-column lane, with interactive category filters residing in the 4-column sidebar.

## Graphics & Depth
* **Shadows:** L0 flat, L1 `0 1px 2px rgba(0, 0, 0, 0.04)` combined with a subtle 1px border.
* **Depth:** Engineered via the kinetic motion of the sticky metadata sidebar against the primary scrolling content.

## Guardrails
* Strictly prohibit violating the 8/4 grid pattern that forms the core identity of this preset.
* Strictly prohibit heavy dramatic shadows or large border-radii.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
