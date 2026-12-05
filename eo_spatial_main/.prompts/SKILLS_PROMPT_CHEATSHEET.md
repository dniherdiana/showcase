# 🎯 CHEAT SHEET: PROMPT TRIGGER SKILLS V4.0 (`gemini-cli`)

Panduan cepat pemicu **7 skill global aktif** di `~/.gemini/config/skills/`. Seluruh *skill* berikut diselaraskan 100% dengan **`GEMINI.md` V4.0**, **Tiers 1 to 2 & UMKM** (`Tier 1 LP/UMKM`, `Tier 2 Bisnis`: Pure CSS + Desktop Lenis · Zero GSAP), **Tier 3 Brand Storytelling & Custom (`.prompts/STORYTELLING_GSAP_v4.md`: Protected GSAP + Desktop Lenis)**, **Mobile Native Scroll**, Astro 5 + Svelte 5 Runes (maks 4 komponen/website) + Tailwind v4, dan *Clean Security*.

---

## ✍️ 1. FASE COPYWRITING & TRANSCREATION (STAGE 1B / RECOPY / CMS)

### A. Copywriting Bahasa Inggris (`copywriting-en`)
- **Model:** `Codex / GPT-6` *(Primary, 2-pass separate ID/EN)* · `Gemini 4 Neon (high)` *(Fallback in `gemini-cli`)*
> **Prompt:**
> "Baca `GEMINI.md` dan aktifkan skill `copywriting-en`. Tulis naskah final untuk bagian [NAMA SEKSI] berdasarkan fakta terverifikasi klien di [SUMBER DATA/INTAKE]. Patuhi Spoken Test, bahasa awam yang jernih (register konsisten, tanpa dinding poin proposal kaku atau jargon teknis tak perlu), ketepatan sebutan audiens lintas industri, syarat batas wajar pada klaim gratis, 2-Pass Edit & anti-pengulangan lintas seksi, Heading-First (tanpa eyebrow), nol em/en-dash, rentang angka alami (`7 to 10 days`), dan tanpa data rekaan."

### B. Copywriting Bahasa Indonesia (`copywriting-id`)
- **Model:** `Codex / GPT-6` *(Primary, 2-pass separate ID/EN)* · `Gemini 4 Neon (high)` *(Fallback in `gemini-cli`)*
> **Prompt:**
> "Baca `GEMINI.md` dan aktifkan skill `copywriting-id`. Tulis transcreation Indonesia yang membumi untuk bagian [NAMA SEKSI] dari fakta terverifikasi di [SUMBER DATA/INTAKE]. Patuhi bahasa orang awam yang mudah dipahami (register konsisten, tanpa kata benda birokratis/jargon teknis/calque Inggris), ketepatan sebutan audiens lintas industri, batas pemakaian wajar pada klaim gratis, 2-Pass Edit & anti-pengulangan lintas seksi, maks 1 `"Anda"` per kalimat, Heading-First, nol em/en-dash, nol kontras palsu (`bukan sekadar`), rentang angka lisan (`15 hingga 20 menu`), dan satu versi final terbaik."

---

## 🏗️ 2. FASE PERAKITAN KODE ASTRO 5 + TAILWIND V4 (STAGE 3)

### A. Animasi Storytelling Khusus Tier 3 Brand Storytelling & Custom (`gsap-cwv-optimizer`)
- **Model:** `Gemini 4 Neon (xhigh)` *(Step A Blueprint & Step C Pass 3B GSAP)* | *Khusus `.prompts/STORYTELLING_GSAP_v4.md` (Tier 3 Brand Storytelling & Custom Scope); dilarang pada Tier 1, Tier 2, dan UMKM Katalog*
> **Prompt:**
> "Baca `GEMINI.md` dan `DESIGN.md`. Aktifkan skill `gsap-cwv-optimizer` untuk memasang koreografi `ScrollTrigger` (dan `SplitText` below-the-fold bila diperlukan) di `src/scripts/GsapMotion.ts` yang tersinkronisasi dengan Desktop Lenis (`window.innerWidth >= 768 && !isTouchDevice`, `Zero-TBT` deferred loader). Pastikan Mobile tetap native scroll tanpa Lenis dan Hero LCP bebas `opacity: 0`."

### B. Cek Standar HTML/CSS/JS Modern (`modern-web-guidance`)
- **Model:** `Gemini 4 Neon (medium)` *(On-Demand sebelum membuat komponen interaktif/CSS baru)*
> **Prompt:**
> "Aktifkan skill `modern-web-guidance` menggunakan `pnpx` untuk memeriksa pola Baseline terbaru terkait [TOPIK: misal popover / container queries / scroll-driven CSS / accessible inputs]. Terapkan hasilnya sesuai `GEMINI.md` V4.0 (Astro 5, Svelte 5 Runes, Tailwind v4)."

