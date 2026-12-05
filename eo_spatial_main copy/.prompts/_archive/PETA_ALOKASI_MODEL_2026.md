# 🗺️ Peta Alokasi Model per Tahapan Workflow Freelance (V4.0 — Pure Gemini 4)

Dokumen ini adalah **panduan resmi** pembagian kerja model AI di `gemini-cli` untuk membangun website statis berstandar Awwwards / Framer / Webflow dengan stack **Astro 5 + Svelte 5 Islands + Tailwind CSS v4 + Cloudflare Pages + `pnpm`**.

---

## 🏆 STRATEGI INTI: Murni `Gemini 4 Neon` + `Gemini 4 Hydrogen`

Kita tidak menggunakan `Orchestrator`, `Argon 4`, `Gemini 3.8 Flash`, maupun `Hydrogen (low/xhigh)`. Seluruh rantai produksi dikendalikan secara presisi hanya dengan dua model dan pengaturan `thinking_level` yang tegas:

1. **`Gemini 4 Neon (high)` — Strategist, Voice, Design DNA & Security:**
   - Menangani tugas yang menuntut selera tinggi dan penalaran dalam: riset brand/B2C & *Taste Dials* (Stage 0), penulisan copy manusiawi lintas industri (Stage 1B), penguncian arsitektur visual `DESIGN.md` & DOM blueprint (Stage 2), total redesign/recopywriting, serta *security hardening* & build final (Pass 3.5B).
2. **`Gemini 4 Neon (medium)` — Precision Production Builder:**
   - Merakit seluruh blueprint `DESIGN.md` + `stage2_output.md` menjadi kode bersih Astro 5 + Svelte 5 Runes + Tailwind v4 di **sesi baru (*fresh session*)**, serta menangani *surgical redesign* 1 komponen.
3. **`Gemini 4 Hydrogen (high)` — Structural Planner & Mechanical Auditor:**
   - Menangani riset B2B multi-URL berat (Stage 0), perancangan struktur sitemap & *Page Grammar* (Stage 1A), penyusunan PRD eksekutif klien (Stage 2.5), pembaruan *Memory Layer*, serta audit mekanis 17-poin & pembersihan *dead code* (Pass 3.5A via `hydrogen-auditor`).
4. **`Gemini 4 Hydrogen (medium)` — Micro-Polish & Admin Add-ons:**
   - Menangani edit teks/padding ringan, pembaruan administratif, dokumen serah terima, dan laporan berkala dengan biaya kuota minimal.

---

## 📊 Matriks Alokasi Model per Tahap Proyek (`gemini-cli`)

