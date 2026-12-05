---
id: "54"
name: "Tactile Skeuomorphic Paper"
archetype: "PAPER_SKEUOMORPH"
feeling: "Tactile, Archival, Analog, Crafted, Physical-Paper"
brand_suitability: ["Notebooks & Stationery", "Analog Productivity", "Craft Publishing", "Cafe Menus"]
hero_topology: "PAPER_STACK_FOLIO"
hero_topology_pool: ["PAPER_STACK_FOLIO", "INDEX_CARD_WORKBENCH", "LAYERED_STATIONERY_SPLIT"]
depth_model: "PHYSICAL_PAPER_DROP"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "2 (TACTILE SHEET LIFT)"
typography:
  display: "'Crimson Pro', Georgia, serif"
  body: "'IBM Plex Serif', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Libre Baskerville', Georgia, serif"
  body: "'Lora', Georgia, serif"
  mono: "'Inconsolata', ui-monospace, monospace"
colors:
  surface-ground: "#F5F2EB"
  surface-panel: "#ECE6DA"
  surface-hover: "#E3DACB"
  ink-primary: "#261E16"
  ink-muted: "#57493B"
  brand-accent: "#78350F"
  brand-accent-text: "#FAF7F0"
  border-subtle: "#CBBFA9"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 54: Tactile Skeuomorphic Paper



## Overview
Celebrates high-craft printmaking, debossed hot-foil stamping, deckle edge paper textures, and heavy 600gsm cotton stationery. Perfect for luxury leather workshops, artisanal bookbinders, and bespoke horology ateliers.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
