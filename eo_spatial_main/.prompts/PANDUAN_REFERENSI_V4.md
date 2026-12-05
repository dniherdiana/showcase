# 📚 Panduan Referensi & SOP Arsitektur Studio (V4.0)

> **⚡ Untuk eksekusi harian (copy-paste prompt Stage 0 hingga Stage 3.5B), buka langsung:** [`.prompts/PROMPT_RUNBOOK_V4.md`](./PROMPT_RUNBOOK_V4.md)

### byDDLK · Hybrid `Codex / GPT-6` + `Gemini 4 Neon` (`Hydrogen` / `Argon` Read-Only)

**Primary Stack:** `Astro 5 · Svelte 5 Islands · Tailwind v4 · Cloudflare Pages · pnpm`
**Extended Compatibility:** `SvelteKit 5 · Next.js App Router · Nuxt 3 · React Vite · HTMX`

Dokumen ini menyimpan seluruh rasional arsitektur, pembagian model AI hibrida, alur sistem, SOP agensi, modul ekspansi, *surgical redesign*, tips *prompt engineering*, dan checklist pra-deploy.

---

## 💎 1. Ringkasan Strategi Model Hibrida V4.0 (SSOT: `GEMINI.md` §1)

**Pembagian Tugas Ketat:** Setiap model bekerja di zona terkuatnya *(tabel routing lengkap mengacu ke `GEMINI.md` §1 sebagai satu-satunya SSOT)*:
- **`Codex / GPT-6`:** Copywriting 2-pass terpisah ID & EN (`Stage 1B` & `RECOPY_v4.md`), logika Svelte 5 Runes berat, integrasi API (Sheets, UMKM T3 Admin Panel CMS, Client Portal), serta deep audit read-only (`CODEX_TECHNICAL_AUDIT.md`).
- **`Gemini 4 Neon`:** `xhigh` untuk `Stage 2` Design DNA & `Stage 3B` Tier 3 GSAP · `high` untuk `Stage 1A`, `Stage 3A` UI Build (T2/T3 & `REDESIGN_v4.md`), visual QA (`1440px`/`375px`), dan `Stage 3.5B` · `medium` untuk `Stage 0`, static T1/UMKM T1 builds, `*.data.js` wiring, Add-ons teknis (`04_ADDON_ANALYTICS.md`, `06_ADDON_SEO_LOCAL_MAPS.md`), `06_UTIL_RAPID_PROTOTYPE.md`, & `REFACTOR_CODE_v4.md`.
- **`Gemini 4 Hydrogen` (Read-Only & Non-UI Only):** `high` untuk 17-point audit (`hydrogen-auditor`), `08_ADDON_SEO_AUDIT_TEARDOWN.md`, & `Stage 2.5` PRD · `medium` untuk `09_ADDON_CLIENT_HANDOFF.md`, `00_MEMORY_LAYER.md`, & dokumen administratif non-UI. **Dilarang mengedit kode/UI visual atau memakai `Hydrogen (xhigh)`.**
- **`Gemini 4 Argon` (Read-Only R&D Only):** `high` untuk Design Critique (`ARGON_DESIGN_CRITIC.md`, Logo-Swap Test) & Studio R&D preset synthesis (`REVERSE_ENGINEER_ARGON.md`).

> [!CAUTION]
> **Session Isolation Rule in `gemini-cli`:**
> Tulis output ke `.byddlk/*.md` dan `DESIGN.md`, lalu selalu buka **sesi bersih `gemini-cli`** antara Stage 2 (`Neon xhigh`) -> Stage 3A (`Neon high` T2/T3; `Neon medium` static T1/UMKM T1), serta antara Pass 3.5A (`Hydrogen high` Audit -> `Neon medium` Cleanup) -> Pass 3.5B (`Neon high`).

