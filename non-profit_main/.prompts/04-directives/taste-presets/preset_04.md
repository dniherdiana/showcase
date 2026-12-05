---
id: "04"
name: "Modern Issue Trackers Dark Precision"
archetype: "LUMINANCE_STACK"
feeling: "Focused, Fast, Nocturnal, High-Craft, Technical"
brand_suitability: ["Productivity Tools", "Developer Software", "Dark-Mode SaaS", "Engineering Teams"]
hero_topology: "LUMINANCE_LEDGER_SPLIT"
hero_topology_pool: ["LUMINANCE_LEDGER_SPLIT", "ISSUE_QUEUE_STAGE", "KEYBOARD_FIRST_HERO_RAIL"]
depth_model: "LUMINANCE_STEP_HAIRLINE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "2 (SNAPPY FUNCTIONAL TRANSITIONS)"
typography:
  display: "'Satoshi', system-ui, sans-serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Onest', system-ui, sans-serif"
  body: "'Figtree', system-ui, sans-serif"
  mono: "'Fira Code', ui-monospace, monospace"
colors:
  surface-ground: "#08090A"
  surface-panel: "#111214"
  surface-hover: "#1A1C1F"
  ink-primary: "#F7F8F8"
  ink-muted: "#9BA1AA"
  brand-accent: "#7C86F2"
  brand-accent-text: "#08090A"
  border-subtle: "#26292E"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 04: Modern Issue Trackers Dark Precision

## A. PRESET IDENTITY

**Archetype:** `DARK WORKSPACE / LUMINANCE STACK`

### Spatial Grammar
Nested dark surfaces create depth instead of conventional shadows. Compact horizontal structures are favored.

### Visual Rhythm
Dense functional zones separated by small luminance changes.

### Composition Grammar
Interface-like composition: surface → panel → elevated state. Avoid large decorative empty stages.

### Typography Behavior
Neutral sans for hierarchy; mono for identifiers, commands, and technical metadata.

### Image Behavior
Product interface and workflow evidence dominate; decorative photography is secondary.

### Component Behavior
Panels, rows, states, and compact controls are more important than marketing cards.

### Motion Character
Hover/state feedback and focused transitions; no cinematic movement.

### Preset-Specific Anti-Slop
Do not add bright gradients, oversized marketing bands, or decorative glass cards.

### Distinctiveness Test
In grayscale, luminance stepping and workspace density must still distinguish the preset.

## Overview
Measured dark interface system. Eliminates conventional drop-shadows (no black drop-shadows on dark backgrounds). Elevation is entirely determined by **Luminance Stepping** (increasing background surface brightness) framed by semi-transparent borders `rgba(255,255,255,0.08)`.

## Composition
* **Hero First Screen:** Pitch black canvas (`#08090A`) with a 56px weight-500 headline, transparent indigo action buttons, and application/architecture screenshots framed by thin glass borders.
* **Feature Grid:** Stepped dark panels (`#0F1011` $
ightarrow$ `#191A1B`), bright gray description text `#D0D6E0`, and static green status indicator dots (`#27A644`).
* **Workflow & Data Rows:** Horizontally lined rows with small monospace numbers and hairline dividers that only illuminate when touched by a cursor hover.

## Graphics & Depth
* **Luminance Stepping:**
  * Base Floor: `#08090A`
  * Panel Surface: `#0F1011` (`rgba(255,255,255,0.03)`)
  * Elevated Hover: `#191A1B` (`rgba(255,255,255,0.06)`)
* **Border:** `1px solid rgba(255, 255, 255, 0.08)`.
* **Accent Glow:** Subtle indigo glow only on focus areas `box-shadow: 0 0 20px rgba(94, 106, 210, 0.15)`.

## Guardrails
* FORBIDDEN to use pure white text `#FFFFFF` (must be `#F7F8F8`).
* FORBIDDEN to use solid black drop shadows to create elevation.
* FORBIDDEN to use striking neon gradients on heading text.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
