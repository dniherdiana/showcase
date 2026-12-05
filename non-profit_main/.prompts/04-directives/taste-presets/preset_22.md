---
id: "22"
name: "Corporate Executive Authority"
archetype: "AUTHORITY_MATRIX"
feeling: "Dignified, Boardroom, Steadfast, Institutional, Trustworthy"
brand_suitability: ["Corporate Holding", "M&A Advisory", "Enterprise Consulting", "Maritime & Energy"]
hero_topology: "LEADER_LEFT_PORTRAIT"
hero_topology_pool: ["LEADER_LEFT_PORTRAIT", "BOARDROOM_RULE_INDEX", "EXECUTIVE_BRIEF_SPLIT"]
depth_model: "FORMAL_HAIRLINE_RULE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "4px"
  button: "4px"
motion_intensity: "1 (DIGNIFIED REVEAL)"
typography:
  display: "'Merriweather', Georgia, serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'STIX Two Text', Georgia, serif"
  body: "'Public Sans', system-ui, sans-serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
colors:
  surface-ground: "#F8FAFC"
  surface-panel: "#FFFFFF"
  surface-hover: "#EEF2F7"
  ink-primary: "#0F172A"
  ink-muted: "#334155"
  brand-accent: "#1E40AF"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#CBD5E1"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 22: Corporate Executive Authority

## A. PRESET IDENTITY

**Archetype:** `EXECUTIVE AUTHORITY / INSTITUTIONAL DOCUMENT`

### Spatial Grammar
Stable axes, formal columns, restrained asymmetry, clear executive hierarchy.

### Visual Rhythm
Measured and deliberate; information appears as evidence, capability, and governance.

### Composition Grammar
Use institutional dividers, summary sheets, credentials, operational proof, and controlled photography.

### Typography Behavior
Merriweather establishes authority; sans supports operational scanning.

### Image Behavior
Facilities, leadership, fleet, infrastructure, operations, and credible environments.

### Component Behavior
Formal panels, summary tables, evidence blocks, and restrained CTA controls.

### Motion Character
Functional only; no playful motion.

### Preset-Specific Anti-Slop
Do not make the page look like a generic SaaS dashboard or startup pitch deck.

### Distinctiveness Test
In grayscale, formal typography, institutional dividers, and document-like hierarchy must remain distinctive.

## Overview
A highly authoritative formal corporate system (*executive authority*). Utilizes sturdy Merriweather serif typography and thick 3px blue divider lines at the top of every card panel.

## Composition
* **Hero First Screen:** Formal Merriweather headlines with a thick blue accent line above the title, accompanied by a professional photo on the right side.
* **Services Grid:** 4-column grid of white cards with a dark blue 3px top border, focusing on achievement metric data.
* **Executive Summary:** Formal summary sheet with a neat multi-column structure.

## Graphics & Depth
* **Thick Top Divider:** `border-top: 3px solid #1E40AF`.
* **Shadows:** Flat L0, L1 `0 1px 3px rgba(15, 23, 42, 0.08)`.

## Guardrails
* Do not use playful or rounded fonts.
* Do not use wide rounded corners.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