Playbook khusus per tier pesanan klien:
- ⚡ **Tier 1 (Landing Page & Katalog UMKM):** Desktop Lenis + CSS Ringan (Zero GSAP). LP 0 Svelte bawaan (+2 via Add-on).
- 🏢 **Tier 2 (Website Bisnis & Branding):** Hingga 4 Halaman + **0 hingga 2 Fitur Interaktif Svelte 5 gratis** (+2 via Add-on, maks 4), Desktop Lenis + Pure CSS Ringan (Zero GSAP).
- 🎬 **Tier 3 (Brand Storytelling Website):** Hingga 4 Halaman + **Protected GSAP Choreography (`.prompts/STORYTELLING_GSAP_v4.md`)** + **0 hingga 4 Fitur Interaktif Svelte 5 gratis**, Desktop Lenis + Mobile Native Scroll.
- 🛠️ **Custom Scope (Penawaran Terpisah):** 5+ halaman, multi-bahasa, atau alur/integrasi khusus di luar 3 paket utama.

> [!TIP]
> **The Golden Agency Rule: "English Brain, Native Output"**
> Pertahankan instruksi sistem dan penalaran arsitektur dalam bahasa **Inggris** agar vektor penalaran model frontier optimal. Aktifkan skill `copywriting-id` saat klien membutuhkan naskah Indonesia yang alami.

---

## 🧭 3. End-to-End System Flowchart & Prasyarat

```text
1. INTAKE V4 (01 UMKM | 02A/B LP | 03A/B Bisnis | 04A/B Storytelling + 7-Point WA Fast-Track)
      │
      ▼
STAGE 0 [Neon medium]        ──► .byddlk/stage0_intelligence.md (FACT_ANCHORS & Modes)
      │
      ▼
STAGE 1A [Neon high]         ──► .byddlk/stage1a_architecture.md (Belief Shift & Sitemap)
      │
      ▼
STAGE 1B [Codex / GPT-6]     ──► .byddlk/stage1b_copywriting.md (2-Pass ID/EN, [HUMAN-LOCKED])
      │
      ▼
STAGE 2 [Neon xhigh LOCKED]  ──► DESIGN.md + stage2_output.md + page_signature_manifest.md
      │                              └──► (Opsional) STAGE 2.5 [Hydrogen high] ──► _prd/PROJECT_PRD_[Client].md
      ▼
[ 🛑 TUTUP SESI LAMA -> BUKA FRESH SESSION STAGE 3 ]
      │
      ▼
STAGE 3A [Neon high | T1/UMKM T1 medium] ──► Codebase Produksi src/ (Astro 5 + Tailwind v4)
      │    ├──► (Logic Berat / Sheets / Admin / Portal) Codex / GPT-6
      │    └──► (Tier 3 GSAP Pass 3B) Neon xhigh via STORYTELLING_GSAP_v4.md
      ▼
STAGE 3.5A [Hydrogen high Audit -> Neon medium Cleanup] ──► .byddlk/refactor_audit.md
      │
      ▼
STAGE 3.5B [Codex Audit -> Neon high Fix & Visual QA]   ──► public/_headers + audit-dist.mjs + 0-Error pnpm run build
```

### Prasyarat Sistem & Intake
- **Package Manager Mutlak:** Wajib **`pnpm`** (`pnpm add`, `pnpm install`, `pnpm run build`). Dilarang `npm` atau `yarn`.
- **Dokumen Intake V4 (4 Jalur Terpisah):** `.prompts/01-intake/01_INTAKE_UMKM_KATALOG_ID.md` (UMKM: T1 Polos / T2 Sheets / T3 Admin Panel), `02A`/`02B` (Tier 1 Landing Page), `03A`/`03B` (Tier 2 Website Bisnis & 0 hingga 2 fitur interaktif), `04A`/`04B` (Tier 3 Brand Storytelling & 0 hingga 4 fitur interaktif). Panduan pemilihan tersedia di `.prompts/01-intake/00_PANDUAN_INTAKE.md`. *(Arsip intake lama tersimpan di `.prompts/_archive/`.)*
- **Eksekusi Prompt Stage 0 hingga 3.5B:** Seluruh blok prompt *copy-paste* siap pakai tersentralisasi di **`.prompts/PROMPT_RUNBOOK_V4.md`**.

