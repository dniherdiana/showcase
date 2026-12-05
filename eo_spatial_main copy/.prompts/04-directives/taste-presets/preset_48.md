---
id: "48"
name: "Dark Neon Merch Punk"
archetype: "NEON_MERCH_PUNK"
feeling: "Rebellious, Underground, Raw, High-Voltage, Poster-Loud"
brand_suitability: ["Music Merch", "Concert & Festival", "Streetwear Drop", "Indie Gaming"]
hero_topology: "DARK_STAGE_PRODUCT_FLOAT"
hero_topology_pool: ["DARK_STAGE_PRODUCT_FLOAT", "POSTER_ZINE_DROP_SPLIT", "TICKET_GRID_SHOWCASE"]
depth_model: "RAW_CONTRAST_BORDER"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "4 (RAW PUNK CUTS)"
typography:
  display: "'Rubik Mono One', system-ui, sans-serif"
  body: "'Barlow', system-ui, sans-serif"
  mono: "'Share Tech Mono', ui-monospace, monospace"
typography_alt:
  display: "'Anton', system-ui, sans-serif"
  body: "'Chivo', system-ui, sans-serif"
  mono: "'Space Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(8% 0.01 260)"
  surface-panel: "oklch(14% 0.012 260)"
  surface-hover: "oklch(20% 0.015 260)"
  ink-primary: "oklch(98% 0 0)"
  ink-muted: "oklch(74% 0.015 260)"
  brand-accent: "oklch(85% 0.25 145)"
  brand-accent-text: "oklch(10% 0.01 260)"
  border-subtle: "oklch(32% 0.02 260)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 48: Dark Neon Merch Punk



## Overview
An underground merchandise store that borrows the visual language of punk and music concerts. Dominated by absolute dark as a canvas, then "scribbled" with multi-color neon accents. Products are positioned not as sterile catalog photos, but as objects floating chaotically yet purposefully. Ground Truth reference: Magnet Lover (magnetlover.com).

## Composition & Graphic Rules
* **Dark Stage Ground:** ABSOLUTE dark background (`oklch(8%)`) like a concert stage. All elements "perform" on it like actors under spotlights.
* **Multi-Color Neon Accent Lines:** Thin multi-color lines (Neon Green, Yellow, Purple, Red) are used as decorative underliners or border highlights. Not a single brand color, but a complete festival palette.
* **Floating 3D Product Scatter:** Products (cards, stickers, photos) are tilted and stacked "randomly but orderly" using CSS `rotate` and `translate`. As if products were simply dropped from above and landed naturally.
* **Condensed Uppercase Brutalism:** All headings use giant uppercase fonts (Impact/Bebas Neue), very tight tracking (`tracking-[-1px]`), and maximum size (`text-6xl`). Text LEADS the page.
* **Horizontal Neon Ticker:** A horizontal walking marquee with campaign text (like `// MEMORIES / MERCH //`) uses an alternating combination of thin and bold fonts.
* **Giant Footer Logo:** The page closes with a giant brand name filling the entire screen width, paired with a multi-color neon line underneath as a visual "signature".
* **Zero Soft Aesthetics:** Strictly FORBIDDEN to use soft gradients, frosted glass cards, or rounded shadows. The only permitted accent depth is a tight directional border highlight (`box-shadow: 0 0 20px color/15%`).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
