> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 48 — DARK NEON MERCH PUNK

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "48"
name: "Dark Neon Merch Punk"
archetype: "Underground Commerce / Concert Merch Storefront"
feeling: "Wild, Energetic, Underground, Collector. Feels like the coolest music festival merch booth. Dark, bold, and asks permission from no one"
brand_suitability: ["Music Merch", "Artist Brand", "Concert/Festival", "Streetwear", "Independent Creator", "Gaming"]
hero_topology: "DARK_STAGE_PRODUCT_FLOAT"
depth_model: "NEON_OUTLINE_GLOW"
layout_symmetry: "CHAOTIC_SCATTER_GRID"
radius_scope: "rounded-none" # 0px, hard edges
motion_intensity: "8 (SCATTER HOVER + TICKER)"
typography:
  display: "Impact, Bebas Neue, Anton"
  heading: "Impact, Bebas Neue"
  body: "Helvetica Neue, Inter"
  accent: "IBM Plex Mono"
colors:
  surface-ground: "oklch(8% 0.01 260)"
  surface-panel: "oklch(14% 0.01 260)"
  surface-contrast: "oklch(98% 0 0)"
  brand-accent-1: "oklch(85% 0.25 145)"
  brand-accent-2: "oklch(75% 0.28 60)"
  brand-accent-3: "oklch(70% 0.30 300)"
  brand-accent-4: "oklch(65% 0.30 20)"
  text-ink-primary: "oklch(98% 0 0)"
  text-ink-muted: "oklch(70% 0.01 260)"
  border-border-subtle: "oklch(25% 0.01 260)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "0px"
components:
  navbar:
    background: "oklch(8% 0.01 260 / 0.9)"
    backdrop-filter: "blur(8px)"
    border-bottom: "1px solid oklch(25% 0.01 260)"
  button-primary:
    background: "transparent"
    text-color: "oklch(98% 0 0)"
    radius: "0px"
    border: "2px solid oklch(98% 0 0)"
  card-panel:
    background: "oklch(14% 0.01 260)"
    border: "1px solid oklch(25% 0.01 260)"
    radius: "0px"
    glow: "0 0 20px oklch(85% 0.25 145 / 0.15)"
```

## Overview
An underground merchandise store that borrows the visual language of punk and music concerts. Dominated by absolute dark as a canvas, then "scribbled" with multi-color neon accents. Products are positioned not as sterile catalog photos, but as objects floating chaotically yet purposefully. Ground Truth reference: Magnet Lover (magnetlover.com).

## Composition & Graphic Rules
* **Dark Stage Ground:** ABSOLUTE dark background (`oklch(8%)`) like a concert stage. All elements "perform" on it like actors under spotlights.
* **Multi-Color Neon Accent Lines:** Thin multi-color lines (Neon Green, Yellow, Purple, Red) are used as decorative underliners or border highlights. Not a single brand color, but a complete festival palette.
* **Floating 3D Product Scatter:** Products (cards, stickers, photos) are tilted and stacked "randomly but orderly" using CSS `rotate` and `translate`. As if products were simply dropped from above and landed naturally.
* **Condensed Uppercase Brutalism:** All headings use giant uppercase fonts (Impact/Bebas Neue), very tight tracking (`tracking-[-1px]`), and maximum size (`text-6xl`). Text LEADS the page.
* **Horizontal Neon Ticker:** A horizontal walking marquee with campaign text (like `// MEMORIES / MERCH //`) uses an alternating combination of thin and bold fonts.
* **Giant Footer Logo:** The page closes with a giant brand name filling the entire screen width, paired with a multi-color neon line underneath as a visual "signature".
* **Zero Soft Aesthetics:** Strictly FORBIDDEN to use soft gradients, glassmorphism, or rounded shadows. The only permitted "effect" is a highly directional neon glow (`box-shadow: 0 0 20px color/15%`).