### Rasional Dual-Pass Stage 3.5
Stage 3.5 dipisah menjadi **Pass 3.5A (`Hydrogen high` read-only audit via `hydrogen-auditor` + `google-seo-shield` -> `Neon medium` mechanical cleanup)** dan **Pass 3.5B (opsional `Codex / GPT-6` deep technical/security audit -> `Neon high` sesi baru)** agar pembersihan mekanis (*dead code*, kelas ganda, island tak terpakai) berjalan tanpa risiko *overreach* visual, lalu sesi segar `Neon high` memfokuskan penalaran penuh pada perbaikan keamanan, `public/_headers`, 3-Gate Proof, QA layar `1440px`/`375px`, `audit-dist.mjs`, dan build produksi final.

---

## 💼 4. Optional Growth Modules (Recommended ONLY When the Business Needs It)

| Expansion Add-on | Recommended Model | Directive File | Key Objective |
| :--- | :---: | :--- | :--- |
| **Headless CMS & Collections** | `Codex / GPT-6` (articles) · `Neon (medium)` (schema/UI) | `03-expansion-modules/03_ADDON_CMS_BLOG.md` | Astro 5 `src/content.config.ts` Zod schema + 3 seed E-E-A-T articles (`copywriting-en`/`id`). |
| **Active Sentinel Analytics** | `Neon (medium)` | `03-expansion-modules/04_ADDON_ANALYTICS.md` | Cloudflare Web Analytics (Zero-Cookie, 1KB beacon) tanpa banner cookie. |
| **Hero Copy A/B Testing** | `Codex / GPT-6` (copy variants) · `Neon (medium)` (wiring) | `03-expansion-modules/05_ADDON_AB_TESTING.md` | 3 varian copy hero berbasis friksi pembeli + zero-CLS split wiring. |
| **Local SEO & Maps Dominator** | `Neon (medium)` | `03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md` | LocalBusiness schema, N.A.P. footer, dan aturan anti-doorway multi-wilayah. |
| **SEO Content Retainer** | `Codex / GPT-6` (articles) · `Neon (medium)` (UI templates) | `03-expansion-modules/07_ADDON_SEO_CONTENT_RETAINER.md` | Komponen artikel + naskah berbasis Client SME Brief bebas slop. |
| **Paid SEO Audit Teardown** | `Hydrogen (high)` | `03-expansion-modules/08_ADDON_SEO_AUDIT_TEARDOWN.md` | Audit teknis & konten SEO mendalam untuk klien berbayar. |
| **PWA Offline-Grace** | `Neon (medium)` | `03-expansion-modules/10_ADDON_PWA_OFFLINE.md` | Service worker ringan & fallback offline ramah mobile. |
| **Bespoke Asset & Diagram Gen** | `Neon (high)` | `03-expansion-modules/11_ADDON_ASSET_GENERATOR.md` | Prompt art direction & diagram teknis (bebas foto AI palsu untuk jasa lokal). |
| **Discovery Architect (`/grill-me`)** | `Neon (high)` | `03-expansion-modules/13_MODULE_DISCOVERY_ARCHITECT.md` | Wawancara 5 pertanyaan cepat bila klien belum mengisi form Intake V4. |

### Prompt Operasional Add-on Administratif & Telemetri
- **Active Sentinel (`Neon medium`):** Baca `.prompts/03-expansion-modules/04_ADDON_ANALYTICS.md`; pasang Cloudflare Web Analytics (`PUBLIC_CF_BEACON_TOKEN`) asinkron zero-cookie di `Layout.astro` + listener micro-conversion pada CTA utama.
- **Kontrak Bilingual (`Hydrogen medium`):** Gunakan template studio di `PORTFOLIO/docs/CLIENT_CONTRACT_AND_ONBOARDING_TEMPLATES.md`; isi model lisensi, add-on, termin 50/50, dan klausul offboarding Cloudflare -> simpan `.byddlk/CONTRACT_[CLIENT_NAME].md`.
- **Laporan Bulanan Eksekutif (`Hydrogen medium`):** *(Gunakan template laporan bulanan Care Plan eksternal bila diperlukan)*; masukkan periode, URL, uptime, trafik desktop/mobile, top pages, dan log pemeliharaan.