| Tahap & Nama Langkah | Model Terkunci | Thinking Level | Output Target & Aturan Kerja |
| :--- | :--- | :---: | :--- |
| **Stage 0: Discovery & Competitor Intel**<br>*(Psikografi pembeli, celah pesaing, Taste Dials)* | **`Gemini 4 Neon`** *(B2C / Luxury)*<br>**`Gemini 4 Hydrogen`** *(B2B multi-URL)* | `high` | Simpan ke `.dniwebcraft/stage0_intelligence.md`. Dilarang mengarang statistik atau testimoni. |
| **Stage 1A: Sitemap & Page Grammar**<br>*(Rute halaman, urutan seksi, brief copy, mode Footer)* | **`Gemini 4 Hydrogen`** | `high` | Simpan ke `.dniwebcraft/stage1a_architecture.md`. **Dilarang menulis naskah copy final di tahap ini.** |
| **Stage 1B: Massive Copywriting (EN/ID)**<br>*(Pakai skill global `copywriting-en` & `copywriting-id`)* | **`Gemini 4 Neon`** *(Primary — full MPA copy across all tiers)*<br>**`Claude Sonnet 5.5`** *(Optional Surgical Polish: Hero / Brand Story on Tier 3 Flagship)* | `high` / `medium` | Simpan naskah lengkap verbatim ke `.dniwebcraft/stage1b_copywriting.md`. Bebas slop, bebas dash, konsisten istilah. |
| **Stage 2: Design DNA & DOM Blueprint**<br>*(JIT 1 Preset, `@theme` v4, Island Map, kontrak WCAG)* | **`Gemini 4 Neon`** *(LOCKED)* | `high` | Kunci root `DESIGN.md`, `.dniwebcraft/stage2_output.md`, dan `.dniwebcraft/memory/context.md`. **DILARANG menulis kode `src/`. STOP setelah selesai.** |
| **Stage 2.5: Executive Client PRD** *(Opsional)*<br>*(Proposal bisnis non-teknis & persetujuan klien)* | **`Gemini 4 Hydrogen`** | `high` | Simpan ke `PROJECT_PRD_[Client].md` dengan batas lingkup, *Hard Launch Date*, dan *Sole Sign-Off Sovereign*. |
| **🛑 CRITICAL SWITCH: BUKA SESI BARU** | **Fresh Session `gemini-cli`** | — | **Wajib mulai sesi baru** sebelum Stage 3 agar bebas *context rot*. Konteks dibaca dari `GEMINI.md`, `DESIGN.md`, & `stage2_output.md`. |
| **Stage 3: Production Code Assembly (BUILD)**<br>*(Tier 1 UMKM / Tier 2 Bisnis / Tier 3 Storytelling)* | **`Gemini 4 Neon`** *(LOCKED)* | `medium` | Rakit `src/` (Astro 5, Tailwind v4, Svelte 5 Runes, 1:1 `*.data.js`, Bottom Dynamic Capsule, Adaptive Footer, Desktop Lenis + Mobile Native Scroll, Shift-Left Security). |
| **Stage 3.5A: Audit 17-Poin & Cleanup**<br>*(Dead code, syntax v4, class ganda, cek kepatuhan)* | **`Gemini 4 Hydrogen`**<br>*(`hydrogen-auditor`)* | `high` | Tulis `.dniwebcraft/refactor_audit.md`. **Dilarang mengubah desain visual.** Jaga Protected GSAP di Tier 3. |
| **Stage 3.5B: Security Hardening & Final Build**<br>*(`public/_headers`, sanitasi, audit `PUBLIC_*`, build)* | **`Gemini 4 Neon`** *(Fresh Session)* | `high` | Tutup celah keamanan, pasang `public/_headers` Cloudflare Pages, pastikan `pnpm run build` lolos 0 error & 0 warning. |
| **Standalone Redesign / Recopy (Proyek Lama)** | **`Gemini 4 Neon`** | `high` *(Blueprint / Recopy)*<br>`medium` *(Rebuild / Surgical)* | Gunakan `PROMPT_RECOPY_V4.md` dan `PROMPT_REDESIGN_V4.md` tanpa perlu mengisi intake dari nol. |
| **Micro-Polish & Admin Harian** | **`Gemini 4 Hydrogen`** | `medium` | Edit teks kecil, jarak, catatan memori, dan dokumen operasional. |
| **Studio R&D (Awwwards / Framer / Webflow Principle Extraction)** | **`Gemini 4 Argon`** | `high` / `medium` | Menghasilkan preset orisinal di `taste-presets/` — **DILARANG** dipakai untuk coding `src/` rutin. |

---

## 🛠️ Alur Operasional Praktis (`gemini-cli`)

```mermaid
flowchart TD
    A["Stage 0: Riset & Taste Dials (Neon high / Hydrogen high)"] --> B["Stage 1A: Sitemap & Page Grammar (Hydrogen high)"]
    B --> C["Stage 1B: Copywriting Global EN/ID (Neon high)"]
    C --> D["Stage 2: Kunci DESIGN.md & Blueprint (Neon high)"]
    D --> E["Stage 2.5 (Opsional): Client PRD (Hydrogen high)"]
    E --> F["🛑 Tutup Sesi Lama -> Buka Fresh Session"]
    F --> G["Stage 3: Production Build 3-Tier (Neon medium)"]
    G --> H["Stage 3.5A: Audit 17-Poin & Cleanup (Hydrogen high)"]
    H --> I["Stage 3.5B: Security Hardening & pnpm run build (Neon high)"]
    I --> J["Deploy ke Cloudflare Pages"]
```

### 3 Kaidah Penghematan & Kualitas Kuota
1. **Jangan Lompati `DESIGN.md`:** Menulis kode tanpa kontrak token dan kerangka DOM yang terkunci memicu revisi berulang yang boros kuota dan merusak konsistensi visual.
2. **Jangan Pernah Pakai `Hydrogen (xhigh)` atau `Hydrogen (low)` untuk Build:** `Neon (medium)` jauh lebih stabil untuk merakit tata letak responsif dan aturan Tailwind v4 dalam sekali jalan.
3. **Wajib Fresh Session di Stage 3 & Stage 3.5B:** Biarkan file di disk (`GEMINI.md`, `DESIGN.md`, `.dniwebcraft/memory/`) yang membawa memori, bukan riwayat chat panjang yang mulai kehilangan fokus.
