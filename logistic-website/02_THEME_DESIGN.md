# FILE 02 — 02_THEME_DESIGN.md

============================================
DESIGN SYSTEM (FINAL)
Source of Truth: 01_CLIENT_BRIEF.md
============================================

─────────────────────────────────────────────
A. DESIGN PHILOSOPHY
─────────────────────────────────────────────

"Meaning Locked, Design Unlocked."

Estetika visual Nusantara Trans Logistics mengusung prinsip **Quiet Confidence & Operational Precision**.
Setiap elemen visual — mulai dari ritme ruang, hirarki tipografi, hingga kurasi fotografi — dirancang untuk menyampaikan rasa percaya, efisiensi rantai pasok, dan keandalan tingkat enterprise tanpa berlebihan.

---

─────────────────────────────────────────────
B. COLOR SYSTEM
─────────────────────────────────────────────

## Primary Palette

| Token | Hex | Usage | Emotion |
|-------|-----|-------|---------|
| `--color-bg` | `#F8FAFC` | Main page background (Light Slate) | Calm, Structured, Clean |
| `--color-surface` | `#FFFFFF` | Cards, elevated containers, input fields | Crisp, Legible, Precise |
| `--color-surface-dark` | `#0F172A` | Hero background, dark contrast sections | Enterprise Authority, Security |
| `--color-text-primary` | `#0F172A` | Headlines, primary text in light mode | Solid, Direct, Legible |
| `--color-text-secondary` | `#475569` | Subtitles, body copy, metadata | Informative, Unobtrusive |
| `--color-text-inverse` | `#F1F5F9` | Text on dark surface sections | Crisp, High-Contrast |
| `--color-accent` | `#2563EB` | Single accent: CTAs, active states, focus rings | Precision, Reliability, Tech-Enabled |
| `--color-accent-hover` | `#1D4ED8` | Hover state for accent buttons & links | Controlled Action |
| `--color-border` | `#E2E8F0` | Subtle card borders & section dividers | Structural Cleanliness |

## Rules:
- Maksimal 1 accent color (`#2563EB`). Tidak ada gradient hero. Tidak ada warna neon.
- Section gelap: Gunakan dark warm slate (`#0F172A`), bukan pure black (`#000000`).
- Section terang: Gunakan off-white light slate (`#F8FAFC`), bukan pure stark white (`#FFFFFF`) untuk latar belakang halaman.
- Perbedaan rasio kontras teks minimum 7:1 (WCAG AAA) untuk keterbacaan tingkat tinggi oleh Logistic Manager.

---

─────────────────────────────────────────────
C. TYPOGRAPHY
─────────────────────────────────────────────

| Role | Font Family | Weight | Desktop | Mobile | Line-Height |
|------|-------------|--------|---------|--------|-------------|
| H1 (Hero) | Plus Jakarta Sans | 600 (SemiBold) | 56px | 36px | 1.15 |
| H2 (Section) | Plus Jakarta Sans | 600 (SemiBold) | 40px | 28px | 1.2 |
| H3 (Card / Item) | Plus Jakarta Sans | 600 (SemiBold) | 24px | 20px | 1.3 |
| Body | Inter / Plus Jakarta Sans | 400 (Regular) | 18px | 16px | 1.65 |
| Caption / Meta | Inter | 400 / 500 | 14px | 13px | 1.5 |
| Nav / Button | Plus Jakarta Sans | 500 (Medium) | 15px | 14px | 1.0 |

## Rules:
- Body text tidak boleh lebih kecil dari 16px (18px pada desktop untuk kemudahan membaca).
- Line-height minimal 1.65 untuk body text agar informasi logistik mudah dipindai.
- Maximum line length: 65-75 karakter per baris (container max-w-prose).
- Gunakan font-weight dan hierarchy ukuran untuk struktur visual, DILARANG ALL CAPS berlebihan.

---

─────────────────────────────────────────────
D. SPACING SYSTEM
─────────────────────────────────────────────

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `8px` | Small gaps, icon-to-label padding |
| `--space-sm` | `16px` | Card internal padding, field gaps |
| `--space-md` | `32px` | Grid gap, component margin |
| `--space-lg` | `64px` | Standard section padding (mobile/tablet) |
| `--space-xl` | `112px` | Major section breaks & desktop padding |
| `--space-page` | `24px` (mobile) / `64px-96px` (desktop) | Outer page gutters |

## Rules:
- Whitespace adalah fitur utama pembangun rasa percaya enterprise, bukan ruang kosong yang perlu diisi.
- Asymmetric balance > perfect symmetry.
- Section padding: minimal 96px vertical pada desktop.

---

─────────────────────────────────────────────
E. LAYOUT PRINCIPLES
─────────────────────────────────────────────