---

## 🎨 5. Katalog 64 Active Taste Presets & Standalone Utilities

- **Katalog Lengkap & Matriks Binding (§02.1):** Lihat `.prompts/04-directives/02_TASTE_PRESETS.md` (64 preset aktif dengan 3-varian `hero_topology_pool`, dual font `typography`/`typography_alt`, dan `brand_override_contract`; 8 klon diarsipkan di `taste-presets/_archive/`: `17->12`, `36->59`, `46->03`, `58->21`, `60->19`, `62->40`, `70->23`, `71->29`).
- **Website Eksisting, Maintenance & Standalone Utilities (`runbook_V4/02-existing-and-maintenance/`):**
  - **Recopywriting In-Place:** `.prompts/runbook_V4/02-existing-and-maintenance/RECOPY_v4.md` (`Codex / GPT-6` primary; `Neon high` fallback; `Neon medium` wiring)
  - **Total Architectural Redesign:** `.prompts/runbook_V4/02-existing-and-maintenance/REDESIGN_v4.md` (`Neon high` UI/visual -> `Neon medium` mechanical cleanup)
  - **Pure Code Refactor (Complit):** `.prompts/runbook_V4/02-existing-and-maintenance/REFACTOR_CODE_v4.md` (`Neon medium`; escalate `Codex / GPT-6` for complex Runes)
  - **Pure JS / Logic Refactor:** `.prompts/runbook_V4/02-existing-and-maintenance/REFACTOR_JS_ONLY_v4.md` (`Neon medium` / `Codex / GPT-6`; zero `.astro`/CSS/copy drift)
  - **Modular Tier Upgrade:** `.prompts/runbook_V4/02-existing-and-maintenance/TIER_UPGRADE_v4.md` (`Neon high` / `Codex / GPT-6`)
  - **Care Plan & Quick Update:** `.prompts/runbook_V4/02-existing-and-maintenance/CARE_PLAN_UPDATE_v4.md` (`Neon medium`)
  - **Pre-Launch QA Gate:** `.prompts/runbook_V4/02-existing-and-maintenance/PRE_LAUNCH_QA_GATE_v4.md` (`Neon high` + `google-seo-shield`)
  - **Codex Technical & Security Audit:** `.prompts/runbook_V4/02-existing-and-maintenance/CODEX_TECHNICAL_AUDIT.md` (`Codex / GPT-6` read-only audit -> `Neon high` local fix)
  - **Design Critic (Read-Only):** `.prompts/runbook_V4/02-existing-and-maintenance/ARGON_DESIGN_CRITIC.md` (`Argon high`, read-only)
- **Tools & R&D Generator (`05-utilities/`):**
  - **Studio R&D Preset Synthesis:** `.prompts/05-utilities/REVERSE_ENGINEER_ARGON.md` (`Argon high`, read-only)
  - **Optional 3-Direction Client Pitch:** `.prompts/05-utilities/06_UTIL_RAPID_PROTOTYPE.md` (`Neon medium`)
  - **Multi-Session Memory & Taste Profile:** `.prompts/05-utilities/00_MEMORY_LAYER.md` (`Hydrogen medium`)

---

## 🛠️ 6. Surgical Redesign, Multimodal Vision & Pro Tips

### A. Surgical Redesign & Live Control Panel (`Gemini 4 Neon medium`)
- **Fast Surgical Mutation:** Baca `00_MASTER_DIRECTIVE.md`, `DESIGN.md`, dan Micro-Presets di `02_TASTE_PRESETS.md`. Mutasi 1 komponen target memakai Modifier Verbs: `[BOLDER]` (kontras/bobot/border tegas), `[QUIETER]` (kurangi noise/perluas ruang), `[DISTILL]` (ratakan DOM/hapus nested cards), `[DELIGHT]` (micro-transitions sesuai Tier), atau `[TYPESET]` (hierarki Heading-First & tracking/leading).
- **Live Control Panel:** Minta AI memanggil `ask_question` sebelum coding untuk memilih (1) Color Scheme, (2) Typography Weight, (3) Border Style, dan (4) Whitespace Density.

