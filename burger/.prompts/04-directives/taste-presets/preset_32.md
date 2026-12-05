> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 32 — Curated Stay Photography Bazaar (Travel & Curated Stays)

## A. PRESET IDENTITY

**Archetype:** `PHOTO BAZAAR / BROWSING SYSTEM`

### Spatial Grammar
Dense media-first grid with strong browsing lanes and optional horizontal category navigation.

### Visual Rhythm
Browse → inspect → compare → select.

### Composition Grammar
The listing image leads; metadata supports scanning below or beside it.

### Typography Behavior
Compact, highly legible, utility-first.

### Image Behavior
Photography is the main content. Crops should remain consistent enough for comparison.

### Component Behavior
Listing cards, filters, category navigation, price/location metadata.

### Motion Character
Small hover/image interactions; do not distract from browsing.

### Preset-Specific Anti-Slop
Do not invent categories, availability, pricing, or dense grids when inventory is small.

### Distinctiveness Test
Without color, the browsing/listing structure must remain unmistakable.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 32: Curated Stay Photography Bazaar (Travel & Curated Stays)
================================================================================
---
version: "superdesign-alpha"
name: "Curated Stay Photography Bazaar"
archetype: "ARCHETYPE_PHOTO_BAZAAR"
description: "Browsing-magazine layout featuring a horizontal scrollable category pill bar, dense 3-5 column photography-led listing grids, and Rausch Red accents."
colors:
  background: "#FFFFFF"
  surface: "#F7F7F7"
  surface-dark: "#222222"
  text-primary: "#222222"
  text-secondary: "#717171"
  accent: "#FF385C"
  link: "#FF385C"
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: "1.15"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "-0.2px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "1.1"
    letterSpacing: "0.05em"
spacing:
  base: "8px"
  gap: "16px"
  section-padding: "48px"
rounded:
  control: "9999px"
  card: "20px"
  pill: "9999px"
components:
  navbar:
    background: "#FFFFFF"
    height: "64px"
    border-bottom: "1px solid #EBEBEB"
  button-primary-hero:
    background: "#FF385C"
    text-color: "#FFFFFF"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    hover-background: "#E00B41"
  button-outline:
    background: "#FFFFFF"
    text-color: "#222222"
    radius: "9999px"
    height: "44px"
    padding: "11px 24px"
    border: "1px solid #DDDDDD"
  card-panel:
    background: "#FFFFFF"
    radius: "20px"
    shadow: "0 6px 16px rgba(0, 0, 0, 0.08)"
---

## Overview
A visual storefront magazine system (*photography bazaar*). Led by a horizontally scrollable pill-shaped category bar, followed by a dense 3–4 column photo listing card grid with a 20px radius and a warm 3-layer shadow.

## Composition
* **Hero First Screen:** A centrally aligned action bar with a row of photo listings protruding beneath as tangible visual proof.
* **Category Pill Bar:** A horizontal pill category row (icon + label) that leads directly into the photo grid.
* **Dense Listing Grid:** A dense 3 or 4-column grid of 16:10 ratio photo cards featuring title, location, and tabular pricing below the image.

## Graphics & Depth
* **3-Layer Warm Shadow:** `rgba(0,0,0,0.08) 0 2px 6px, rgba(0,0,0,0.05) 0 6px 16px, rgba(0,0,0,0.08) 0 12px 28px`.

## Guardrails
* Do not create text-only cards (photography must lead in every card).
```

---

