---
name: code-duplication-elimination-astro-svelte
description: Panduan skill otomatisasi untuk mendeteksi, merefaktor, dan mencegah duplikasi kode pada ekosistem Astro, Svelte Islands, Tailwind CSS, dan pnpm Workspace (Web Profil, Undangan Pernikahan, dan Katalog).
version: 2.0.0
source_grounding: "Automate Away Duplicate Code: A Practical Guide (Augment Code)"
---

# Skill: Eliminasi Duplikasi Kode untuk Astro + Svelte + Tailwind (pnpm Workspace)

## Overview
Dokumen ini dirancang khusus untuk tim/developer yang menggunakan **Astro**, **Svelte Islands**, **Tailwind CSS**, dan **pnpm** dalam membangun situs web statis (*profile website*, undangan pernikahan digital, dan katalog produk). Panduan ini menggabungkan prinsip *automated detection pipelines*, kalkulasi *Pain Index*, dan *programmatic refactoring* yang disesuaikan dengan arsitektur monorepo/multi-project.

---

## 1. Arsitektur pnpm Workspace & Strategi Abstraksi

Untuk meminimalkan duplikasi antar-proyek (*cross-site duplication*), gunakan struktur **pnpm workspace** agar logika dan komponen UI dapat dibagikan secara modular.

### Structure Template (`pnpm-workspace.yaml`)
```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

```text
├── apps/
│   ├── profile/            # Web Profil / Portfolio
│   ├── wedding-app/        # Undangan Pernikahan Digital
│   └── catalog-app/        # Web Katalog Produk
└── packages/
    ├── ui/                 # Shared Astro & Svelte UI components
    ├── config/             # Shared Tailwind, ESLint, & TypeScript configs
    └── utils/              # Shared helper function (IDR formatter, WA generator, RSVP)
```

### Aturan Pembagian Komponen (Astro vs Svelte)
1. **Astro (`.astro`)**: Gunakan untuk komponen statis (Layout, Hero Section, SEO Head, Card Layout, Footer). Ditempatkan di `packages/ui/astro/`.
2. **Svelte (`.svelte`)**: Gunakan **hanya** untuk *interactive islands* (Countdown timer, RSVP form, Modal kado/rekening, Filter katalog, Player musik). Ditempatkan di `packages/ui/svelte/`.

---

## 2. Phase 1: Automated Detection Pipeline (`.astro`, `.svelte`, & CSS)

Deteksi otomatis disesuaikan untuk mengenali berkas `.astro`, `.svelte`, `.ts`, dan `.css`.

### Konfigurasi `jscpd` (`.jscpd.json`)
Letakkan berkas ini di akar repository:

```json
{
  "threshold": 3,
  "minTokens": 40,
  "minLines": 5,
  "format": ["astro", "svelte", "typescript", "javascript", "css"],
  "mode": "mild",
  "ignore": [
    "**/node_modules/**",
    "**/.astro/**",
    "**/dist/**",
    "**/public/**",
    "**/*.d.ts"
  ],
  "reporters": ["console", "badge", "json"],
  "output": "./.jscpd-report"
}
```

### CLI Command untuk Scan Cepat
```bash
pnpm --recursive exec jscpd --config .jscpd.json
```

---

## 3. Phase 2: Pain Index untuk Web Katalog, Undangan, & Profil

Tidak semua duplikasi bernilai sama. Tentukan prioritas refaktorisasi berdasarkan frekuensi perubahan berkas (commit git) dan jumlah baris duplikat.

$$\text{Pain Index} = \text{Duplicated Lines} \times \text{Git Commit Count (30 hari terakhir)}$$

### Modul Berisiko Tinggi (*High-Pain Modules*)
1. **Undangan Pernikahan**:
   * *Interactive RSVP Handler* & integrasi Google Sheets/Database.
   * *Query String Parser* untuk nama tamu undangan (`?to=Nama+Tamu`).
   * *Countdown Timer* & Generator tautan Google Calendar.
2. **Web Katalog**:
   * Generator tautan order WhatsApp (`https://wa.me/...` dengan format pesan otomatis).
   * Format mata uang Rupiah (`formatRupiah(number)`).
   * Search & category filter state.
3. **Profil & Umum**:
   * Meta tag SEO (Open Graph, JSON-LD Schema).
   * Navbar mobile drawer & Theme Switcher.

---

