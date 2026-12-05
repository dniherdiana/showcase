> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 47 — FRENCH INTERACTIVE PORTFOLIO

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "47"
name: "French Interactive Portfolio"
archetype: "Creative Director Showcase / Motion Portfolio"
feeling: "Playful yet precise, Personal yet professional. Feels like the handiwork of a design maestro with a subtle sense of humor"
brand_suitability: ["Creative Portfolio", "Interactive Designer", "Motion Studio", "Art Director", "Creative Agency"]
hero_topology: "EDITORIAL_SPLIT_FLOAT"
depth_model: "MAGAZINE_LAYER"
layout_symmetry: "LOOSE_EDITORIAL_GRID"
radius_scope: "rounded-none" # Mostly 0px
motion_intensity: "9 (FULL INTERACTIVE KINETIC)"
typography:
  display: "ABC Diatype, Aktiv Grotesk, Helvetica Neue"
  heading: "ABC Diatype"
  body: "Helvetica Neue, Inter"
  accent: "Courier New, IBM Plex Mono"
colors:
  surface-ground: "oklch(96% 0.01 80)"
  surface-panel: "oklch(92% 0.02 80)"
  surface-dark: "oklch(15% 0.01 80)"
  brand-accent: "oklch(50% 0.20 145)"
  text-ink-primary: "oklch(10% 0.01 80)"
  text-ink-muted: "oklch(40% 0.01 80)"
  border-border-subtle: "oklch(80% 0.02 80)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "4px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "none"
    border-bottom: "none"
    style: "Minimal floating nav, text only"
  button-primary:
    background: "oklch(10% 0.01 80)"
    text-color: "oklch(96% 0.01 80)"
    radius: "0px"
    border: "none"
  card-panel:
    background: "oklch(92% 0.02 80)"
    border: "none"
    radius: "0px"
    style: "Project tiles without borders, cutting to the edge"
```

## Overview
A creative portfolio that borrows the editorial energy of high-end French magazines (like Purple, Self Service) but touched with modern web interactivity. Each project tile functions as its own piece of art. Ground Truth reference: Leopar Peix (leoparpeix.com).

## Composition & Graphic Rules
* **Fluid Project Tiles:** The portfolio grid is NOT a symmetrical grid. Each tile has a different size and position (some full-bleed, some small side-by-side), reflecting the variety of projects handled.
* **Giant Display Type:** The Hero headline uses a giant Condensed Bold (`text-6xl max`), placed diagonally across rich media (photo/video mockups) without a separating background panel.
* **Stripped Navbar:** The Navbar only contains the name/logo on the left and 2-3 links on the right. Zero buttons, zero hover effects. The design trusts its appeal on the content, not the navigation.
* **Typography as Decoration:** Giant letters or words (like "Aa" or project year "2219") are used as background graphic elements, not as readable elements.
* **Archives Section:** The list of projects is in a dense horizontal table format (name + year + category) replacing the visual grid, providing a serious archival feel at the bottom.
* **Giant CTA Footer:** The page closes with an exceptionally large Call-to-Action (CTA) sentence that fills the entire viewport width, with no standard buttons.

