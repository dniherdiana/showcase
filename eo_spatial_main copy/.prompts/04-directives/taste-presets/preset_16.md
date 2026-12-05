---
id: "16"
name: "High-End Opulent Gold"
archetype: "GOLD_HERITAGE_VITRINE"
feeling: "Sovereign, Ceremonial, Heritage, Collector-Grade, Ornate"
brand_suitability: ["Wealth Management", "Haute Horlogerie", "Luxury Real Estate", "Private Memberships"]
hero_topology: "HERITAGE_VITRINE_FRAME"
hero_topology_pool: ["HERITAGE_VITRINE_FRAME", "SYMMETRICAL_CREST_STAGE", "DUAL_FOLIO_MEDALLION"]
depth_model: "GOLD_BORDER_VITRINE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "2px"
  button: "2px"
motion_intensity: "2 (CEREMONIAL GLIDE)"
typography:
  display: "'Cinzel', Georgia, serif"
  body: "'EB Garamond', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Marcellus', Georgia, serif"
  body: "'Cardo', Georgia, serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "#0A0806"
  surface-panel: "#15120E"
  surface-hover: "#211C16"
  ink-primary: "#FAF8F3"
  ink-muted: "#B5AE9E"
  brand-accent: "#E0B84D"
  brand-accent-text: "#0A0806"
  border-subtle: "#3E3320"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 16: High-End Opulent Gold

## A. PRESET IDENTITY

**Archetype:** `HERITAGE OPULENCE / FORMAL FRAMING`

### Spatial Grammar
Formal symmetry, centered axes, framed visual zones, ceremonial spacing.

### Visual Rhythm
Slow and deliberate with strong pauses.

### Composition Grammar
Frames establish importance and hierarchy; symmetry is allowed when it conveys heritage.

### Typography Behavior
High-contrast serif with classical proportions and generous tracking.

### Image Behavior
Craft, objects, detail, heritage environments, and formal portraiture.

### Component Behavior
Frames and plaques rather than modern rounded cards.

### Motion Character
Minimal ceremonial reveal.

### Preset-Specific Anti-Slop
Do not mix contemporary startup UI patterns, playful geometry, or soft rounded cards.

### Distinctiveness Test
Grayscale must still show formal framing and ceremonial symmetry.

## Overview
Formal and monumental heritage luxury system. Every panel and content card is encased in a full 4-sided gold frame (`1px solid #D4AF37`), paired with widely tracked Cinzel serif typography.

## Composition
* **Hero First Screen:** Authoritative central symmetry. The headline is enclosed within a 4-sided gold frame, positioned above a gold-framed stage/showcase photograph.
* **Services Panels:** Each service is wrapped in a dark, fully gold-framed panel featuring delicate ornamental detailing.
* **Portfolio Showcase:** Formal, symmetrical photographic grid encased in uniform gold framing.

## Graphics & Depth
* **Full Gold Frame:** `border: 1px solid #D4AF37`.
* **Subtle Gold Glow:** `box-shadow: 0 4px 20px rgba(212, 175, 55, 0.15)`.

## Guardrails
* Strictly prohibit rounded corners > 2px.
* Strictly prohibit modern sans-serif typography.
* Strictly prohibit single-sided borders (mandatory full 4-sided framing).

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