## Grid:
- 12-column grid system pada desktop (`max-w-7xl` / 1280px).
- Gutters: 24px (mobile) / 32px (desktop).
- Container terpusat dengan padding responsif yang konsisten.

## Breakpoints:
| Name | Width | Key Change |
|------|-------|------------|
| Mobile | `< 640px` | Single column, stacked layout, min 48px touch targets |
| Tablet | `640px - 1024px` | 2-column grid, compact navigation |
| Desktop | `> 1024px` | Full 12-column layout, subtle hover states active |

## Z-Index Architecture:
1. Base Content (`z-0`)
2. Sticky Header / Navigation (`z-40`)
3. Overlays, Modals, & Slide-overs (`z-50`)

---

─────────────────────────────────────────────
F. IMAGERY DIRECTION
─────────────────────────────────────────────

| Aspect | Direction |
|--------|-----------|
| Photography | Dokumenter industri autentik, pencahayaan alami, kedalaman fokus tajam |
| Subject | Fleet armada truk asli (Wingbox, CDE, CDD), operasional logistik, driver bersertifikat, area pergudangan modern |
| Color Grading | Natural, kontras jernih, tone hangat dingin teratur, bebas filter dramatis |
| Treatment | Contained editorial framing dengan sudut membulat halus (6px border radius) |
| Aspect Ratios | 16:9 (Hero & Banner), 4:3 (Card Feature), 1:1 (Detail Thumbnail) |

## Rules:
- DILARANG menggunakan foto stok generik (tidak ada foto orang jabat tangan di depan laptop, tidak ada model asing berpakaian rapi yang tidak relevan dengan lapangan logistik Indonesia).
- Setiap gambar harus menyampaikan bukti operasional riil (armada nyata, pengawalan logistik, tim operasional).
- Semua gambar di bawah lipatan (below-fold) WAJIB menggunakan native `lazy loading` & format WebP/AVIF.

---

─────────────────────────────────────────────
G. MOTION & INTERACTION
─────────────────────────────────────────────

## Allowed:
- Subtle fade-in saat scroll (`opacity: 0 → 1`, `translateY: 16px → 0`).
- Micro-interaction pada hover tombol: pergeseran warna halus (`background-color 200ms ease`) dan pergeseran ikon panah 4px.
- Subtle card focus ring saat dinavigasi menggunakan keyboard.

## Forbidden:
- Carousels / Sliders otomatis berganti.
- Autoplay video dengan suara atau mengganggu fokus.
- Animasi membal (bounce), efek rubber-band, atau teks mengetik berlebihan.
- Loading spinner lebih dari 1 detik (gunakan skeleton loader yang tenang jika diperlukan).

## Timing & Easing:
- Transitions: `200ms - 300ms` cubic-bezier(0.16, 1, 0.3, 1) (Smooth Out).
- Scroll reveals: `600ms` opacity/transform transition.

---

─────────────────────────────────────────────
H. COMPONENT PRINCIPLES
─────────────────────────────────────────────

## Buttons:
- **Primary CTA**: Solid fill accent (`#2563EB`), text putih, padding `14px 28px`, font-weight 600, border-radius `6px`.
- **Secondary CTA**: Subtle border (`#CBD5E1`) atau background surface terang, text dark slate (`#0F172A`).
- **Border Radius**: Maximum `6px` (sharp, profesional, industrial). DILARANG berbentuk pill 999px.

## Cards:
- Tanpa drop shadow berat pada latar belakang terang (gunakan border 1px `#E2E8F0` halus dan whitespace).
- Subtle hover elevation: `box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.05)` saat hover pada desktop.

## Forms:
- Label selalu di atas input (bukan sekadar placeholder).
- Placeholder berfungsi sebagai petunjuk format (misal: `contoh@perusahaan.com`).
- Error state: Teks penjelas inline di bawah input dengan warna kontras yang jelas dan pesan konkret.
- Focus state: `outline: 2px solid #2563EB`, offset `2px`.

---

─────────────────────────────────────────────
I. NAVIGATION
─────────────────────────────────────────────

- Maksimal 5 primary nav items: **Home, About, Services, Fleet & Tech, Careers, Contact**.
- Tidak ada dropdown berbelit-belit lebih dari 1 level.
- Mobile: Full-screen overlay menu yang bersih dan mudah ditekan thumb.
- Layout Header: Logo di sebelah kiri, Nav Links di tengah/kanan, Primary CTA ("Minta Penawaran") di paling kanan.

---

─────────────────────────────────────────────
J. FOOTER
─────────────────────────────────────────────

- Layout minimalis & terstruktur: Logo Nusantara Trans Logistics, alokasi 3 kolom link intuitif, kontak langsung, legal & copyright.
- DILARANG menggunakan newsletter pop-up atau banner yang menghalangi pembacaan.
- Tanpa widget media sosial berlebihan (hanya ikon link resmi).
