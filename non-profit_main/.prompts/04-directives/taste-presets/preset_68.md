---
id: "68"
name: "Acid Punk Maximalism"
archetype: "ACID_PUNK_ZINE"
feeling: "Rebellious, Saturated, Chaotic-Controlled, Underground, Loud"
brand_suitability: ["Music Festivals", "Street Culture", "Experimental Art", "Subculture Apparel"]
hero_topology: "CHAOTIC_OVERLAP_ZINE"
hero_topology_pool: ["CHAOTIC_OVERLAP_ZINE", "ACID_POSTER_SPLIT", "COLLAGE_FLYER_STAGE"]
depth_model: "HARD_4PX_BLACK_OFFSET"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "4 (RAW PUNK JUMP)"
typography:
  display: "'Permanent Marker', cursive"
  body: "'Courier Prime', ui-monospace, monospace"
  mono: "'Space Mono', ui-monospace, monospace"
typography_alt:
  display: "'Rubik Glitch', system-ui, sans-serif"
  body: "'IBM Plex Mono', ui-monospace, monospace"
  mono: "'Syne Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(24% 0.16 305)"
  surface-panel: "oklch(17% 0.12 305)"
  surface-hover: "oklch(30% 0.18 305)"
  ink-primary: "oklch(96% 0.02 125)"
  ink-muted: "oklch(84% 0.14 128)"
  brand-accent: "oklch(86% 0.24 130)"
  brand-accent-text: "oklch(12% 0.02 305)"
  border-subtle: "oklch(72% 0.25 340)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 68: Acid Punk Maximalism

## 1. Topologi & Layout
- **Anti-Grid / Chaos:** Elemen saling tumpang tindih. Tidak ada grid yang rapi.
- **Jagged Edges:** UI tidak menggunakan kotak biasa, melainkan bentuk-bentuk kasar seperti sobekan kertas, ledakan bintang (*starburst*), atau potongan kasar.

## 2. Model Kedalaman (Depth & Geometry)
- **Harsh Shadows:** Bayangan tidak pernah transparan atau blur. Menggunakan bayangan solid hitam pekat bergeser jauh (`shadow-[8px_8px_0px_#000]`).
- **Thick Outlines:** Garis luar sangat tebal (minimal 3px atau 4px).

## 3. Eksekusi Palet
- Menggunakan warna-warna *Acid* yang saling bertabrakan (Neon Hijau, Hot Pink, Ungu Gelap) untuk menciptakan efek silau dan maksimalis.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
