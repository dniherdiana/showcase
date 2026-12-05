---
id: "35"
name: "Retro-Futurist Solar-Punk"
archetype: "SOLAR_PUNK_BLUEPRINT"
feeling: "Speculative, Architectural, Poetic, Warm-Paper, Tokyo-Editorial"
brand_suitability: ["AI Conference", "Speculative Design", "Research Think Tank", "Future Tech"]
hero_topology: "VERTICAL_POEM_GRID"
hero_topology_pool: ["VERTICAL_POEM_GRID", "SOLAR_BLUEPRINT_RAIL", "STAMP_SEAL_ASYM_SPLIT"]
depth_model: "1PX_BLUEPRINT_DIVISION"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "3 (SCHEMATIC STAGGER SNAP)"
typography:
  display: "'Chakra Petch', system-ui, sans-serif"
  body: "'Zen Old Mincho', Georgia, serif"
  mono: "'Azeret Mono', ui-monospace, monospace"
typography_alt:
  display: "'Oxanium', system-ui, sans-serif"
  body: "'Shippori Mincho', Georgia, serif"
  mono: "'Martian Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(94% 0.035 78)"
  surface-panel: "oklch(90% 0.042 78)"
  surface-hover: "oklch(86% 0.048 78)"
  ink-primary: "oklch(18% 0.035 82)"
  ink-muted: "oklch(38% 0.045 80)"
  brand-accent: "oklch(53% 0.19 41)"
  brand-accent-text: "oklch(98% 0.01 82)"
  border-subtle: "oklch(73% 0.055 77)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 35: Retro-Futurist Solar-Punk

## A. PRESET IDENTITY

**Archetype:** `SOLAR_PUNK / EDITORIAL BLUEPRINT`

### Spatial Grammar
Asymmetric grid structures defined by thin 1px lines. Whitespace is filled with subtle blueprint grids or noise rather than flat color. Vertical and horizontal axes frequently intersect.

### Visual Rhythm
Rhythmic and architectural. Uses lists and rails instead of isolated cards. Text blocks are dense but surrounded by structured negative space.

### Composition Grammar
Multi-directional reading flows. English/Latin typography drives the main horizontal UI, while secondary poetic/philosophical statements use vertical layout (writing-mode: vertical-rl).

### Typography Behavior
Extreme typographic tension:
1. Tech/Display (Chakra Petch) for loud structural headings.
2. Traditional/Poetic Serif (Zen Old Mincho) for body and atmospheric text.
3. Mono (Azeret Mono) for strict UI controls and metadata.

### Image Behavior
Generative architecture, solar-punk cityscapes, warm ambient lighting. Imagery acts as atmosphere (multiply blended into the paper background) rather than isolated blocks.

### Component Behavior
Bans standard rounded cards. Employs asymmetric grids, continuous timeline rails, vertical dividers, and decorative "stamps" that break out of the grid.

### Motion Character
Deliberate, staggered reveals (opacity + blur filters). Elements snap into place like a loading schematic rather than a bouncy elastic animation.

### Preset-Specific Anti-Slop
Do not fall back to generic SaaS UI. Absolutely zero frosted glass cards, zero neon cyber-glows, zero rounded-xl cards, and zero floating drop-shadows.

### Distinctiveness Test
The presence of vertical atmospheric typography, the rigid 1px blueprint background, and the 3-font (Tech/Serif/Mono) tension must immediately separate this from all other 48 presets.

## Overview
A *Retro-Futurist / Solar Punk* editorial architecture built upon a warm paper canvas featuring a *blueprint* style (using a 112px CSS grid). It employs an extreme tension between 3 typographies: Chakra Petch (Mechanical Display), Zen Old Mincho (Poetic Serif), and Azeret Mono (Terminal UI). Colors are dominated by *Warm Paper, Charcoal Ink, Sun Orange, and Night Blue*.

## Composition
* **Hero First Screen:** `VERTICAL_POEM_GRID`. Consists of floating vertical text on the left (*writing-mode: vertical-rl*) accompanied by an SVG "stamp seal" ornament. The primary left-aligned headline utilizes an extra-large mechanical font. Illustrative imagery merges with the background using the `multiply` blend-mode.
* **Agenda / Data Matrix:** DO NOT use generic boxes/cards. Utilize an asymmetric vertical list/rail layout (date column + thin vertical line + content).
* **Atmospheric Vignette:** The page must feature unexpected visual elements that break the grid, such as vertical divider lines (`1px width`), an orange glow circle in the corner of the screen, or floating typographic badges.

## Graphics & Depth
* **Shadows:** Reject conventional rounded shadows. Use large, diffuse radial shadows solely for extreme emphasis (`0 18px 52px oklch(50% 0.15 50 / 0.32)`), or rely on `1px solid var(--line)` borders to divide space (Depth by Division).
* **Grid Background:** The background MUST implement a thin grid: `linear-gradient(90deg, oklch(20% 0.015 80 / 0.035) 1px, transparent 1px)`.

## Guardrails
* Strictly prohibit the use of rounded corners (`rounded`) on container/layout structures (0px is mandatory). Rounded radii are only permitted for primary action buttons (Pill).
* Do not use pure white (`#FFFFFF`) or cold gray background colors. They must reside within the warm paper/cream spectrum (Paper).
* Do not use generic neo-grotesque or blacklisted sans-serifs.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
