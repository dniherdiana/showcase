---
id: "67"
name: "Showa Editorial Grid"
archetype: "SHOWA_PRINT_BROADSHEET"
feeling: "Nostalgic, Detailed, Analog-Print, Structured, Ticket-Crisp"
brand_suitability: ["Specialty Food", "Independent Publishing", "Vintage Retail", "Artisan Goods"]
hero_topology: "SHOWA_TABLOID_INDEX"
hero_topology_pool: ["SHOWA_TABLOID_INDEX", "VERTICAL_TICKET_LEDGER", "ASYM_PRINT_BROADSHEET"]
depth_model: "1PX_NAVY_INK_WIREFRAME"
layout_symmetry: "ASYMMETRICAL"
rounded:
  card: "0px"
  button: "0px"
motion_intensity: "1 (STATIC PRINT CLARITY)"
typography:
  display: "'PT Serif Caption', Georgia, serif"
  body: "'Shippori Mincho', Georgia, serif"
  mono: "'Chivo Mono', ui-monospace, monospace"
typography_alt:
  display: "'Zen Old Mincho', Georgia, serif"
  body: "'IBM Plex Serif', Georgia, serif"
  mono: "'Spline Sans Mono', ui-monospace, monospace"
colors:
  surface-ground: "oklch(95% 0.02 85)"
  surface-panel: "oklch(92% 0.022 85)"
  surface-hover: "oklch(88% 0.025 85)"
  ink-primary: "oklch(24% 0.06 252)"
  ink-muted: "oklch(42% 0.055 252)"
  brand-accent: "oklch(32% 0.11 252)"
  brand-accent-text: "oklch(97% 0.01 85)"
  border-subtle: "oklch(34% 0.08 252)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "Yes: crisp scannable catalog, Mobile Native Scroll, Zero GSAP"
  tier2_bisnis: "Yes: Pure CSS transitions, Desktop Lenis only, Mobile Native Scroll, Zero GSAP"
  tier3_storytelling: "Yes: Desktop Lenis + Protected GSAP, Mobile Native Scroll"
---

> **DIRECTIVE:** Obey Universal Rules in `02_TASTE_PRESETS.md` and `GEMINI.md`.

# PRESET 67: Showa Editorial Grid

## 1. Topologi & Layout
- **Asymmetric Broadsheet & Ticket Grid:** Desain meniru tata letak tabloid Showa atau tiket kereta Jepang menggunakan kolom editorial asimetris dan indeks vertikal (pilih dari `hero_topology_pool`, bukan grid 3 kolom kaku).
- **Dense Data Layout:** UI dipenuhi dengan teks kecil, tabel data, dan elemen navigasi yang terstruktur rapat.

## 2. Model Kedalaman (Depth & Geometry)
- **Zero Shadow, Zero Radius:** Sama sekali tidak ada bayangan. Semua sudut siku-siku tajam (`rounded-none`).
- **Wireframe Aesthetic:** Setiap blok, gambar, dan menu dikelilingi oleh garis border 1px berwarna tinta *Navy* atau Hitam.

## 3. Warna & Tinta
- Background menyerupai kertas tua/kuning gading. Warna teks utama menggunakan biru dongker (Navy Ink) atau merah kusam, bukan hitam pekat.

## Surface and Anti-Clone Guardrails
- **Content Surfaces:** Keep reading cards and content containers strictly opaque high-contrast matte or crisp hairline (`surface-panel`). Restrict subtle translucent styling solely to floating navigation chrome when appropriate.
- **Same-Preset Anti-Clone Mutation:** Select 1 of the 3 `hero_topology_pool` layouts matched to client asset/copy density, pick `typography` or `typography_alt`, and apply `brand_override_contract` for client brand hues while enforcing WCAG AA >= 4.5:1.
