---
id: "62"
name: "Wabi-Sabi Editorial"
archetype: "The Artisan / The Zen Master"
feeling: "Organic, Quiet, Balanced, Minimalist"
brand_suitability: ["Boutique Studios", "Fine Dining", "Wellness Retreats", "Architecture"]
hero_topology: "SPLIT_RIGHT_MEDIA"
depth_model: "FLAT_HAIRLINE"
layout_symmetry: "ASYMMETRIC_SIDEBAR"
radius_scope: "rounded-none"
motion_intensity: "1 (VERY SUBTLE)"
typography:
  display: "Playfair Display"
  heading: "Playfair Display"
  body: "Inter"
  accent: "Inter (All Caps, wide tracking)"
colors:
  surface-ground: "oklch(94% 0.015 85)"
  surface-panel: "oklch(94% 0.015 85)"
  brand-accent: "oklch(40% 0.08 260)"
  ink-primary: "oklch(25% 0 0)"
  border-subtle: "oklch(70% 0.01 85)"
---
# PRESET 62: Wabi-Sabi Editorial

## 1. Topologi & Layout
- **Navigasi Kiri (Vertical Sidebar):** Menu tidak diletakkan di atas, melainkan di sidebar kiri yang dipisahkan oleh garis rambut (hairline border) 1px.
- **Hero:** Teks berada di sisi kiri (mendekati sidebar), sementara gambar (Media) mengambil ruang dominan di sisi kanan dengan keseimbangan asimetris.

## 2. Model Kedalaman (Depth & Geometry)
- **Zero Radius:** Dilarang keras menggunakan sudut membulat. Semuanya bersudut tajam (`rounded-none`).
- **Zero Shadow:** Dilarang menggunakan drop shadow. Pemisahan antar elemen murni mengandalkan garis rambut `border border-(--color-border-subtle)`.

## 3. Eksekusi Tipografi
- Heading sangat elegan menggunakan font Serif tradisional.
- Elemen UI kecil (tanggal, label navigasi) menggunakan font Sans-Serif yang diubah menjadi huruf kapital semua (`uppercase`) dengan jarak antar huruf yang lebar (`tracking-widest`).