### B. Multimodal Vision & Visual Ground Truth (`Gemini 4 Neon high`)
- **Reverse-Engineering Layout (Screenshot):** Lampirkan full-page screenshot referensi, bedah asimetri grid & Z-index untuk kerangka DOM, namun paksa seluruh token/tipografi/motion tetap mematuhi `DESIGN.md`.
- **Art Director Self-Critique:** Ambil screenshot `localhost:4321`, evaluasi 4 kriteria: (1) hierarki tipografi 5 detik, (2) bagian yang terasa datar/monoton, (3) keseimbangan whitespace `py-24` sampai `py-36`, dan (4) ergonomi tap target mobile + panjang baris baca.
- **Visual Ground Truth Folder:** Simpan 3 sampai 6 screenshot benchmark ke `.byddlk/references/` dan lampirkan di Stage 2 agar Neon menyerap tensi ruang tanpa menjiplak markup aslinya.

### C. Troubleshooting & Prompt Engineering Pro Tips
1. **Anti Context-Rot (Memory Block):** Bila sesi panjang mulai melenceng, tempelkan ringkasan 7 baris (Stack, `PROJECT_TIER`, Motion Tier, Hydration Law, Heading-First, Anti-Slop Copy, Depth Model) atau simpan state ke `.byddlk/memory/context.md` + `decisions.jsonl` lalu mulai sesi baru.
2. **XML Tag Encapsulation:** Bungkus input eksternal di dalam `<project_context>...</project_context>` dan `<design_contract>...</design_contract>` agar bebas *prompt bleeding*. Terapkan *Hukum Primacy & Recency* (letakkan aturan paling kritis di akhir prompt).
3. **Pre-Mortem & Self-Refine:** Minta `Neon` mensimulasikan kegagalan responsif 375px, kebocoran sintaks Tailwind v3, dan validasi Astro `<Image/>` di dalam penalaran sebelum menulis file.

---

## 🛡️ 7. Verification Commands & Pre-Delivery Gate

### Background Development Server Controls
```bash
pnpm run dev --background   # Jalankan server Astro di background
pnpm run dev:status         # Cek status server
pnpm run dev:logs           # Cek log runtime
pnpm run dev:stop           # Matikan server background
```

### Hard Anti-Slop & Security Pre-Delivery Checklist
- [ ] **Heading-First:** Nol pills, badges, atau eyebrows di atas `<h1>`/`<h2>`/`<h3>`.
- [ ] **Punctuation & Copy:** Nol em/en-dash, nol hanging hyphen (` - `), nol `//`, nol false antithesis, rentang angka dieja alami, dan nol kata slop terlarang.
- [ ] **Visual Craft:** Radius mengikuti Preset (bukan default `rounded-xl`), rasio media >= 50 sampai 60%, WCAG AA computed (`>= 4.5:1` body, `>= 3:1` large UI), dan batas file <= 400 baris (helper <= 50 baris).
- [ ] **Stack Purity:** 100% Tailwind v4 (`@import "tailwindcss";`, `@theme`, slash opacity, `bg-(--var)`, nol `transition-all`), Astro `<Image/>` eksklusif, dan Svelte 5 Runes hanya untuk island yang dipetakan di `DESIGN.md`.
- [ ] **Motion, DOM & Mobile Nav:** Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`, nol hamburger); `overflow-x-clip` di wrapper seksi, `scroll-mt-24`, `data-lenis-prevent` di modal/drawer; Mobile = Native Scroll di semua tier; Zero GSAP di T1, T2, dan UMKM Katalog (Protected GSAP khusus Tier 3 Brand Storytelling & Custom via `STORYTELLING_GSAP_v4.md`).
- [ ] **Security & Build:** Sanitasi `.trim()`, `rel="noopener noreferrer"`, nol XSS, D1 `.bind()`, nol kebocoran `PUBLIC_*`, `<meta name="generator">` dihapus, `public/robots.txt` & `public/_headers` terpasang, dan `pnpm run build` lulus **0 error & 0 warning**.
