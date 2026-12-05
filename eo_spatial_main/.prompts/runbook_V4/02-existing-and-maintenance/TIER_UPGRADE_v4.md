# UTIL 07: MODULAR TIER UPGRADE (LP -> T2 · T2 -> T3 Storytelling · UMKM T1 -> T2/T3 · +2 Interactive Add-on)

- **Tujuan:** Memenuhi janji *Modular Growth* di `pricing.astro`: klien yang sudah punya website byDDLK cukup membayar **selisih harga** untuk naik tier **tanpa membangun ulang website dari nol**.
- **Aturan Emas (Zero Rebuild):** Pertahankan `DESIGN.md`, `src/styles/global.css`, palet warna, tipografi, `Navbar`, `Footer`, aset gambar, dan halaman yang sudah live & disetujui klien. Hanya tambahkan halaman atau modul yang dibutuhkan oleh tier tujuan.
- **V4.0 Guardrail Hook (`02_STAGE_DESIGN_DNA.md` & `GEMINI.md`):** Preserve `[HUMAN-LOCKED]` `*.data.js` strings verbatim (if copy is added/edited, use 2-pass separate ID/EN), forbid stripping concrete client operational details for card symmetry (Logo-Swap protection), obey Tier-Aware Calibration (`T1` `38px to 52px` zero magnetic cursor, `T2` `48px to 68px` + desktop GPU micro-craft, `T3` expressive display + `TIER_3_MOTION_CONTRACT`), ban eyebrows/pill badges/ping dots/glow blobs/hamburger menus/Hero LCP preloader delays while keeping Awwwards quiet craft, and enforce Astro 5, Svelte 5 Runes, Tailwind v4 `@theme` (zero `tailwind.config.*`), desktop-only Lenis, `375px` native scroll, and `pb-24 md:pb-0` Bottom Dynamic Capsule clearance.
- **Model Routing:**
  - Copywriting halaman baru: **`Codex / GPT-6`** (2-pass separate ID/EN)
  - UI/visual upgrade & blueprint (`LP -> T2`, `T2 -> T3`): **`Gemini 4 Neon (high)`**
  - Mechanical code cleanup & wiring (`UMKM T1 -> T2/T3`, `+2 Add-on`, `rg`/build): **`Gemini 4 Neon (medium)`**

---

## 🔵 JALUR A: UPGRADE `Tier 1 Landing Page` -> `Tier 2 Website Bisnis` (+3 Halaman)

```text
Load global skills: `copywriting-id` and/or `copywriting-en`.
Read ONLY: `GEMINI.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, `DESIGN.md`, `src/styles/global.css`, `src/pages/index.astro`, `src/components/common/Navbar.astro`, `src/components/common/Footer.astro`, and the client's upgrade notes / `.prompts/01-intake/03A_INTAKE_BISNIS_ID.md` (or `03B` EN).

