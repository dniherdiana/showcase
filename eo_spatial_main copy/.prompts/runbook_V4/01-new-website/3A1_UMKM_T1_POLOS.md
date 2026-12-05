# 🛍️ STAGE 3A-1: UMKM T1 POLOS | BASIC KATALOG UMKM

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/01_INTAKE_UMKM_KATALOG_ID.md`, pilih `T1_POLOS`)*.
> 2. **Stage 3 (Build, Fresh Session `Gemini 4 Neon medium`):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** 3 halaman statis (Beranda, Daftar Menu/Produk 15 hingga 20 item awal, Cara Pesan) + tombol pesan langsung WhatsApp + info QRIS & rekening bank + Google Maps + Store Notice (`FAQPage` JSON-LD).
- **Stack & Motion:** **100% Static `.astro` (0 Svelte)** · Pure Tailwind v4 · Desktop Lenis + CSS Ringan (**ZERO GSAP**) · Mobile Native Scroll.

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA]
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, and `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` (plus ONLY the `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STAGE 3A-1 (UMKM T1 POLOS | BASIC KATALOG UMKM · 100% STATIC · ZERO GSAP):
1. ARCHITECTURE & SCOPE LOCK:
   - Adapt the existing starter shell (`ACTIVE_PROJECTS/_TEMPLATE_PROJECT/` if initialized) and build 3 clean static `.astro` pages (Beranda, Menu/Produk, Cara Pesan) + 1:1 sibling `*.data.js` files. **STRICTLY ZERO `.svelte` islands** (100% 0-JS static catalog).
   - Render 15 to 20 initial items cleanly with crisp scannable hierarchy, contextual per-item WhatsApp order buttons (`https://wa.me/...` with pre-filled item name, `rel="noopener noreferrer"`), embedded QRIS + bank account details on the order section/page, and physical location with Google Maps directions.
   - Include `StoreNotice.astro` + `StoreNotice.data.js` with 100% synced `FAQPage` JSON-LD (zero cloaking).
2. INHERITED V4.0 BASELINE & VERIFICATION (`GEMINI.md` & `03_STAGE_BUILD.md`):
   - Strictly obey Tailwind v4 (`@theme`, zero v3 syntax/`transition-all`), Growth Partner free SEO hygiene (`canonical`, `@astrojs/sitemap`, OG/Twitter, branded `404`, `public/_headers`, `robots.txt`, stripped `<meta name="generator">`), Desktop-only Lenis + Pure CSS (`ZERO GSAP`, `html.reveal-ready`, `overflow-x-clip`, `scroll-mt-24`, Bottom Dynamic Capsule + `pb-24 md:pb-0`), and Clean Security.
   - Scope Lock: Implement paid add-ons ONLY if listed in `ACTIVE_ADDONS` (merge schemas cleanly without duplicating JSON-LD).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=1` (0 errors) with an Execution Evidence Summary.
```
