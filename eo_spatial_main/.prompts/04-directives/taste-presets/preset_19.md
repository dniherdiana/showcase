---
id: "19"
name: "Web3 Holographic Cyberpunk"
archetype: "HOLOGRAPHIC_ORBITAL_HUD"
feeling: "Futuristic, Orbital, Electric, Protocol-Native, Nocturnal"
brand_suitability: ["Web3 Protocol", "Gaming Ecosystem", "Aerospace Tech", "AI Research Labs"]
hero_topology: "HUD_HOLOGRAPHIC_STAGE"
hero_topology_pool: ["HUD_HOLOGRAPHIC_STAGE", "COSMIC_NEBULA_HORIZON", "ORBITAL_PROTOCOL_SPLIT"]
depth_model: "CHROMATIC_AURA_HAIRLINE"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "16px"
  button: "9999px"
motion_intensity: "4 (ORBITAL DRIFT & HUD REVEAL)"
typography:
  display: "'Unbounded', system-ui, sans-serif"
  body: "'Space Mono', ui-monospace, monospace"
  mono: "'Syne Mono', ui-monospace, monospace"
typography_alt:
  display: "'Orbitron', system-ui, sans-serif"
  body: "'Exo 2', system-ui, sans-serif"
  mono: "'Share Tech Mono', ui-monospace, monospace"
colors:
  surface-ground: "#05030B"
  surface-panel: "#0F0B1A"
  surface-hover: "#181229"
  ink-primary: "#F8F5FF"
  ink-muted: "#B5A8CF"
  brand-accent: "#FF4DA6"
  brand-accent-text: "#05030B"
  border-subtle: "#2E224A"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 19: Web3 Holographic Cyberpunk

## A. PRESET IDENTITY

**Archetype:** `HOLOGRAPHIC CYBERPUNK / NEON LAYERING`

### Spatial Grammar
Dark space with translucent layers, luminous edges, and depth through glow.

### Visual Rhythm
Pulsed and reactive, with high-energy focal moments.

### Composition Grammar
Layered interface surfaces may overlap; visual hierarchy is controlled by luminance and glow.

### Typography Behavior
Mono display reinforces machine/cyber identity.

### Image Behavior
Digital worlds, gaming visuals, abstract 3D, and technical environments.

### Component Behavior
Glass panels, neon controls, holographic frames, system overlays.

### Motion Character
Reactive, ambient, and state-driven; never animate everything simultaneously.

### Preset-Specific Anti-Slop
Do not use rainbow gradients, random holographic objects, or decorative blockchain terminology.

### Distinctiveness Test
Without color, transparency, layering, and luminous hierarchy must still distinguish the preset.

## Overview
Futuristic holographic system with a cyberpunk motif. Combines an obsidian black canvas (`#050508`), semi-transparent panels (`#0D0E15`), and striking dual-color neon gradients (magenta `#FF007A` to cyan `#00F0FF`).

## Composition
* **Hero First Screen:** Space Mono headline featuring neon magenta text accents, set against a backdrop of thin holographic grid lines.
* **Bento Glass Cards:** 3x3 bento panels armed with neon gradient borders that ignite upon hover.
* **Hover Reveal Showcase:** Project grid that exposes neon framing upon cursor interaction.

## Graphics & Depth
* **Neon Glow:** `box-shadow: 0 0 24px rgba(255, 0, 122, 0.3)`.
* **Glass Panel:** `background: rgba(13, 14, 21, 0.7); subtle translucent chrome reserved strictly for floating navigation capsules`.

## Guardrails
* Strictly prohibit white or light gray backgrounds.
* Strictly prohibit classic serif fonts.

## Folded Variant (from Archived Preset 60: Deep Cosmic Nebula Spatial)
- **Topology Option (`COSMIC_NEBULA_HORIZON`):** Deep obsidian void (`#030108`) with constellation coordinate stamps, celestial horizon glow, and violet accent option (`#C084FC` with dark ink `#05030B`) for aerospace, orbital research, and deep-tech narratives.
- **Surface Discipline:** Content panels stay opaque high-contrast dark matte (`#0F0B1A`) framed by crisp 1px borders; avoid blurred glass overlays behind dense reading text.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
