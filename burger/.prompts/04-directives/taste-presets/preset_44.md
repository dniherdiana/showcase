> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 44 — POP-CULTURE EDITORIAL MAXIMALISM

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "44"
name: "Pop-Culture Editorial Maximalism"
archetype: "Collage Stage / Chaotic-Grid Maximalism"
feeling: "Energetic, Bold, Playful, Gen-Z Cult Brand"
brand_suitability: ["Subscription Box", "E-commerce", "Book Club", "Youth Brand", "FMCG"]
hero_topology: "DIAGONAL_MAXIMALIST"
depth_model: "FLOATING_COLLAGE"
layout_symmetry: "FREEFORM_MAGAZINE"
radius_scope: "rounded-full" # Thick borders + Pills
motion_intensity: "6 (HOVER POP & ROTATE)"
typography:
  display: "Anton, Neue Haas Grotesk"
  heading: "Anton"
  body: "Nunito, Poppins"
  accent: "Caveat, Handwritten"
colors:
  surface-ground: "oklch(85% 0.18 90)" # Mustard Yellow
  surface-panel: "oklch(95% 0.01 250)" # Pure White
  surface-contrast: "oklch(70% 0.25 330)" # Hot Magenta
  brand-accent: "oklch(75% 0.18 200)" # Electric Cyan
  border-border-subtle: "oklch(15% 0.05 250)"
tokens:
  radius:
    hero: "0px"
    card: "24px"
    pill: "9999px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "none"
    border-bottom: "3px solid oklch(15% 0.05 250)"
  button-primary:
    background: "oklch(70% 0.25 330)"
    text-color: "oklch(95% 0.01 250)"
    radius: "9999px"
    border: "3px solid oklch(15% 0.05 250)"
  card-panel:
    background: "oklch(95% 0.01 250)"
    border: "3px solid oklch(15% 0.05 250)"
    radius: "24px" # Deep Black outline
```

## Overview
Design DNA that feels like a cult indie magazine printed on bubblegum. Not a single pixel is boring. Created with the principles of color-blocking and giant typography. Ground Truth reference: Aardvark Book Club.

## Composition & Graphic Rules
* **Floating Spatial Overflow:** Objects (such as 3D books/products) are not placed inside neat boxes, but are positioned absolute/floating penetrating the section borders between colors (Spatial Overlap).
* **Section Color Shifts:** Sections must not be only white. Backgrounds must alternate dramatically (Yellow -> White -> Cyan -> Magenta -> Yellow).
* **Giant Bold Diagonals:** Hero typography uses extremely large Extra Bold Sans fonts (`text-6xl`), slanted (italic/diagonal), with `leading-none`.
* **Thick Outlines:** Every card or pill button must have a solid black `border-2` or `border-3`, complemented by a hard shadow `shadow-[4px_4px_0px_#000]`.