EXECUTE MODULAR UPGRADE (LP -> TIER 2 WEBSITE BISNIS · ZERO REBUILD):
1. PRESERVE EXISTING FOUNDATION: Do NOT redesign `global.css`, color/font tokens, or break the live homepage (`/`). Update `/` ONLY where section links or CTAs should point cleanly to the new pages.
2. ADD UP TO 3 NEW PAGES (e.g., `/about`, `/services`, `/contact` or `/work`):
   - Follow Customer-is-Hero & Operational Proof (`About` explains how the business's working standards benefit the customer; zero vanity fluff, zero em/en-dashes, Heading-First).
   - Pair every new section 1:1 with sibling `*.data.js` inside `src/components/[route]Page/`.
   - Ensure 8-axis silhouette uniqueness against `/` while consuming 100% existing `DESIGN.md` tokens.
   - Keep static sections 100% `.astro` + mount 0 to 2 optional Svelte 5 Runes islands (`client:visible`/`client:idle`) only if mapped in the upgrade brief (Zero GSAP, Desktop Lenis + Pure CSS ringan, `overflow-x-clip`, `scroll-mt-24`).
3. UPDATE SHELL & SEO:
   - Update `Navbar.data.js` (Desktop + Mobile Bottom Dynamic Capsule) and `Footer.data.js` with the new routes.
   - Add 1 verified core entity JSON-LD (`Organization` or `LocalBusiness`) on `/` + per-page `<title>`, `<meta name="description">`, `canonical`, and OpenGraph tags.
4. VERIFY: Run `03_STAGE_BUILD.md` Hard Compliance `rg` checks, confirm `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=2` (0 errors).
```

---

## 🟢 JALUR B: UPGRADE `Tier 2 Website Bisnis` -> `Tier 3 Brand Storytelling` (Protected GSAP + Hingga 4 Fitur Interaktif)

```text
Load global skill: `gsap-cwv-optimizer`.
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.prompts/STORYTELLING_GSAP_v4.md`, `package.json`, `src/layouts/Layout.astro`, `src/styles/global.css`, and the client's storytelling upgrade notes (`.prompts/01-intake/04A_INTAKE_STORYTELLING_ID.md` or `04B` EN).

EXECUTE MODULAR UPGRADE (TIER 2 BISNIS -> TIER 3 BRAND STORYTELLING · ZERO REBUILD):
1. PRESERVE ALL 4 EXISTING PAGES & TOKENS: Keep existing routes, copy, `DESIGN.md` color/font tokens, Navbar, and Footer intact.
2. ADD `data-motion="..."` HOOKS TO 1 to 3 SELECTED SECTIONS: Apply the exact DOM wrappers from `.prompts/STORYTELLING_GSAP_v4.md` Section 01 (`overflow-x-clip`, zero Hero LCP `opacity: 0`).
3. WIRE PROTECTED GSAP (`src/scripts/GsapMotion.ts` + Interaction-Deferred Loader in `Layout.astro`) synced with Desktop-only Lenis inside `gsap.matchMedia()` for `(min-width: 768px) and (prefers-reduced-motion: no-preference)` + non-touch guard. Mobile MUST stay 100% native scroll.
4. OPTIONAL INTERACTIVE EXPANSION: Add up to 2 additional Svelte 5 Runes islands (max 4 total per site) if requested in the upgrade brief (`client:visible`/`client:idle`).
5. VERIFY: Run `.prompts/02-core-stages/03_STAGE_BUILD.md` `rg` checks, confirm `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=3` (0 errors).
```

---

## 🧩 JALUR D: TAMBAH ADD-ON `Additional Interactive Features (+2)` pada LP atau T2

Gunakan resep lengkap di **[`.prompts/03-expansion-modules/14_ADDON_INTERACTIVE_MODULE.md`](../../03-expansion-modules/14_ADDON_INTERACTIVE_MODULE.md)** (membawa LP dari `0 -> 2` atau T2 dari `2 -> 4`, batas keras maksimal 4 komponen interaktif per website, ZERO GSAP).

---

## 🛍️ JALUR C: UPGRADE `UMKM T1 Polos` -> `T2 Google Sheets` atau `T3 Admin Panel`

```text
Read ONLY: `GEMINI.md`, `DESIGN.md`, `package.json`, `src/styles/global.css`, existing catalog components in `src/components/`, and `.prompts/runbook_V4/01-new-website/3A2_UMKM_T2_SHEETS.md` (for T2) or `3A3_UMKM_T3_ADMIN_PANEL.md` (for T3).

EXECUTE MODULAR UPGRADE (UMKM KATALOG UPGRADE · ZERO REBUILD):
1. PRESERVE BRANDING & STATIC SHELLS: Keep existing `DESIGN.md` tokens, Hero, Store Notice (`FAQPage` JSON-LD), QRIS/bank info, Navbar, and Footer intact.
2. UPGRADE DATA & INTERACTIVE LAYER ONLY:
   - If upgrading to **T2 Google Sheets**: Replace the static product grid with the Google Sheets adapter (with seed fallback) + 1 Svelte 5 Runes island (`client:visible`/`client:idle`) for live search, category filter, and multi-item WhatsApp cart drawer (`data-lenis-prevent overscroll-contain`).
   - If upgrading to **T3 Admin Panel CMS**: Add unique `/produk/[slug]` detail pages + browser-based Admin Panel CMS (with auth boundary, `noindex`, `robots.txt` disallow, parameterized D1 `.bind()`, zero `PUBLIC_*` secret leaks) + search/filter/WhatsApp cart island.
3. Keep Desktop Lenis + Pure CSS ringan (ZERO GSAP) and Mobile Native Scroll.
4. VERIFY: Run `03_STAGE_BUILD.md` `rg` checks, confirm `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=2` (0 errors).
```
