---
id: "03"
name: "Global Fintech Precision"
archetype: "CHROMATIC_MATRIX"
feeling: "Audited, Precise, High-Trust, Engineered, Commercial"
brand_suitability: ["Fintech", "Payment Gateway", "B2B SaaS", "API Platform", "Digital Banking"]
hero_topology: "RAG_LEFT_CHROMATIC_PANEL"
hero_topology_pool: ["RAG_LEFT_CHROMATIC_PANEL", "CENTER_FLOAT_CONTEXT_CARDS", "DIAGONAL_LEDGER_SPLIT"]
depth_model: "CHROMATIC_NAVY_SHADOW"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "8px"
  button: "9999px"
motion_intensity: "3 (CRISP UI MICRO-LIFT)"
typography:
  display: "'Cabinet Grotesk', system-ui, sans-serif"
  body: "'IBM Plex Sans', system-ui, sans-serif"
  mono: "'JetBrains Mono', ui-monospace, monospace"
typography_alt:
  display: "'Clash Grotesk', system-ui, sans-serif"
  body: "'Work Sans', system-ui, sans-serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#FFFFFF"
  surface-panel: "#F6F9FC"
  surface-hover: "#ECF2F8"
  ink-primary: "#061B31"
  ink-muted: "#425466"
  brand-accent: "#4F35F0"
  brand-accent-text: "#FFFFFF"
  border-subtle: "#DCE5F0"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 03: Global Fintech Precision

## A. PRESET IDENTITY

**Archetype:** `INFRASTRUCTURE / CHROMATIC PRECISION`

### Spatial Grammar
Open white field with controlled content columns; technical panels occupy defined zones.

### Visual Rhythm
Narrative → technical proof → data → dark contrast break.

### Composition Grammar
Information is arranged like a product/infrastructure explanation rather than a magazine.

### Typography Behavior
Light display weight establishes calm technical authority; mono is reserved for data and implementation detail.

### Image Behavior
Product UI, architecture diagrams, workflow visuals, and measurable evidence outrank decorative photography.

### Component Behavior
Use panels for technical grouping and comparison; avoid decorative cards.

### Motion Character
Small state changes and functional transitions only.

### Preset-Specific Anti-Slop
Do not turn the system into a generic fintech landing page with fake dashboards or arbitrary metrics.

### Distinctiveness Test
Without color, the combination of light typography, technical evidence, and structured panels must remain distinctive.

## Overview
B2B enterprise precision system with a dominant white canvas (`#FFFFFF`), deep navy-blue text (`#061B31`), and electric indigo accents (`#533AFD`). Its hallmark is ultra-thin weight display typography (weight 300) that projects calm authority, and card shadows refracted with chromatic blue colors (`rgba(50,50,93,...)`).

## Composition
* **Hero First Screen:** Large thin-weight 300 headline on the left with tight tracking (-1.4px), 18px subhead, a pair of indigo + ghost buttons, and a technical mockup dashboard panel on the right with a multi-layer chromatic shadow.
* **Feature Grid:** 2 or 3-column feature card grid on a white background with soft blue shadows, broken by 1 full-width dark navy (`#061B31`) section band in the middle of the page.
* **Workflow Matrix:** Tabular data rows with monospace fonts for statistical numbers and thin horizontal hairline dividers.

## Graphics & Depth
* **Chromatic Multi-Layer Shadow:**
  * L1: `0 3px 6px rgba(50,50,93,0.06), 0 1px 3px rgba(0,0,0,0.08)`
  * L2: `0 15px 35px rgba(50,50,93,0.1), 0 5px 15px rgba(0,0,0,0.07)`
  * L3: `0 30px 60px -12px rgba(50,50,93,0.25), 0 18px 36px -18px rgba(0,0,0,0.3)`
* **Philosophy:** Shadows must be refracted with navy color (`#32325D`), forbidden to use neutral black-gray shadows.

## Guardrails
* FORBIDDEN to use font weight 600 or 700 on display headings (must be weight 300/400).
* FORBIDDEN to use pure black `#000000` for title texts (must be `#061B31`).
* FORBIDDEN to use full round pill-radius buttons (must be soft square 6px radius).

## Folded Variant (from Archived Preset 46: Fintech Product Clarity)
- **Topology Option (`CENTER_FLOAT_CONTEXT_CARDS`):** Centered high-conviction hero (`max-w-3xl`) flanked by compact floating metric or API context cards on desktop, paired with an asymmetric conversion bento (2 large core capability panels + 3 supporting proof tiles).
- **Surface Discipline:** Content cards remain solid matte white with 1px hairline borders and soft navy-tinted elevation. Reserve subtle backdrop blur exclusively for floating navigation chrome.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