## 4. Phase 3: Strategi Refaktorisasi & Refactoring Pattern

### A. Refaktorisasi Tailwind CSS (Mengeliminasi Class String Panjang)
Di banding menyalin class string panjang seperti `class="px-4 py-2 bg-pink-600 text-white rounded-lg shadow-md hover:bg-pink-700 transition-all"` di setiap komponen undangan/katalog:

1. **Gunakan Utility `clsx` / `tailwind-merge` + `cva`** di `packages/ui`:
   ```typescript
   // packages/ui/utils/cva-button.ts
   import { cva } from 'class-variance-authority';

   export const buttonStyles = cva(
     'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none',
     {
       variants: {
         intent: {
           primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
           wedding: 'bg-rose-500 text-white hover:bg-rose-600 font-serif',
           catalog: 'bg-emerald-600 text-white hover:bg-emerald-700',
         },
         size: {
           sm: 'px-3 py-1.5 text-sm',
           md: 'px-4 py-2 text-base',
           lg: 'px-6 py-3 text-lg',
         },
       },
       defaultVariants: {
         intent: 'primary',
         size: 'md',
       },
     }
   );
   ```

2. **Konsolidasi Design System di `packages/config/tailwind.config.cjs`**:
   Bagikan konfigurasi tema, warna kustom (misal: warna tema *wedding* pastel, warna tema *catalog*), dan font family ke seluruh `apps/`.

### B. Refaktorisasi Svelte Island (Undangan & Katalog)
Pindahkan komponen Svelte interaktif yang sering diduplikasi ke `packages/ui/svelte/`:

* **Contoh: Generator Pesan WhatsApp Katalog (`WhatsAppButton.svelte`)**:
  ```svelte
  <script ts>
    import { createWhatsAppLink } from '@workspace/utils/whatsapp';
    
    export let phoneNumber: string;
    export let productName: string;
    export let price: number;
    export let variant: string = '';

    $: waLink = createWhatsAppLink({ phoneNumber, productName, price, variant });
  </script>

  <a href={waLink} target="_blank" rel="noopener noreferrer" class="btn-catalog-wa">
    <slot>Beli via WhatsApp</slot>
  </a>
  ```

### C. Refaktorisasi Astro Component & SEO (`SEOHead.astro`)
Pindahkan meta tag SEO & Open Graph ke `packages/ui/astro/SEOHead.astro`:

```astro
---
interface Props {
  title: string;
  description: string;
  image?: string;
  canonicalURL?: URL | string;
}

const { title, description, image = '/og-default.jpg', canonicalURL = Astro.url } = Astro.props;
---

<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />

<!-- Open Graph / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content={Astro.url} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:image" content={new URL(image, Astro.url)} />
```

---

## 5. Phase 4: CI/CD Quality Gates & Pre-commit Engine

Mencegah duplikasi baru masuk ke codebase saat commit dan Pull Request.

### 1. Husky + lint-staged (`package.json` akar)
```json
{
  "scripts": {
    "prepare": "husky install",
    "dup:check": "jscpd --config .jscpd.json"
  },
  "lint-staged": {
    "*.{astro,svelte,ts,javascript,css}": [
      "prettier --write"
    ]
  }
}
```

### 2. GitHub Actions Quality Gate (`.github/workflows/duplication-gate.yml`)
```yaml
name: Duplication Quality Gate

on:
  pull_request:
    branches: [main, master]

jobs:
  jscpd-check:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v3
        with:
          version: 9

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-scale: 20
          cache: 'pnpm'

      - name: Install Dependencies
        run: pnpm install --frozen-lockfile

      - name: Run jscpd Duplication Check
        run: pnpm dup:check
```

---

## 6. Checklist Pemeliharaan Rutin

* [ ] **Setiap Rilis Fitur Baru**: Pastikan fungsi utility baru (seperti formatter tanggal/rupiah) dibuat di `packages/utils` terlebih dahulu, bukan di dalam komponen `apps/`.
* [ ] **Audit Tailwind Class**: Jalankan Prettier Tailwind plugin (`prettier-plugin-tailwindcss`) untuk merapikan dan mendeteksi class Tailwind redundat.
* [ ] **Template Synchronization**: Jika ada perubahan struktur pada modul undangan/katalog dasar, perbarui paket di `packages/ui` agar semua *app* menerima perubahannya tanpa *copy-paste*.
