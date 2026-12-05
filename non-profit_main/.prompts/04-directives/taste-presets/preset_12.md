---
id: "12"
name: "Swiss Corporate Precision"
archetype: "REPORT_MATRIX"
feeling: "Authoritative, Audited, Institutional, Rational, Exact"
brand_suitability: ["Banking", "Law Firm", "Management Consulting", "Public Infrastructure"]
hero_topology: "FORMAL_STAT_LEDGER"
hero_topology_pool: ["FORMAL_STAT_LEDGER", "BAUHAUS_SOLID_BLOCK_GRID", "EXECUTIVE_REPORT_INDEX"]
depth_model: "FLAT_HAIRLINE_OR_2PX_BLOCK"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "4px"
  button: "4px"
motion_intensity: "1 (INSTITUTIONAL RESTRAINT)"
typography:
  display: "'Familjen Grotesk', system-ui, sans-serif"
  body: "'Manrope', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Schibsted Grotesk', system-ui, sans-serif"
  body: "'Karla', system-ui, sans-serif"
  mono: "'Red Hat Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F4F7FA"
  surface-panel: "#FFFFFF"
  surface-hover: "#E8EFF6"
  ink-primary: "#0F172A"
  ink-muted: "#475569"
  brand-accent: "#0369A1"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#CBD5E1"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 12: Swiss Corporate Precision

## A. PRESET IDENTITY

**Archetype:** `SWISS CORPORATE / REPORT STRUCTURE`

### Spatial Grammar
Rigid grid, clear axes, strong vertical/horizontal rules, low ornamental variance.

### Visual Rhythm
Stable and systematic; information appears in ordered modules.

### Composition Grammar
Use tables, matrices, columns, and document-like structures when content supports them.

### Typography Behavior
Neutral sans with tabular/mono utility data. Typography establishes hierarchy through scale, not decoration.

### Image Behavior
Evidence-oriented corporate photography; never let imagery overpower operational information.

### Component Behavior
Tables and structured panels are preferred over floating feature cards.

### Motion Character
Near-zero except interaction feedback.

### Preset-Specific Anti-Slop
Do not use arbitrary asymmetric hero layouts, floating cards, or decorative statistics.

### Distinctiveness Test
The grid and information architecture must remain identifiable without color.

## Overview
Swiss corporate precision system engineered to establish high-trust environments. Eliminates unrestrained decorative elements, relying instead on the strict order of a 4-column grid with thin vertical dividers (`divide-x divide-slate-200`) and oversized statistical figures serving as visual anchors.

## Composition
* **Hero First Screen:** The left column houses an assertive formal headline alongside a singular oversized statistic (e.g., 99.2% or 42 Projects); the right column contains crisp corporate photography with a 1px border.
* **Services Matrix:** A contiguous 4-column grid with zero gaps, separated by precise 1px vertical dividers, each module containing functional icons and exact deliverable breakdowns.
* **Portfolio Table:** Immaculately structured multi-column comparison table utilizing tabular figures (`tabular-nums`).

## Graphics & Depth
* **Shadows:** L0 flat, L1 `0 1px 3px rgba(15, 23, 42, 0.06)`.
* **Dividers:** Utilize `border-t border-slate-200` and `divide-x divide-slate-200`.

## Guardrails
* Strictly prohibit chaotic asymmetrical layouts or randomly floating cards.
* Strictly prohibit large rounded corners (maximum radius 4px).
* Strictly prohibit decorative serif fonts.

## Folded Variant (from Archived Preset 17: Pure Swiss Flat Design)
- **Topology Option (`BAUHAUS_SOLID_BLOCK_GRID`):** Zero-gap contiguous solid-color modular blocks separated by crisp 2px borders (`rounded: 0px`, zero shadows, zero gradients). Ideal for public infrastructure, government portals, and institutional data directories.
- **Visual Discipline:** Oversized headline anchored inside a 2px lined block; monochrome data tables with tabular numerals replace floating cards.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
