# 🛠️ STAGE 3A-3: UMKM T3 ADMIN PANEL | PRO ADMIN PANEL CMS KATALOG

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/01_INTAKE_UMKM_KATALOG_ID.md`, pilih `T3_ADMIN_PANEL`)*.
> 2. **Stage 3 (Build, Fresh Session `Gemini 4 Neon high` untuk UI/layout · `Codex / GPT-6` untuk arsitektur Admin Panel CMS, API/D1 auth & Svelte 5 Runes logic):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** 3 halaman inti + halaman detail & link unik untuk setiap produk (`/produk/[slug]`) + Panel Admin CMS berbasis browser (upload foto produk, atur stok & promo mandiri) + filter kategori, pencarian cepat, banner promo berjalan (hover-pause + reduced-motion safe), keranjang belanja multi-item ke WhatsApp, QRIS/rekening, & Store Notice (`FAQPage` JSON-LD).
- **Stack & Motion:** Astro 5 + **Svelte 5 Runes Island** (katalog/keranjang WA + panel admin CMS sesuai arsitektur penyimpanan `DESIGN.md`) · Pure Tailwind v4 · Desktop Lenis + CSS Ringan (**ZERO GSAP**) · Mobile Native Scroll.

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA]
Load plugin skill: `logic-test` (run zero-dep `node --test` on Admin auth/CSRF helpers, input/upload validators, WhatsApp cart builder, and `safeJsonLd`/`sanitizeUrl`).
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, and `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` (plus ONLY the `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STAGE 3A-3 (UMKM T3 ADMIN PANEL CMS KATALOG · ZERO GSAP):
1. STOREFRONT + UNIQUE PRODUCT PAGES + ADMIN PANEL CMS LOCK:
   - Adapt the existing starter shell (`ACTIVE_PROJECTS/_TEMPLATE_PROJECT/` if initialized) and build 3 core pages + dynamic/static unique product detail pages (`/produk/[slug]`) with per-product OpenGraph preview tags and XSS-safe JSON-LD (`safeJsonLd`).
   - Build the browser-based Catalog Admin Panel mapped in `DESIGN.md` for product CRUD, image upload/management, stock toggle, and promo banner text: enforce fail-closed server/edge auth (`HttpOnly; Secure; SameSite` cookies), `Origin`/`Referer` CSRF verification on mutations, strict schema/allowlisted field validation (no raw `request.json()` spreading), raster-only image uploads (`image/webp|jpeg|png|avif`, STRICTLY BAN SVG, size cap, random UUID filenames), parameterized D1 `.bind()`, ZERO admin secrets in `PUBLIC_*` env vars, and `noindex, nofollow` on `/admin` routes.
   - Mount lightweight Svelte 5 Runes (`$props`, `$state`, `$state.raw`, `$derived`, keyed `{#each}`) storefront islands (`client:visible`/`client:idle`, minimal serialized props) for fast search (`.trim()`), category filter, and multi-item WhatsApp cart drawer (`data-lenis-prevent overscroll-contain`, `tabular-nums`, digits-only WA phone sanitization).
   - Include Store Notice (`FAQPage` JSON-LD), embedded QRIS/bank details, and a clean promo marquee paused on hover and disabled under `prefers-reduced-motion: reduce`.
2. INHERITED V4.0 BASELINE & VERIFICATION (`GEMINI.md` & `03_STAGE_BUILD.md`):
   - Strictly obey Tailwind v4 (`@theme`, zero v3 syntax/`transition-all`), Growth Partner free SEO hygiene (`canonical`, `@astrojs/sitemap` excluding `/admin`, OG/Twitter, branded `404`, `public/_headers`, `robots.txt` with `Disallow: /admin`, stripped `<meta name="generator">`), Desktop-only Lenis + Pure CSS (`ZERO GSAP`, `html.reveal-ready`, `overflow-x-clip`, `scroll-mt-24`, Bottom Dynamic Capsule + `pb-24 md:pb-0`), and Clean Security.
   - Scope Lock: Implement paid add-ons ONLY if listed in `ACTIVE_ADDONS` (merge schemas cleanly without duplicating JSON-LD).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=2` (0 errors) with an Execution Evidence Summary.
```
