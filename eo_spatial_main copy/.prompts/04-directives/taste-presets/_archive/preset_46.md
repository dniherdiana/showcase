> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 46 — FINTECH PRODUCT CLARITY

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "46"
name: "Fintech Product Clarity"
archetype: "SaaS Conversion Engine / Precision Commerce Platform"
feeling: "Trusted, modern, clean without being sterile. Enterprise yet approachable"
brand_suitability: ["Fintech", "Payment Gateway", "B2B SaaS", "API Platform", "Digital Banking"]
hero_topology: "CENTER_FLOAT_CONTEXT"
depth_model: "HAIRLINE_CARD_DEPTH"
layout_symmetry: "BENTO_ASYMMETRIC_GRID"
radius_scope: "rounded-xl" # 12px to 16px
motion_intensity: "3 (SUBTLE HOVER LIFT)"
typography:
  display: "Inter, Plus Jakarta Sans"
  heading: "Inter"
  body: "Inter"
  accent: "Inter Mono"
colors:
  surface-ground: "oklch(100% 0 0)"
  surface-panel: "oklch(96% 0.01 240)"
  surface-card: "oklch(100% 0 0)"
  brand-accent: "oklch(55% 0.20 255)"
  text-ink-primary: "oklch(10% 0.01 240)"
  text-ink-muted: "oklch(45% 0.01 240)"
  border-border-subtle: "oklch(90% 0.01 240)"
tokens:
  radius:
    hero: "0px"
    card: "14px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(100% 0 0 / 0.9)"
    backdrop-filter: "blur(8px)"
    border-bottom: "1px solid oklch(90% 0.01 240)"
  button-primary:
    background: "oklch(55% 0.20 255)"
    text-color: "oklch(100% 0 0)"
    radius: "9999px"
    border: "none"
  card-panel:
    background: "oklch(100% 0 0)"
    border: "1px solid oklch(90% 0.01 240)"
    radius: "14px"
    shadow: "0 1px 4px oklch(10% 0.01 240 / 0.06)"
```

## Overview
An enterprise-grade conversion architecture that positions SaaS products as instruments of trust. Every element feels visually "audited". Not a design that shouts, but a design that convinces through precision and consistency. Ground Truth reference: Lasso (uselasso.com).

## Composition & Graphic Rules
* **Hero Float Context:** The Hero is centered (`max-w-[720px]`) but flanked by small UI mockup elements floating on the left and right as functional context.
* **Bento Asymmetric Grid:** The features section uses a Bento Grid (varied card sizes: 2 large + 3 small). Large cards for core features (conversion), small cards for supporting features.
* **Giant Section Titles:** Headlines between sections range from `text-5xl` to `text-6xl`, always centered, functioning as dramatic separators replacing horizontal lines.
* **Pricing Decoy Anchor:** The pricing table must have one standout card (background `brand-accent`) as a psychological anchor so clients choose the middle tier.
* **Ghost Logo Footer:** A giant transparent/ghost logo becomes the closing graphic element above cinematic media (landscape photo/video).

