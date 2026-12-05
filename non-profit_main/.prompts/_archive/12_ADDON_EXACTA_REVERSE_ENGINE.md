# ADDON 12 — DESIGN DNA REVERSE-ENGINEERING ENGINE (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (high)`
**Obey `GEMINI.md` first.**

## Execution Rules
When the user supplies a reference screenshot or live URL to extract a reusable Taste Preset:

1. **Multi-Dimensional Extraction:**
   - **Palette (OKLCH/HEX):** `surface-ground`, `surface-panel`, `surface-hover`, `ink-primary`, `ink-muted`, `brand-accent`, `brand-accent-text`, `border-subtle` (verify >= 4.5:1 AA contrast).
   - **Typography:** Off-blacklist Display, Body, and Mono font pairing (`02_TASTE_PRESETS.md` §1.8), fluid `clamp()` scale, tracking, and line-height.
   - **Geometry & Depth:** Exact `radius_scope` (`0px` / `8px` / `24px`), `depth_model` (`FLAT_HAIRLINE` / `CHROMATIC_SHADOW` / `LUMINANCE_STEP`), `hero_topology`, and `layout_symmetry`.
2. **Output Standard Preset File (Compatible with `04_UTIL_THEME_GENERATOR.mjs`):**
   Save to `.prompts/04-directives/taste-presets/preset_[NEXT_ID].md` and append its row to `02_TASTE_PRESETS.md` §02.1:

```yaml
---
id: "[NEXT_ID]"
name: "[Extracted Preset Name]"
archetype: "[Extracted Archetype]"
feeling: "[3-4 concrete mood keywords]"
brand_suitability: ["Industry 1", "Industry 2"]
hero_topology: "SPLIT_RIGHT_MEDIA"
depth_model: "FLAT_HAIRLINE"
layout_symmetry: "ASYMMETRIC_7_5"
rounded:
  card: "0px"
  button: "9999px"
motion_intensity: "4 (Restrained)"
typography:
  display: "\"Fraunces\", Georgia, serif"
  body: "\"IBM Plex Sans\", system-ui, sans-serif"
  mono: "\"IBM Plex Mono\", ui-monospace, monospace"
colors:
  surface-ground: "oklch(...)"
  surface-panel: "oklch(...)"
  surface-hover: "oklch(...)"
  ink-primary: "oklch(...)"
  ink-muted: "oklch(...)"
  brand-accent: "oklch(...)"
  brand-accent-text: "oklch(...)"
  border-subtle: "oklch(... / 0.12)"
---
```
3. **Handoff:** Ask if the user wants to lock `Preset [NEXT_ID]` into Stage 2 (`DESIGN.md`) while preserving any existing client brand colors (**Brand Color Sovereignty**).
