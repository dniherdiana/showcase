# ⚡ PROMPT RUNBOOK V4.0 | COCKPIT INDEX (`.prompts/runbook_V4/`)

> **Root Constitution:** `GEMINI.md` | **Reference Manual & SOP:** `.prompts/PANDUAN_REFERENSI_V4.md`
> *(Versi monolitik lama tersimpan aman di `.prompts/_archive/PROMPT_RUNBOOK_V4_monolith_legacy.md`.)*

---

## 🎯 Alur & Pembagian Model (SSOT: `GEMINI.md` §1)
> Seluruh aturan routing model mengikuti **`GEMINI.md` §1** (`Codex / GPT-6` untuk copywriting/logic/audit · `Neon` untuk visual/build/GSAP · `Hydrogen`/`Argon` strictly read-only).

---

## 📁 Folder 1: Buat Website Baru (`.prompts/runbook_V4/01-new-website/`)

1. **Stage 0 -> Stage 1A -> Stage 1B -> Stage 2 (+ Opsional 2.5 PRD):**
   Copy-paste berurutan dari **[`00_CORE_PIPELINE.md`](./runbook_V4/01-new-website/00_CORE_PIPELINE.md)** *(pilih 1 file intake di `.prompts/01-intake/`; Stage 1B mendukung `MODE: AUTO` default, `MODE: MANUAL_SKELETON`, dan `MODE: STRICT_PROOFREAD`)*.
2. **Stage 3 (Fresh Session: `Neon high` T2/T3 · `Neon medium` static T1/UMKM T1 · `Neon xhigh` T3 GSAP · `Codex / GPT-6` complex logic/integrations):**
   Buka **1 file paket** di bawah ini sesuai pesanan klien lalu copy-paste langsung:

| Paket Klien (Selaras `pricing.astro`) | Intake Pasangan (`.prompts/01-intake/`) | File Stage 3 (`.prompts/runbook_V4/01-new-website/`) | Motion & Island |
| :--- | :--- | :--- | :--- |
| **UMKM T1 Polos** | `01_INTAKE_UMKM_KATALOG_ID.md` | [`3A1_UMKM_T1_POLOS.md`](./runbook_V4/01-new-website/3A1_UMKM_T1_POLOS.md) | Pure CSS + Lenis Desktop · 0 Svelte · Zero GSAP |
| **UMKM T2 Google Sheets** | `01_INTAKE_UMKM_KATALOG_ID.md` | [`3A2_UMKM_T2_SHEETS.md`](./runbook_V4/01-new-website/3A2_UMKM_T2_SHEETS.md) | Pure CSS + Lenis Desktop · Filter/Cart Svelte · Zero GSAP |
| **UMKM T3 Admin Panel CMS** | `01_INTAKE_UMKM_KATALOG_ID.md` | [`3A3_UMKM_T3_ADMIN_PANEL.md`](./runbook_V4/01-new-website/3A3_UMKM_T3_ADMIN_PANEL.md) | Pure CSS + Lenis Desktop · CMS + Cart Svelte · Zero GSAP |
| **Tier 1: Landing Page** | `02A` (ID) / `02B` (EN) | [`3B_TIER1_LANDING_PAGE.md`](./runbook_V4/01-new-website/3B_TIER1_LANDING_PAGE.md) | Pure CSS + Lenis Desktop · 0 Svelte *(+2 via Add-on)* · Zero GSAP |
| **Tier 2: Website Bisnis & Branding** | `03A` (ID) / `03B` (EN) | [`3C_TIER2_WEBSITE_BISNIS.md`](./runbook_V4/01-new-website/3C_TIER2_WEBSITE_BISNIS.md) | Pure CSS + Lenis Desktop · 0 to 2 Svelte 5 Islands *(+2 via Add-on, maks 4)* · Zero GSAP |
| **Tier 3: Brand Storytelling Website** | `04A_INTAKE_STORYTELLING_ID.md` / `04B` (EN) | [`3D_TIER3_STORYTELLING_GSAP.md`](./runbook_V4/01-new-website/3D_TIER3_STORYTELLING_GSAP.md) *(-> `STORYTELLING_GSAP_v4.md`)* | **Protected GSAP + Lenis Desktop** (1 to 3 moments) · 0 to 4 Svelte 5 Islands · Mobile Native |

3. **Stage 3.5A -> Stage 3.5B -> Client Handoff:**
   Kembali copy-paste dari bagian bawah **[`00_CORE_PIPELINE.md`](./runbook_V4/01-new-website/00_CORE_PIPELINE.md)**.

---

## 📁 Folder 2: Website Eksisting, Maintenance & Audit (`.prompts/runbook_V4/02-existing-and-maintenance/`)

Gunakan folder ini saat menangani proyek yang sudah ada, permintaan Care Plan, upgrade paket, atau audit sebelum *go-live*:

| Kebutuhan | File Prompt | Model Utama | Ringkasan Fungsi |
| :--- | :--- | :--- | :--- |
| **Recopywriting In-Place** | [`RECOPY_v4.md`](./runbook_V4/02-existing-and-maintenance/RECOPY_v4.md) | `Codex / GPT-6` · `Neon high/medium` | Rombak copy full site atau 1–2 file tanpa mengubah layout & key `*.data.js`. |
| **Redesign (Total & 1-Seksi)** | [`REDESIGN_v4.md`](./runbook_V4/02-existing-and-maintenance/REDESIGN_v4.md) | `Neon high` -> `Neon medium` | Perombakan DOM/visual total atau bedah 1 komponen (`[BOLDER]`, `[QUIETER]`, dll). |
| **Refactor Complit (`src/`)** | [`REFACTOR_CODE_v4.md`](./runbook_V4/02-existing-and-maintenance/REFACTOR_CODE_v4.md) | `Neon medium` / `Codex` | Bersihkan seluruh kode (Svelte 5 Runes, Tailwind v4 `@theme`, dead code) tanpa ubah visual/copy. |
| **Refactor JS / Logic Saja** | [`REFACTOR_JS_ONLY_v4.md`](./runbook_V4/02-existing-and-maintenance/REFACTOR_JS_ONLY_v4.md) | `Neon medium` / `Codex` | Khusus refactor `src/scripts/`, `src/utils/`, API routes & `<script>` Svelte tanpa menyentuh `.astro`/CSS/copy. |
| **Upgrade Tier Modular** | [`TIER_UPGRADE_v4.md`](./runbook_V4/02-existing-and-maintenance/TIER_UPGRADE_v4.md) | `Neon high` / `Codex` | Naikkan klien LP -> T2, T2 -> T3 GSAP, atau UMKM T1 -> T2/T3 tanpa membangun ulang dari nol. |
| **Care Plan & Quick Update** | [`CARE_PLAN_UPDATE_v4.md`](./runbook_V4/02-existing-and-maintenance/CARE_PLAN_UPDATE_v4.md) | `Neon medium` | Kerjakan tiket update konten/harga/foto WhatsApp bulanan tanpa merusak desain & copy lain. |
| **Pre-Launch QA Gate** | [`PRE_LAUNCH_QA_GATE_v4.md`](./runbook_V4/02-existing-and-maintenance/PRE_LAUNCH_QA_GATE_v4.md) | `Neon high` + `google-seo-shield` | Checklist akhir domain final, `og:image`, `_headers`, `audit-dist.mjs --strict-launch`, & cek layar `1440px`/`375px`. |
| **Technical & Security Audit** | [`CODEX_TECHNICAL_AUDIT.md`](./runbook_V4/02-existing-and-maintenance/CODEX_TECHNICAL_AUDIT.md) | `Codex / GPT-6` -> `Neon fix` | Audit read-only mendalam (Svelte 5, CMS, D1/API security, CWV) + eksekusi perbaikan `P0`/`P1`. |
| **Design Critic (Read-Only)** | [`ARGON_DESIGN_CRITIC.md`](./runbook_V4/02-existing-and-maintenance/ARGON_DESIGN_CRITIC.md) | `Argon high` *(read-only)* | Kritik desain pre-build & Logo-Swap gate tanpa mengubah kode `src/`. |

---

## 🛠️ Add-on, Plugin Guardrails & Generator Pendukung (`.prompts/03-expansion-modules/`, `plugins/` & `05-utilities/`)
- **Plugin Otomasi & Skill Maintenance (`byddlk-v4-guardrails`):** Sumber di [`plugins/byddlk-v4-guardrails/`](../plugins/byddlk-v4-guardrails/README.md) (sinkron global ke `~/.gemini/config/plugins/` via `bash ./plugins/sync-to-global.sh`). Menjalankan *deterministic hooks* (`pnpm`-only, Tailwind v4/Svelte 5/Security/Anti-Slop `src/` guard, Secrets Stop Gate), CLI auditor `audit-code-security.mjs`, serta 7 skill on-demand: `v4-router` *(ragu pilih file/model? panggil ini)*, `logic-test` *(zero-dep `node --test` untuk logika kritis)*, `v4-retro` *(retrospektif pasca-proyek)*, `pre-launch-qa`, `care-plan-update`, `diagnosing-bugs`, dan `code-review`.
- **Add-on di Proyek Baru:** Cukup isi saklar `ACTIVE_ADDONS` pada Stage 1A, Stage 1B (`00_CORE_PIPELINE.md`), dan Stage 3 (`3A1` to `3D` / `STORYTELLING_GSAP_v4.md`).
- **Add-on SEO Keyword, Schema `@graph` & AEO:** [`.prompts/03-expansion-modules/02_ADDON_SEO_FULL.md`](./03-expansion-modules/02_ADDON_SEO_FULL.md) (`Neon high/medium`)
- **Add-on Google Maps & SEO Lokal:** [`.prompts/03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md`](./03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md) (`Neon medium`)
- **Add-on Fitur Interaktif (+2 Svelte 5 LP/T2):** [`.prompts/03-expansion-modules/14_ADDON_INTERACTIVE_MODULE.md`](./03-expansion-modules/14_ADDON_INTERACTIVE_MODULE.md) (`Codex / GPT-6` logic / `Neon high` UI)
- **Tier 3 & Custom Storytelling (GSAP + Lenis):** [`.prompts/STORYTELLING_GSAP_v4.md`](./STORYTELLING_GSAP_v4.md) (`Neon xhigh` DNA/GSAP · `Neon high` UI · `Hydrogen/Neon` QA)
- **Tools & R&D Generator (`.prompts/05-utilities/`):** [`00_MEMORY_LAYER.md`](./05-utilities/00_MEMORY_LAYER.md), [`03_UTIL_PALETTE_GENERATOR.md`](./05-utilities/03_UTIL_PALETTE_GENERATOR.md), [`04_UTIL_THEME_GENERATOR.mjs`](./05-utilities/04_UTIL_THEME_GENERATOR.mjs), [`05_UTIL_PRD_GENERATOR.md`](./05-utilities/05_UTIL_PRD_GENERATOR.md), [`06_UTIL_RAPID_PROTOTYPE.md`](./05-utilities/06_UTIL_RAPID_PROTOTYPE.md), [`REVERSE_ENGINEER_ARGON.md`](./05-utilities/REVERSE_ENGINEER_ARGON.md).
