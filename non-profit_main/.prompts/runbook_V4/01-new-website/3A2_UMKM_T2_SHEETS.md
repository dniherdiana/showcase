# 📊 STAGE 3A-2: UMKM T2 GOOGLE SHEETS | ADVANCED SPREADSHEET KATALOG

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/01_INTAKE_UMKM_KATALOG_ID.md`, pilih `T2_SHEETS`)*.
> 2. **Stage 3 (Build, Fresh Session `Gemini 4 Neon high` untuk UI/layout · `Codex / GPT-6` untuk integrasi Google Sheets API, Svelte 5 Runes filter/cart & edge-case state):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** Katalog terhubung ke Google Sheets (ubah harga, stok, & tambah produk langsung dari HP, hingga 40 produk awal) + kolom pencarian + filter kategori + keranjang belanja multi-item otomatis ke WhatsApp + banner promo statis + info QRIS/rekening + Store Notice (`FAQPage` JSON-LD).
- **Stack & Motion:** Astro 5 Static-First + **Svelte 5 Runes Island (`CatalogInteractive.svelte`, `client:visible`/`client:idle`)** · Pure Tailwind v4 · Desktop Lenis + CSS Ringan (**ZERO GSAP**) · Mobile Native Scroll.

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA]
Load plugin skill: `logic-test` (run zero-dep `node --test` on the Google Sheets parser/fallback, WhatsApp cart/order builder, and `safeJsonLd`/`sanitizeUrl`).
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, and `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` (plus ONLY the `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STAGE 3A-2 (UMKM T2 GOOGLE SHEETS | ADVANCED SPREADSHEET KATALOG · ZERO GSAP):
1. GOOGLE SHEETS + SVELTE 5 INTERACTIVE CATALOG LOCK:
   - Adapt the existing starter shell (`ACTIVE_PROJECTS/_TEMPLATE_PROJECT/` if initialized) and keep all static shells, hero, promo banner, payment info (QRIS & bank account), Store Notice (`FAQPage` JSON-LD via `safeJsonLd`), and footer 100% 0-JS `.astro` with 1:1 sibling `*.data.js` files.
   - Build a clean Google Sheets data adapter (published CSV/JSON endpoint via env/config with strict schema/type validation, URL protocol allowlist, safe fallback to verified seed data, and `AbortController` fetch cleanup so build & offline preview never crash).
   - Mount 1 focused Svelte 5 Runes (`$props`, `$state`, `$state.raw` for read-only product rows, `$derived` over `$effect`, keyed `{#each}`) catalog island (`client:visible` or `client:idle`, NEVER blanket `client:load`, minimal serialized props) delivering: live search input (`.trim()`), category filter pills, out-of-stock handling, and a multi-item WhatsApp cart drawer (`data-lenis-prevent overscroll-contain`) with automatic IDR subtotal (`tabular-nums`) and formatted WhatsApp order link (digits-only phone sanitization, `rel="noopener noreferrer"`), hiding Mobile Bottom Dynamic Capsule cleanly when open.
2. INHERITED V4.0 BASELINE & VERIFICATION (`GEMINI.md` & `03_STAGE_BUILD.md`):
   - Strictly obey Tailwind v4 (`@theme`, zero v3 syntax/`transition-all`), Growth Partner free SEO hygiene (`canonical`, `@astrojs/sitemap`, OG/Twitter, branded `404`, `public/_headers` with CSP allowing Google Sheets read origin if client-fetched, `robots.txt`, stripped `<meta name="generator">`), Desktop-only Lenis + Pure CSS (`ZERO GSAP`, `html.reveal-ready`, `overflow-x-clip`, `scroll-mt-24`, Bottom Dynamic Capsule + `pb-24 md:pb-0`), and Clean Security.
   - Scope Lock: Implement paid add-ons ONLY if listed in `ACTIVE_ADDONS` (merge schemas cleanly without duplicating JSON-LD).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=2` (0 errors) with an Execution Evidence Summary.
```
