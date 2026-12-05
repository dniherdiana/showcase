---
id: "65"
name: "Neon Cyber-Brutalism"
archetype: "CYBER_POSTER_BRUTAL"
feeling: "Urban, Gritty, Poster-Loud, High-Contrast, Nocturnal"
brand_suitability: ["Nightlife Events", "Esports Teams", "Tech Wear", "Underground Media"]
hero_topology: "CYBER_POSTER_ASYM_STAGE"
hero_topology_pool: ["CYBER_POSTER_ASYM_STAGE", "SIDEBAR_DIRECTORY_SPLIT", "CONDENSED_BILLBOARD_RAIL"]
depth_model: "CRIMSON_HAIRLINE_GLOW"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "2px"
  button: "2px"
motion_intensity: "3 (SHARP POSTER CUT)"
typography:
  display: "'Bebas Neue', system-ui, sans-serif"
  body: "'JetBrains Mono', ui-monospace, monospace"
  mono: "'Share Tech Mono', ui-monospace, monospace"
typography_alt:
  display: "'Big Shoulders Display', system-ui, sans-serif"
  body: "'Chivo Mono', ui-monospace, monospace"
  mono: "'Azeret Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(5% 0 0)"
  surface-panel: "oklch(14% 0.008 25)"
  surface-hover: "oklch(20% 0.015 25)"
  ink-primary: "oklch(96% 0 0)"
  ink-muted: "oklch(74% 0.01 25)"
  brand-accent: "oklch(62% 0.24 25)"
  brand-accent-text: "oklch(6% 0 0)"
  border-subtle: "oklch(32% 0.03 25)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Conditional: simplify editorial spacing for fast product scan, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 65: Neon Cyber-Brutalism

## 1. Topologi & Layout
- **Asymmetric Cyber Poster Layout:** Gunakan salah satu dari 3 topologi di `hero_topology_pool` (poster asimetris, split direktori lantai, atau rail berita terkompresi) tanpa mengunci layout pada grid 3 kolom kaku.
- **Dark Mode Only:** Tidak ada versi terang. Semuanya harus berlatar belakang hitam murni (`bg-black`).

## 2. Model Kedalaman (Depth & Geometry)
- **Sharp & Boxy:** Sudut nyaris tajam (`rounded-sm` atau `rounded-none`). 
- **Neon Hairlines:** Pemisahan antar elemen menggunakan garis rambut tipis, dengan beberapa elemen kunci menggunakan efek `shadow-[0_0_15px_var(--color-brand-accent)]` untuk kesan *neon glow*.

## 3. Eksekusi Tipografi
- Menggunakan font *Condensed* (ramping dan tinggi) berukuran sangat besar untuk judul, memberikan kesan industrial/poster jalanan.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
