---
id: "66"
name: "Mythic Dark Fantasy"
archetype: "MYTHIC_FOREST_CHRONICLE"
feeling: "Atmospheric, Lore-Rich, Illuminated, Deep-Forest, Cinematic"
brand_suitability: ["Game Studios", "Tabletop & Fantasy", "Craft Mead & Spirits", "Book Launches"]
hero_topology: "FULL_BLEED_CHRONICLE_STAGE"
hero_topology_pool: ["FULL_BLEED_CHRONICLE_STAGE", "ILLUMINATED_CODEX_SPLIT", "CHAPTER_BANNER_ALCOVE"]
depth_model: "MATTE_FOREST_GOLD_HAIRLINE"
layout_symmetry: "SYMMETRICAL"
rounded:
  card: "4px"
  button: "4px"
motion_intensity: "3 (ATMOSPHERIC LANTERN DRIFT)"
typography:
  display: "'EB Garamond', Georgia, serif"
  body: "'Spectral', Georgia, serif"
  mono: "'Courier Prime', ui-monospace, monospace"
typography_alt:
  display: "'Cinzel', Georgia, serif"
  body: "'Cardo', Georgia, serif"
  mono: "'IBM Plex Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(18% 0.035 145)"
  surface-panel: "oklch(23% 0.04 145)"
  surface-hover: "oklch(28% 0.045 145)"
  ink-primary: "oklch(92% 0.03 90)"
  ink-muted: "oklch(75% 0.035 95)"
  brand-accent: "oklch(78% 0.11 88)"
  brand-accent-text: "oklch(16% 0.03 145)"
  border-subtle: "oklch(38% 0.045 140)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "No: storytelling cadence slows direct UMKM catalog checkout"
  tier2_bisnis: "Conditional: Pure CSS scroll choreography only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: flagship Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 66: Mythic Dark Fantasy

## 1. Topologi & Layout
- **Full Bleed Cinematic Background:** Gambar latar belakang (hutan/kastil) memenuhi seluruh layar (100vh/100vw).
- **Bottom-Heavy Bento:** Konten antarmuka (kartu, widget informasi) tertata di area bawah layar menggunakan panel hutan matte pekat (`surface-panel` solid) dengan garis rambut emas tipis.

## 2. Model Kedalaman (Depth & Geometry)
- **Opaque Dark Forest Panels:** Kartu-kartu UI wajib menggunakan permukaan matte gelap solid (`surface-panel`) dengan border hairline emas agar kontras teks selalu >= 4.5:1; hindari blur kaca pada kartu konten.
- **Elegant Borders:** Menggunakan garis luar tipis berwarna emas pudar atau hijau lumut.

## 3. Eksekusi Tipografi
- Menggunakan font Serif klasik yang anggun, meniru buku-buku kuno atau peta kartografi.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
