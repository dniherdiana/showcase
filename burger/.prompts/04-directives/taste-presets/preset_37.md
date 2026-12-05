> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 37 — SPATIAL ENTERPRISE GLASS

## B. SOURCE SPECIFICATION — PRESERVE


```yaml
id: "37"
name: "Spatial Enterprise Glass"
archetype: "Immersive Layered Depth (Apple HIG Liquid Glass)"
feeling: "Deep tech, cinematic, scalable, premium spatial"
brand_suitability: ["Enterprise Cloud", "Cybersecurity", "Next-Gen Infrastructure"]
hero_topology: "SPATIAL_OVERLAP_CENTER"
depth_model: "HIG_LIQUID_GLASS"
layout_symmetry: "FLUID_ASYMMETRY"
radius_scope: "rounded-3xl"
motion_intensity: "5 (SMOOTH PARALLAX)"
typography:
  display: "SF Pro Display, system-ui, Inter, sans-serif"
  heading: "SF Pro Display, system-ui, Inter, sans-serif"
  body: "SF Pro Text, system-ui, Inter, sans-serif"
  accent: "SF Pro Mono, ui-monospace"
colors:
  surface-ground: "oklch(15% 0.02 260)" # Deep dark ground
  surface-panel: "oklch(25% 0.02 260 / 1.0)" # OPAQUE for content layers!
  brand-accent: "oklch(60% 0.20 260)"
tokens:
  radius:
    hero: "24px"
    card: "16px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(15% 0.02 260 / 0.65)" # Translucency only for functional layer
    backdrop-filter: "blur(32px) saturate(150%)"
    border-bottom: "1px solid oklch(100% 0 0 / 0.1)"
  button-primary:
    background: "oklch(100% 0 0 / 0.15)"
    backdrop-filter: "blur(20px) saturate(120%)"
    text-color: "oklch(100% 0 0)"
    radius: "9999px"
    border: "1px solid oklch(100% 0 0 / 0.2)"
  card-panel:
    background: "oklch(25% 0.02 260 / 1.0)" # STRICT HIG RULE: Content layer must be opaque
    border: "1px solid oklch(100% 0 0 / 0.08)"
    radius: "16px"
    shadow: "0 10px 30px rgba(0,0,0,0.4)"
```

## Overview
Executes the *Immersive Modern* aesthetic heavily constrained by the **Apple HIG Liquid Glass** specifications. Blurs and translucency are strictly reserved for functional control layers (navbars, toolbars) floating over chromatic glows, while content remains grounded in solid, opaque materials for maximum legibility.

## Composition & Graphic Rules
* **Strict Liquid Glass Math:** Navbars and sticky headers must use heavy blur (`backdrop-blur-2xl`), semi-transparency (`bg-black/60`), and saturation boost (`backdrop-saturate-150`).
* **Content Legibility Guardrail:** Do NOT apply glassmorphism or `backdrop-blur` to content cards, lists, or reading surfaces. The content layer must use standard opaque materials (e.g., solid `#1C1C1E`) to ensure WCAG accessibility and prevent visual fatigue.
* **Spatial Overlap:** Elements MUST penetrate section boundaries (negative margins, high z-index) to appear spatially integrated (bleeding edges).
* **Alpha Layering:** There must be a chromatic *glow* (radial gradient) from the brand color positioned dynamically behind the glass functional elements to activate the blur.

