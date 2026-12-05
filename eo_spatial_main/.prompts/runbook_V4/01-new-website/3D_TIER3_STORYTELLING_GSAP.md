# 🎬 STAGE 3D: TIER 3 BRAND STORYTELLING WEBSITE

> **Alur Eksekusi Resmi Tier 3 (Choreography-First):**
> 1. **Stage 0B -> Stage 1A -> Stage 1B:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/04A_INTAKE_STORYTELLING_ID.md` atau `04B_INTAKE_STORYTELLING_EN.md`)*.
> 2. **Stage 2 (Step A) -> Pass 3A (Step B, set `ACTIVE_ADDONS`) -> Pass 3B (Step C) -> Audit (Step D):** Jalankan langsung dari **[`.prompts/STORYTELLING_GSAP_v4.md`](../../STORYTELLING_GSAP_v4.md)** dengan pagar lingkup Tier 3 di bawah ini.

## Pagar Lingkup Tier 3 Brand Storytelling
- **Halaman:** Hingga **4 halaman kustom** (Beranda, Tentang, Layanan/Karya, Kontak).
- **Koreografi Scroll (Desktop Only):** **1 hingga 3 momen GSAP ScrollTrigger / viewport SplitText** per halaman dari menu teruji di `.prompts/STORYTELLING_GSAP_v4.md` (`pinned-narrative-split`, `horizontal-showcase-track`, `scrubbed-curtain-stage`, `viewport-splittext`, `staggered-chapter-reveal`).
- **Mobile & CWV:** **Mobile 100% Native Scroll** (zero Lenis & zero JS pin/scrub pada `<768px` atau perangkat sentuh), **Hero LCP 100% pure CSS/SSR (`opacity: 1`)**, Interaction-Deferred Loader via global skill `gsap-cwv-optimizer`.
- **Standard SEO Bawaan (Growth Partner Default):** `SEOHead.astro`, canonical, `@astrojs/sitemap`, OpenGraph/Twitter preview, branded `404.astro` (`noindex, follow`), clean `robots.txt`, `public/_headers`, stripped `<meta name="generator">`, `html.reveal-ready` reveal guard, plus **1 core entity JSON-LD di beranda + `BreadcrumbList` antarhalaman**. *(Riset keyword, multi-schema `@graph`, `llms.txt` AEO, serta setup GSC/Bing hanya dijalankan bila Add-on `02_ADDON_SEO_FULL.md` aktif.)*
- **Komponen Interaktif (Svelte 5):** Termasuk **0 hingga 4 komponen interaktif Svelte 5 Runes** (`client:visible`/`client:idle`) bila relevan dengan kebutuhan bisnis (kalkulator estimasi, filter visual, perbandingan sebelum/sesudah), hasil pilihan langsung terhubung ke WhatsApp / Email.
- **Kalibrasi POV (`BRAND_STORYTELLING_POV`):** Gunakan takaran **50% Dunia Brand & Craft · 50% Pengalaman Pengunjung** (*Show, Don't Boast*, wibawa tenang tanpa hard-selling maupun pamer ego kosong) sesuai kunci Stage 0B & Stage 1A di `00_CORE_PIPELINE.md`.
- **Aturan Bahasa Klien:** Jangan menyebut istilah teknis `GSAP`, `Lenis`, `ScrollTrigger`, `SplitText`, `Svelte`, atau `WebGL` di naskah UI klien.
