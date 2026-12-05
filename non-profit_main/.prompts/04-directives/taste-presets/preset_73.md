---
id: "73"
name: "Archival Fieldwork Monolith"
archetype: "CIVIC_ARCHIVAL_FIELDWORK"
feeling: "Monolithic, Unhurried, Archival, Luminous, Grounded"
brand_suitability: ["Environmental Foundations", "Cultural Heritage Trusts", "Conservation Archives", "Civic Land Initiatives"]
hero_topology: "BLEED_100VH_MONOLITH_BOTTOM"
hero_topology_pool: ["BLEED_100VH_MONOLITH_BOTTOM", "CENTERED_ESSAY_THRESHOLD", "ASYM_PANORAMA_PLATE"]
depth_model: "ARCHIVAL_PLATE_BORDERLESS"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "2 (CURATORIAL_CALM)"
typography:
  display: "'Jost', sans-serif"
  body: "'Hanken Grotesk', sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
typography_alt:
  display: "'Newsreader', Georgia, serif"
  body: "'Commissioner', sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(97.5% 0.008 98)"
  surface-panel: "oklch(93.8% 0.015 100)"
  surface-hover: "oklch(90.5% 0.018 100)"
  ink-primary: "oklch(28% 0.045 152)"
  ink-muted: "oklch(43% 0.025 148)"
  brand-accent: "oklch(48% 0.135 38)"
  brand-accent-text: "oklch(99% 0.002 95)"
  border-subtle: "oklch(86% 0.014 100)"
brand_override_contract: "Preserve light archival ground polarity, sharp 0px photographic plates, pill 9999px CTA chrome, and borderless section transitions; allow client brand hue to tune ink-primary and brand-accent with WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: pair compact plate ratios with fast offer clarity, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS reveals + Desktop Lenis smooth scroll, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected deferred GSAP SplitText & photographic scale settle, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 73: Archival Fieldwork Monolith

## Overview
Distills museum-grade heritage land archives into a modern V4.0 web architecture. Full-bleed edge-to-edge photography opens at `100svh` with bottom-anchored weight-300 architectural typography (`h1`), followed by expansive unbleached limestone parchment (`surface-ground`), sharp `0px` rectangular 2-column field indexes, 12-column marginalia narrative splits (`4/8` or `4/7` offset), and borderless tonal shifts between sections. Capsule (`9999px`) interactive chrome contrasts crisply against unframed `0px` photographic plates.

## Spatial & Structural Grammar
1. **Variant 1 — `BLEED_100VH_MONOLITH_BOTTOM`:** Full-bleed viewport hero photograph with subtle lower atmospheric scrim (`from-[#14251c]/82 via-[#14251c]/24 to-transparent`), weight-300 display `<h1>` pinned bottom-left, inline action capsule bottom-right or below headline, ultra-minimal floating top brand + route bar (`hidden md:flex`).
2. **Variant 2 — `CENTERED_ESSAY_THRESHOLD`:** Open centered thesis opening (`py-24 md:py-36`, max-w-4xl) followed directly by a full-bleed horizontal panoramic plate below the fold threshold. Strict Heading-First compliance (`<h1>` opens the band; zero eyebrows above).
3. **Variant 3 — `ASYM_PANORAMA_PLATE`:** 12-column editorial split (`col-span-5` anchor statement on the left, `col-span-7` sharp `0px` widescreen field image on the right).
4. **Catalog & Marginalia Mechanics:**
   - **2-Column Sharp Plate Index:** Pairs `0px`-radius photography (`aspect-4/3` or `aspect-5/4`, `gap-6 md:gap-8`, zero card boxes/borders) directly with bare typographic captions (`<h3>` title + 1-line summary below).
   - **Marginalia Narrative Split:** `md:col-span-4` left-aligned anchor `<h2>` + `md:col-span-7 md:col-start-6` spacious multi-paragraph editorial prose with zero enclosing card background.
   - **Motion Signature (`CURATORIAL_CALM`):** Desktop Lenis smooth inertia, `SplitText` (`aria: "none"`) gentle baseline reveal on scroll, slow `1.04 -> 1.0` photographic scale settle, subtle desktop magnetic pull on primary pill CTA; strictly Native Mobile Scroll (`>= 768px && !touch`).

## WCAG AA Contrast Proof Table (Light Ground Polarity)
| Pair | Role | Contrast Ratio | Gate |
| :--- | :--- | :---: | :---: |
| `ink-primary` (`#193024`) on `surface-ground` (`#f7f6f0`) | Primary editorial copy & display headings | `13.8:1` | Pass AAA |
| `ink-muted` (`#45584e`) on `surface-ground` (`#f7f6f0`) | Secondary captions & index metadata | `7.1:1` | Pass AAA |
| `ink-primary` (`#193024`) on `surface-panel` (`#eceae0`) | Marginalia panel & ledger ink | `12.1:1` | Pass AAA |
| `brand-accent-text` (`#fcfcf9`) on `brand-accent` (`#b54b25`) | Primary pill CTA label | `5.2:1` | Pass AA |
| `#ffffff` on bottom hero scrim (`rgba(20,37,28,0.82)`) | Hero display H1 over landscape photo | `12.6:1` | Pass AAA |

## Surface and Anti-Clone Guardrails
- Keep every photograph and index tile sharply unframed (`rounded-none`, zero card borders, zero drop shadows).
- Separate consecutive bands exclusively via generous vertical padding (`py-20 md:py-32`) and quiet tonal background shifts, with zero full-width horizontal divider rules between sections.
- Reserve `backdrop-blur` strictly for the floating desktop header pill / `#mobile-nav-container` bottom capsule (`< 24px` chrome), never on content containers or text cards.

## §02.1 Structural Binding Matrix Snippet
```markdown
| 73 | Archival Fieldwork Monolith (`CIVIC_ARCHIVAL_FIELDWORK`) | `BLEED_100VH_MONOLITH_BOTTOM \| CENTERED_ESSAY_THRESHOLD \| ASYM_PANORAMA_PLATE` | card `0px`, button `9999px` | `ARCHIVAL_PLATE_BORDERLESS` | `ASYMMETRICAL` |
```
