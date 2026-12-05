---
id: "53"
name: "16-Bit Arcade Cyber"
archetype: "ARCADE_16BIT"
feeling: "Nostalgic, Electric, Crisp-Pixel, Playful, Arcade-Bold"
brand_suitability: ["Retro Gaming", "Indie Game Studios", "Esports Events", "Creative Hackathons"]
hero_topology: "PIXEL_CRUNCH_CABINET"
hero_topology_pool: ["PIXEL_CRUNCH_CABINET", "SCOREBOARD_STAGE_SPLIT", "CARTRIDGE_SELECT_DECK"]
depth_model: "CHUNKY_4PX_PIXEL_DROP"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "3 (STEPPED ARCADE FRAMES)"
typography:
  display: "'Press Start 2P', ui-monospace, monospace"
  body: "'JetBrains Mono', ui-monospace, monospace"
  mono: "'Silkscreen', ui-monospace, monospace"
typography_alt:
  display: "'Pixelify Sans', system-ui, sans-serif"
  body: "'IBM Plex Mono', ui-monospace, monospace"
  mono: "'Share Tech Mono', ui-monospace, monospace"
colors:
  surface-ground: "#040814"
  surface-panel: "#0B142C"
  surface-hover: "#132145"
  ink-primary: "#E0FAFF"
  ink-muted: "#8ADBF0"
  brand-accent: "#00E5FF"
  brand-accent-text: "#040814"
  border-subtle: "#1D4ED8"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 53: 16-Bit Arcade Cyber



## Overview
Electrifying homage to the golden age of 16-bit arcade gaming (Sega Genesis, Capcom CPS-2). Combines cobalt blues with cyan electric accents, hard offset shadows, scanline overlays, and arcade telemetry widgets.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