---

## 🛡️ 3. FASE AUDIT, CWV & BROWSER VERIFICATION (STAGE 3.5A/B / ON-DEMAND)

### A. Audit Mekanis 17-Poin V4.0 (`hydrogen-auditor`)
- **Model:** `Gemini 4 Hydrogen (high)` *(Pass 3.5A)*
> **Prompt:**
> "Baca `GEMINI.md` dan `DESIGN.md`. Aktifkan skill `hydrogen-auditor`. Audit `src/` dan `public/` terhadap kontrak V4.0: sintaks Tailwind v4 murni (`bg-(--var)`), Astro `<Image />`, Svelte 5 Runes (maks 4 komponen/site), kepatuhan Motion & Intentional Craft (`data-cursor`, `data-motion`, custom `cubic-bezier`, ekstraksi hover/tombol `3+` ke `global.css` tanpa menumpulkan desain; T1 = CSS-only tanpa cursor JS & Zero GSAP; T2 = Pure CSS + Desktop Lenis + Contextual Cursor desktop-only via `hover: hover` & `pointer: fine`, Zero GSAP; T3 = jaga Protected GSAP + `gsap.quickTo()` cursor saat `STORYTELLING_GSAP_v4.md` aktif; `transform: translate3d()` GPU-only, `prefers-reduced-motion: reduce`, `overflow-x-clip`, `scroll-mt-24`, `data-lenis-prevent`), Mobile Native Scroll, Bottom Dynamic Capsule, Adaptive Footer, Anti-Slop copy, serta Clean Security (tanpa mengubah desain visual `DESIGN.md`)."

### B. Audit Anti-Penalti Google & SEO Math (`google-seo-shield`)
- **Model:** `Gemini 4 Hydrogen (high)` *(Pass 3.5A)* / `Gemini 4 Neon (high)` *(Pass 3.5B / Pre-Launch)*
> **Prompt:**
> "Aktifkan skill `google-seo-shield`. Periksa `src/`, `public/`, dan `./dist`: pastikan nol halaman *Scaled Content* seragam, E-E-A-T jujur (pisahkan simulasi vs klien nyata), nol URL placeholder (`example.com` atau link sosmed root saat rilis), `og:image`/JSON-LD valid, keselarasan trailing-slash `canonical`/`hreflang`/`sitemap-0.xml`/`BreadcrumbList`, nol konflik `robots.txt` vs `noindex`, serta proteksi `html.reveal-ready`. Jalankan `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch` setelah `pnpm run build`."

### C. Audit Browser Langsung, `axe-core` WCAG 2.2 AA, LCP & Pemulihan MCP (`chrome-mcp-audit`)
- **Model:** `Gemini 4 Hydrogen (high)` *(Pass 3.5A)* / `Gemini 4 Neon (high)` *(Pass 3.5B / On-Demand)*
> **Prompt:**
> "Aktifkan skill `chrome-mcp-audit` via Chrome DevTools MCP pada `[URL_LOKAL]`: (1) ambil snapshot & screenshot desktop + mobile 375px (cek nol overflow & Bottom Dynamic Capsule solid), (2) jalankan audit `axe-core` WCAG 2.2 AA (Snippet 5 / CLI `pnpx @axe-core/cli`) + Snippet 6 (Mobile Capsule, `<dialog data-lenis-prevent>`, keyboard focus & reveal trap), (3) jalankan performance trace LCP 4 subpart dan verifikasi Hero Astro `<Image />` memakai `loading=\"eager\"`, `fetchpriority=\"high\"`, `decoding=\"sync\"`. Jika koneksi MCP gagal (`--autoConnect` / `list_pages`), jalankan prosedur pemulihan di Seksi 4."

---

## 🧩 4. PLUGIN GUARDRAILS & SKILL MAINTENANCE ON-DEMAND (`byddlk-v4-guardrails`)

Terpasang global di `~/.gemini/config/plugins/byddlk-v4-guardrails/` (sumber terkelola di `plugins/byddlk-v4-guardrails/`, sinkronisasi via `bash ./plugins/sync-to-global.sh`). Hook deterministik berjalan otomatis di latar belakang (`pnpm`-only, Tailwind v4 + Svelte 5 + Anti-Slop `src/` guard, serta Secrets Stop Gate) tanpa menambah beban token `GEMINI.md`.

