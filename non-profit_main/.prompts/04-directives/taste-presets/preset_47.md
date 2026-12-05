---
id: "47"
name: "French Interactive Portfolio"
archetype: "FRENCH_EDITORIAL_FOLIO"
feeling: "Refined, Discovery-Driven, Tactile, Parisian, Typographic"
brand_suitability: ["Interactive Designer", "Art Director", "Motion Studio", "Boutique Agency"]
hero_topology: "EDITORIAL_SPLIT_FLOAT"
hero_topology_pool: ["EDITORIAL_SPLIT_FLOAT", "DISCOVERY_INDEX_STAGE", "MARGINALIA_CASE_FOLIO"]
depth_model: "HAIRLINE_PRINT_FLOAT"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "4px"
motion_intensity: "4 (DELICATE POINTER & SCROLL)"
typography:
  display: "'Instrument Serif', Georgia, serif"
  body: "'Switzer', system-ui, sans-serif"
  mono: "'Fragment Mono', ui-monospace, monospace"
typography_alt:
  display: "'Gambetta', Georgia, serif"
  body: "'Hanken Grotesk', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(96% 0.01 80)"
  surface-panel: "oklch(91% 0.016 80)"
  surface-hover: "oklch(87% 0.02 80)"
  ink-primary: "oklch(14% 0.01 80)"
  ink-muted: "oklch(42% 0.015 80)"
  brand-accent: "oklch(44% 0.16 145)"
  brand-accent-text: "oklch(98% 0.005 80)"
  border-subtle: "oklch(78% 0.02 80)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 47: French Interactive Portfolio



## Overview
A creative portfolio that borrows the editorial energy of high-end French magazines (like Purple, Self Service) but touched with modern web interactivity. Each project tile functions as its own piece of art. Ground Truth reference: Leopar Peix (leoparpeix.com).

## Composition & Graphic Rules
* **Fluid Project Tiles:** The portfolio grid is NOT a symmetrical grid. Each tile has a different size and position (some full-bleed, some small side-by-side), reflecting the variety of projects handled.
* **Giant Display Type:** The Hero headline uses a giant Condensed Bold (`text-6xl max`), placed diagonally across rich media (photo/video mockups) without a separating background panel.
* **Stripped Navbar:** The Navbar only contains the name/logo on the left and 2-3 links on the right. Zero buttons, zero hover effects. The design trusts its appeal on the content, not the navigation.
* **Typography as Decoration:** Giant letters or words (like "Aa" or project year "2219") are used as background graphic elements, not as readable elements.
* **Archives Section:** The list of projects is in a dense horizontal table format (name + year + category) replacing the visual grid, providing a serious archival feel at the bottom.
* **Giant CTA Footer:** The page closes with an exceptionally large Call-to-Action (CTA) sentence that fills the entire viewport width, with no standard buttons.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
