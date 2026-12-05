> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 16 — HIGH-END OPULENT GOLD (Heritage, VIP & Haute Horlogerie)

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

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 16: HIGH-END OPULENT GOLD (Heritage, VIP & Haute Horlogerie)
================================================================================
---
version: "superdesign-alpha"
name: "High-end opulent gold"
archetype: "ARCHETYPE_GOLD_FRAMING"
description: "Opulent luxury system featuring full 4-sided gold decorative framing around headlines, media cards, and formal symmetrical layouts."
colors:
  background: "#0A0908"
  surface: "#161514"
  surface-dark: "#000000"
  text-primary: "#FAF9F6"
  text-secondary: "#A19E95"
  accent: "#D4AF37"
  link: "#D4AF37"
typography:
  display-lg:
    fontFamily: "Cinzel, serif"
    fontSize: "44px"
    fontWeight: 600
    lineHeight: "1.15"
    letterSpacing: "0.5px"
  headline-md:
    fontFamily: "Cinzel, serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.3px"
  body-md:
    fontFamily: "Cormorant Garamond, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.7"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Cinzel, serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.25em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "64px"
rounded:
  control: "2px"
  card: "2px"
  pill: "2px"
components:
  navbar:
    background: "#0A0908"
    height: "64px"
    border-bottom: "1px solid rgba(212, 175, 55, 0.3)"
  button-primary-hero:
    background: "#D4AF37"
    text-color: "#0A0908"
    radius: "2px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#E5C158"
  button-outline:
    background: "transparent"
    text-color: "#D4AF37"
    radius: "2px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid #D4AF37"
  card-panel:
    background: "#161514"
    radius: "2px"
    border: "1px solid #D4AF37"
---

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
```

---