### A. Pre-Launch QA Gate (`pre-launch-qa`)
- **Model:** `Gemini 4 Neon (high)` *(Sebelum rilis produksi / migrasi staging -> domain resmi)*
> **Prompt:**
> "Aktifkan skill `pre-launch-qa` untuk domain produksi `[https://domainklien.com]` dengan cakupan SEO `[Standard | 02_SEO_FULL | 06_LOCAL_MAPS]`. Jalankan seluruh gerbang rilis (E-E-A-T & domain hygiene, `_headers`, `pnpm run build`, `audit-dist.mjs --strict-launch`, serta `axe-core` WCAG 2.2 AA & LCP)."

### B. Care Plan & Quick Update (`care-plan-update`)
- **Model:** `Gemini 4 Neon (medium)` *(Update konten/harga/foto/FAQ bulanan tanpa merusak desain)*
> **Prompt:**
> "Aktifkan skill `care-plan-update` untuk tiket klien berikut: `[TEMPEL PERMINTAAN KLIEN & PATH ASET]`. Lakukan perubahan bedah hanya pada target `*.data.js` dan komponen terkait tanpa menyentuh `global.css`, `[HUMAN-LOCKED]` copy, atau layout lain."

### C. Systematic Debugging (`diagnosing-bugs`)
- **Model:** `Gemini 4 Neon (high)` / `Codex / GPT-6` *(Bug hidrasi Svelte 5, Lenis/GSAP, Cloudflare D1/API, atau layout membandel)*
> **Prompt:**
> "Aktifkan skill `diagnosing-bugs` untuk gejala berikut: `[JELASKAN BUG / URL / ERROR]`. Buat langkah reproduksi MERAH terlebih dahulu sebelum menebak penyebab, isolasi akar masalahnya, terapkan perbaikan bedah, verifikasi HIJAU + `pnpm run build`, dan bersihkan log sementara."

### D. Dual-Axis Diff Code Review (`code-review`)
- **Model:** `Gemini 4 Neon (high)` / `Hydrogen (high)` / `Codex / GPT-6` *(Review cepat `git diff` / commit / PR sebelum commit atau deploy — pelengkap, bukan pengganti `hydrogen-auditor`)*
> **Prompt:**
> "Aktifkan skill `code-review` untuk meninjau perubahan terakhir (`git diff` / `[COMMIT/BRANCH/PR]`). Jalankan evaluasi 2 sumbu terpisah (Axis A: Standards, Bugs, Security & Anti-Bloat vs. Axis B: Spec, `DESIGN.md` & Scope) dengan output `file:line` dan 2 verdict terpisah (*No Blended Verdict*)."

### E. Post-Session Retrospective (`v4-retro`)
- **Model:** `Gemini 4 Neon (high)` *(Setelah proyek klien selesai atau setelah sesi audit/debugging berat untuk menyempurnakan `ENGINE/` secara terukur)*
> **Prompt:**
> "Aktifkan skill `v4-retro` untuk sesi/proyek `[NAMA PROYEK]`. Tinjau friksi nyata dari `.byddlk/refactor_audit.md`, `.byddlk/memory/decisions.jsonl`, dan riwayat perubahan, lalu usulkan maks 5 perbaikan berdampak tinggi untuk `ENGINE/` (tunggu persetujuan sebelum mengedit)."

### F. Zero-Dep Critical Logic Testing (`logic-test`)
- **Model:** `Codex / GPT-6` / `Gemini 4 Neon (high)` *(Khusus logika kritis: `safeJsonLd`, `sanitizeUrl`, kalkulator harga Svelte 5, parser Google Sheets UMKM T2, atau API/Auth D1 UMKM T3 — memakai `node --test`, 0 devDependencies)*
> **Prompt:**
> "Aktifkan skill `logic-test` untuk modul `[src/utils/... atau API handler]`. Buat pengujian RED->GREEN menggunakan `node --test` bawaan Node.js (happy path, edge case, input berbahaya/malicious, dan fallback) tanpa menambah package baru, lalu lampirkan hasil `node --test` di Execution Evidence Block."

### G. Workflow & Runbook Router (`v4-router`)
- **Model:** `Gemini 4 Neon (medium)` *(Ketika ragu harus pakai runbook, model, atau skill yang mana untuk kasus klien tertentu)*
> **Prompt:**
> "Aktifkan skill `v4-router`. Skenario klien saya: `[JELASKAN KEBUTUHAN KLIEN/TUGAS]`. Tunjukkan file runbook yang tepat, model + thinking level sesuai `GEMINI.md`, skill yang relevan, dan langkah pertama yang harus dijalankan."
