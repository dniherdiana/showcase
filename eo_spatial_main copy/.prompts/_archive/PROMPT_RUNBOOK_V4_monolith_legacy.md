# ⚡ PROMPT RUNBOOK V4.0: DAILY EXECUTION COCKPIT (`gemini-cli`)

> **Reference Manual & SOP:** `prompt/PANDUAN_REFERENSI_V4.md` | **Root Constitution:** `GEMINI.md`

| Stage | Model (`gemini-cli`) | Thinking | Output Artifact |
| :--- | :--- | :---: | :--- |
| **Stage 0** (Intel & Taste Dials) | `Gemini 4 Neon` | `medium` | `.byddlk/stage0_intelligence.md` |
| **Stage 1A** (Sitemap & Page Grammar) | `Gemini 4 Neon` | `high` | `.byddlk/stage1a_architecture.md` |
| **Stage 1B** (Massive Copywriting) | `Gemini 4 Neon` | `high` | `.byddlk/stage1b_copywriting.md` |
| **Stage 2** (Design DNA & Preset Lock) | `Gemini 4 Neon` *(LOCKED, NO `src/` code)* | `xhigh` | `DESIGN.md` + `.byddlk/stage2_output.md` |
| **Stage 2.5** (Client PRD, Optional) | `Gemini 4 Neon` | `medium` | `PROJECT_PRD_[ClientName].md` |
| **Stage 3** (Full UI Build, **Fresh Session**) | `Gemini 4 Neon` *(All 3 Tiers: Pure CSS + Desktop Lenis · Zero GSAP)* | `high` | Production `src/` + `public/_headers` + `robots.txt` |
| **Stage 3.5A** (Gatekeeper Audit & Cleanup) | `Gemini 4 Neon` or `Gemini 4 Argon` (`hydrogen-auditor` + `chrome-mcp-audit`) | `high` | `.byddlk/refactor_audit.md` |
| **Stage 3.5B** (Security Hardening & Final Build) | `Gemini 4 Neon` *(Fresh Session)* | `high` | Verified `public/_headers` + 0-error `pnpm run build` |
| **Standalone: High-Rate Storytelling (GSAP)** | `prompt/STORYTELLING_GSAP_v4.md` *(Custom Quote Only)* | `xhigh`/`high` | Isolated GSAP-First Blueprint -> 2-Pass Build -> Protected GSAP |

## Stage 0: Intake & Scope Intelligence
### 0A. Standard 4-Track Client Intake (UMKM / LP / Website Bisnis / Website Interaktif)
**Model:** `Gemini 4 Neon (medium)` | **Prasyarat:** 1 file intake terisi (`01_INTAKE_UMKM_KATALOG_ID.md`, `02A`/`02B` LP, `03A`/`03B` Bisnis, atau `04A`/`04B` Interaktif) | **Output:** `.byddlk/stage0_intelligence.md`
```text
Act as a Principal Market Intelligence Analyst and Conversion Strategist for byDDLK.

Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` (Section 04 Customer Intelligence & Section 05 Competitor Exploitation) and the completed client intake from `.prompts/01-intake/[NAMA_FILE_INTAKE].md`.

EXECUTE STAGE 0 (CUSTOMER CLARITY, OPERATIONAL PROOF & COMPETITIVE INTELLIGENCE):
1. BUYER PROFILE & REAL NEEDS: Who is visiting this site, what exact problem or need brings them here, and what practical questions must be answered so they feel satisfied and confident before inquiring?
2. 5 FRICTION ANXIETIES & OPERATIONAL PROOF: List 5 concrete hesitations blocking inquiry/order and match each with real Operational Proof from the intake (clear process, quality standards, specs, deliverables, warranties — never fabricate vanity stats or awards).
3. COMPETITOR WEAKNESS & DESIGN DNA EXPLOITATION: Dissect 2 peers/competitors (extract live DNA via `pnpm dlx @superdesign/cli extract-website --url <url> --design-md` if URLs exist). Expose 2 clarity/business gaps + 2 visual/UX flaws per competitor and write 3 direct counter-attack vectors framed positively around customer clarity.
4. TASTE DIALS CALIBRATION: Compute VARIANCE (1-10), MOTION (1-10, capped to Pure CSS + Desktop Lenis for all 3 standard tiers + UMKM), DENSITY (1-10) with reasons, and define the single focal clarity anchor.
5. SAVE OUTPUT: Compile complete intelligence briefing into `.byddlk/stage0_intelligence.md`.
```

### 0B. Custom High-Rate Flagship / Storytelling Intake *(Custom Quote Only)*
**Model:** `Gemini 4 Neon (medium)` | **Prasyarat:** Intake Bisnis + 5 pertanyaan Storytelling Discovery di `STORYTELLING_GSAP_v4.md` | **Output:** `.byddlk/stage0_intelligence.md`
```text
Act as a Creative Strategist and Conversion Psychologist for byDDLK.

Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` (Section 04 & 05), `.prompts/STORYTELLING_GSAP_v4.md` (Section 00 Discovery), and the completed intake brief.

EXECUTE STAGE 0 (BRAND ATMOSPHERE, CUSTOMER CLARITY & STORYTELLING INTELLIGENCE):
1. AUDIENCE & EMOTIONAL CATALYST: Target visitor profile, what confidence or experience they seek, and the main skepticism the site must resolve through Operational Proof and brand craft.
2. BRAND STANDARDS & VISUAL METAPHOR: Convert the brand's standards and spatial/editorial references into concrete UI rules (whitespace pacing, typography scale, color pigment, tactile texture) without sacrificing clarity or CTA visibility.
3. TASTE DIALS & VISUAL BENCHMARKS: Compute VARIANCE (1-10), MOTION (1-10), DENSITY (1-10), and dissect visual references (extract via `@superdesign/cli` if URLs exist; never invent stats).
4. SAVE OUTPUT: Compile complete intelligence briefing into `.byddlk/stage0_intelligence.md`.
```

## Stage 1A: Discovery & Sitemap Architecture
**Model:** `Gemini 4 Neon (high)` | **Prasyarat:** `.byddlk/stage0_intelligence.md` | **Output:** `.byddlk/stage1a_architecture.md`
```text
Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` and `.byddlk/stage0_intelligence.md`.

EXECUTE STAGE 1A (SITEMAP TOPOLOGY & SECTION STRATEGY):
1. Consume locked Taste Dials (Variance, Motion, Density) and "WOW" Anchor from `stage0_intelligence.md`.
2. Formulate a dynamic MPA sitemap (1 to 5+ pages, or single-page if dictated by tier) with ordered section topologies and locked `PAGE_GRAMMAR` + `ADAPTIVE_FOOTER_MODE`.
3. Every section MUST resolve a Stage 0 buyer anxiety or exploit a competitor gap. Do NOT write final copywriting here.
4. If migrating an old domain, include a 301 Redirect Preservation Map for high-equity URLs.
5. Save complete architecture contract to `.byddlk/stage1a_architecture.md`.
```

## Stage 1B: Massive Copywriting
**Model:** `Gemini 4 Neon (high)` | **Prasyarat:** `stage0` + `stage1a` | **Output:** `.byddlk/stage1b_copywriting.md`
```text
Load global skills: `copywriting-en` and `copywriting-id`.
Read ONLY: `GEMINI.md`, `.byddlk/stage0_intelligence.md`, `.byddlk/stage1a_architecture.md`, and `.prompts/02-core-stages/01B_STAGE_MASSIVE_COPYWRITING.md`.

ROLE: Voice Director & Multi-Industry Copywriter (Gemini 4 Neon high).
TASK: Write complete verbatim website copy for every route and section in `stage1a_architecture.md`, calibrated to client industry and price tier.

MANDATORY LAWS:
1. NATIVE TRANSCREATION & BRAND ISOLATION: Write ID / EN independently from verified facts (preserving intentional market asymmetry); lock client POV (`saya`/`kami`, `I`/`we`), avoid repetitive "Anda", never leak studio/prior-client voice.
2. SPOKEN TEST & SIGH OF RELIEF: Sound calm, specific, warm, and low-pressure; replace defensive phrasing ("tanpa biaya tersembunyi", "no hidden fees") with positive upfront clarity.
3. HARD ANTI-SLOP GATE: Heading-First (zero eyebrows above `<h1>`/`<h2>`/`<h3>`); zero em/en-dashes, hanging hyphens (` - `), or `//`; natural spoken ranges ("15 hingga 20 menu", "7 to 10 days"); zero false antithesis ("Bukan sekadar X, tapi Y", "Not just X, but Y"); zero slop buzzwords; zero invented proof (`[NEEDS CLIENT INPUT]` when missing).
4. PROPORTIONAL DENSITY & SINGLE OUTPUT: Cards 25 to 55 words; core narratives 70 to 110 words; selective 3-part operational cadence on Hero/Value Prop only; output one definitive version directly.

OUTPUT: Save verbatim copy to `.byddlk/stage1b_copywriting.md`. 🛑 STOP after saving. Do NOT generate `DESIGN.md` or Astro code.
```

## Stage 2: Design DNA & Preset Lock
**Model:** `Gemini 4 Neon (xhigh)` *(LOCKED)* | **Prasyarat:** `stage1b_copywriting.md` + 1 target Preset ID | **Output:** `DESIGN.md`, `.byddlk/stage2_output.md`, `page_signature_manifest.md`
```text
TARGET PRESET: Preset [XX]  # Misal: Preset 03 / Preset 27
ANTI-CLONE VARIATION LOCK (MANDATORY):
- HERO_VARIANT: [#1 | #2 | #3] (from `hero_topology_pool`, MUST differ from previous same-industry client)
- FONT_SET: [primary (`typography`) | alt (`typography_alt`)]
- MID_SCROLL_RHYTHM: [Pilih 1: ledger-rows | sticky-split | asymmetric-bento | editorial-rail] + [Optional: 1 inverted dark/light contrast band mid-page]

Read `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, and ONLY Preset [XX]'s row in `02_TASTE_PRESETS.md` (§02.1) + `.prompts/04-directives/taste-presets/preset_[XX].md`.

EXECUTE STAGE 2 (DESIGN DNA, DOM BLUEPRINT & ASTRO/SVELTE ISLAND LOCK, NO `src/` CODE):
1. Bind the locked `HERO_VARIANT`, `FONT_SET`, `MID_SCROLL_RHYTHM`, and Brand Color Sovereignty (`brand_override_contract`).
2. Lock Tailwind v4 `@theme` tokens (`DESIGN_SYSTEM_CONTRACT.md`), fluid `clamp()` typography, spatial/radius tokens, and computed WCAG AA Contrast Table (`>= 4.5:1` body, `>= 3:1` large UI).
3. Lock DOM Blueprint per MPA route (8-axis Page Signature, asymmetric grid ratios, `overflow-x-clip` sticky-safe section wrappers, `scroll-mt-24` anchor sections, `data-lenis-prevent overscroll-contain` on scrollable modals/drawers, Mobile Bottom Dynamic Capsule, Adaptive Footer) and Astro 5 + Svelte 5 Island Hydration Contract (`client:visible`/`client:idle`; 0 Svelte on Tier 1 LP/Basic & Tier 2; 1 custom Svelte 5 module on Tier 3 Interactive or lightweight filter/cart on Katalog Sheets/Admin).
4. Lock Motion (`ALL 3 Standard Tiers`: Desktop Lenis + Lightweight Pure CSS only, ZERO GSAP; Mobile = Native Scroll; 2-layer `<figure>` overscan wrapper for CSS parallax/clip-reveal; safe below-the-fold `[data-reveal]` with zero Hero LCP `opacity: 0`). *(For custom High-Rate GSAP Storytelling clients, use `prompt/STORYTELLING_GSAP_v4.md` instead.)*
5. Output Art Direction `IMAGE_BRIEFS` (local path, aspect, lighting, framing, color grade) for every visual slot.
6. Publish `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/page_signature_manifest.md`, and `.byddlk/memory/context.md`. 🛑 STOP and open a fresh `Neon (high)` session for Stage 3.
```

## Stage 2.5: Executive Client PRD *(Optional, Tier 2 to 3)*
**Model:** `Gemini 4 Neon (medium)` | **Prasyarat:** `stage1a`, `stage1b`, `stage2_output.md` | **Output:** `PROJECT_PRD_[ClientName].md`
```text
Read `.prompts/05-utilities/05_UTIL_PRD_GENERATOR.md`, active V2 Intake in `.prompts/01-intake/`, `.byddlk/stage1a_architecture.md`, `.byddlk/stage1b_copywriting.md`, and `.byddlk/stage2_output.md`.

Generate an executive Markdown PRD proposal for the client including Hard Launch Date, Sole Sign-Off Sovereign, scope boundaries, and Core Conversion Architecture.
Save to `PROJECT_PRD_[ClientName].md`.
```

## Stage 3: Production Code Assembly *(FRESH SESSION · All 3 Tiers = Pure CSS + Desktop Lenis · Zero GSAP)*
### 3A. Tier 1: Landing Page & Katalog UMKM (Conversion · Zero GSAP)
**Model:** `Gemini 4 Neon (high)` *(LOCKED)* | **Prasyarat:** `DESIGN.md` + `stage2_output.md` | **Output:** `src/` + `public/_headers` + `pnpm run build` (0 errors)
```text
Read ONLY: `DESIGN.md`, `.byddlk/stage2_output.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, and `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md`.

Execute STAGE 3 (TIER 1 LP / KATALOG UMKM — PURE CSS + DESKTOP LENIS · ZERO GSAP):
1. Pure Tailwind v4 (`@import "tailwindcss";` + `@theme` in `src/styles/global.css`; zero v3 syntax, zero `transition-all`).
2. Astro 5 Static-First + 1:1 sibling `*.data.js` files; 0 Svelte for LP & Basic Katalog (mount lightweight Svelte 5 filter/cart island with `client:visible`/`client:idle` ONLY if Katalog Google Sheets / Admin Panel is mapped in `DESIGN.md`).
3. MOTION & DOM LOCK: Desktop Lenis (`window.innerWidth >= 768 && !isTouchDevice`, with `#hash` anchor scroll) + lightweight Pure CSS transitions (gallery/hover/filter + safe below-the-fold `[data-reveal]` with `html.reveal-ready` guard, zero Hero LCP `opacity: 0`); `overflow-x-clip` on sections, `scroll-mt-24`, `data-lenis-prevent overscroll-contain` on drawers/modals; Mobile = Native Scroll; ZERO GSAP.
4. Build Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`, zero hamburger), Adaptive Footer per `DESIGN.md`, Store Notice + `FAQPage` JSON-LD (for Katalog UMKM), `public/_headers` (4 modern headers, zero deprecated XSS header), clean `robots.txt`, and Clean Security (`.trim()`, digits-only phone, `noopener noreferrer`, zero XSS, D1 `.bind()`, strip generator meta, zero DOM/selection locks).
5. Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate and verify `pnpm run build` exits with 0 errors.
```

### 3B. Tier 2: Website Bisnis & Branding (Multi-Page · Pure CSS + Desktop Lenis · Zero GSAP)
**Model:** `Gemini 4 Neon (high)` *(LOCKED)* | **Prasyarat:** `DESIGN.md` + `stage2_output.md` | **Output:** `src/` + `public/_headers` + `pnpm run build` (0 errors)
```text
Read ONLY: `DESIGN.md`, `.byddlk/stage2_output.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, and `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md` (+ ONLY the `.prompts/06-ui-patterns/` file explicitly named in `DESIGN.md`).

Execute STAGE 3 (TIER 2 WEBSITE BISNIS — PURE CSS + DESKTOP LENIS · ZERO GSAP):
1. Pure Tailwind v4 (`@import "tailwindcss";` + `@theme`; zero v3 syntax, zero `transition-all`) + 100% Static `.astro` + 1:1 sibling `*.data.js` files (0 Svelte islands).
2. MOTION & DOM LOCK: Desktop Lenis (`window.innerWidth >= 768 && !isTouchDevice`, with `#hash` anchor scroll) + 100% Pure CSS animations (`clip-path` with 2-layer `<figure>` overscan wrapper, `position: sticky`, safe below-the-fold `[data-reveal]` with `html.reveal-ready` guard, zero Hero LCP `opacity: 0`); `overflow-x-clip` on sections (never `overflow-hidden` over sticky), `scroll-mt-24`, `data-lenis-prevent overscroll-contain` on `<dialog>`/scroll panels; Mobile = Native Scroll; ZERO GSAP.
3. Build Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`, zero hamburger), Adaptive Footer per `DESIGN.md`, `public/_headers` (4 modern headers), clean `robots.txt`, and Clean Security baseline.
4. Assemble MPA pages sequentially (8-axis silhouette uniqueness), pass every `rg` check in `03_STAGE_BUILD.md`, and verify `pnpm run build` exits with 0 errors.
```

### 3C. Tier 3: Website Bisnis Interaktif (4 Pages + 1 Custom Svelte 5 Module · Pure CSS + Desktop Lenis · Zero GSAP)
**Model:** `Gemini 4 Neon (high)` *(LOCKED)* | **Prasyarat:** `DESIGN.md` + `stage2_output.md` | **Output:** `src/` + 1 Svelte 5 Interactive Module + `public/_headers` + `pnpm run build` (0 errors)
```text
Read ONLY: `DESIGN.md`, `.byddlk/stage2_output.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, and `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md` (+ ONLY the `.prompts/06-ui-patterns/` file explicitly named in `DESIGN.md`).

Execute STAGE 3 (TIER 3 WEBSITE BISNIS INTERAKTIF — 1 SVELTE 5 MODULE · PURE CSS + DESKTOP LENIS · ZERO GSAP):
1. Pure Tailwind v4 (`@import "tailwindcss";` + `@theme`; zero v3 syntax, zero `transition-all`) + Astro 5 Static-First + 1:1 sibling `*.data.js` files.
2. INTERACTIVE MODULE LOCK: Build the 1 custom Svelte 5 Runes island mapped in `DESIGN.md` (cost estimator, visual filter, or before/after comparison slider) hydrated strictly via `client:visible` or `client:idle` (never blanket `client:load`). Attach `data-lenis-prevent overscroll-contain` to any sticky/scrollable summary sidebar or mobile drawer, and route prospect selections cleanly to WhatsApp/Email with `.trim()` & digits-only sanitization.
3. MOTION & DOM LOCK: Desktop Lenis (`window.innerWidth >= 768 && !isTouchDevice`, with `#hash` anchor scroll) + 100% Pure CSS animations + lightweight CSS/Svelte `tweened` transitions inside the interactive module; `overflow-x-clip` on sections, `scroll-mt-24`, safe below-the-fold `[data-reveal]` (`html.reveal-ready`), zero Hero LCP `opacity: 0`; Mobile = Native Scroll; ZERO GSAP. *(Note: For custom High-Rate GSAP Storytelling clients, run `prompt/STORYTELLING_GSAP_v4.md` instead.)*
4. Build Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`, zero hamburger), Adaptive Footer per `DESIGN.md`, `public/_headers` (4 modern headers), clean `robots.txt`, and Clean Security baseline.
5. Pass every `rg` check in `03_STAGE_BUILD.md` and verify `pnpm run build` exits with 0 errors.
```

## Stage 3.5A: Gatekeeper Audit & Mechanical Cleanup (All 3 Standard Tiers)
**Model:** `Gemini 4 Neon (high)` or `Gemini 4 Argon (high)` | **Prasyarat:** Stage 3 build selesai | **Output:** `.byddlk/refactor_audit.md`
```text
Load global skills: `hydrogen-auditor` (+ `chrome-mcp-audit` when browser MCP is active).
Read `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, and `DESIGN.md`.

EXECUTE STAGE 3.5A (MECHANICAL CLEANUP & 17-POINT AUDIT — ALL 3 STANDARD TIERS):
STRICT LOCK: Do NOT alter visual layout, typography scale, spacing rhythm, or color tokens in `DESIGN.md`.
1. Purge dead code, unused imports, duplicate helpers (Rule of Three DRY), redundant Tailwind utilities, and unjustified `.svelte` wrappers (preserve ONLY the mapped Svelte 5 island in Tier 3 Interactive or Katalog Sheets/Admin).
2. MOTION & DOM PRESERVATION: Preserve Desktop Lenis in `Layout.astro` (confirm mobile/touch disabled), verify `overflow-x-clip` (zero `overflow-hidden` over sticky), `data-lenis-prevent` on modals/drawers, `scroll-mt-24` on anchor sections, and confirm **ZERO GSAP** in `package.json` or `src/`. *(For High-Rate Flagship GSAP projects, use Step D in `prompt/STORYTELLING_GSAP_v4.md` instead.)*
3. Run 17-Point Audit via `hydrogen-auditor` (+ `chrome-mcp-audit` live desktop/375px & LCP trace if MCP active): Tailwind v4 purity, Astro `<Image/>`, Bottom Dynamic Capsule, Adaptive Footer, Heading-First, zero em/en-dashes/slop, WCAG AA >= 4.5:1, `public/_headers` (4 modern headers, no deprecated XSS header), zero `<meta name="generator">`, zero DOM/selection locks.
4. Score /100 (pass >= 95), flag security/visual items for Pass 3.5B, and write `.byddlk/refactor_audit.md`.
```

## Stage 3.5B: Security Hardening & Final Pre-Deploy Check *(FRESH SESSION)*
**Model:** `Gemini 4 Neon (high)` | **Prasyarat:** `.byddlk/refactor_audit.md` | **Output:** Verified `public/_headers`, 0-warning `pnpm run build`, updated `refactor_audit.md`
```text
Read `.byddlk/refactor_audit.md` and inspect `src/`, `public/`, `astro.config.*`, and `package.json`. (Optional: load `chrome-mcp-audit` for live CWV/headers verification.)

EXECUTE STAGE 3.5B (SECURITY HARDENING, 3-GATE PROOF & FINAL BUILD GATE):
1. Resolve complex or visual contract flags from `.byddlk/refactor_audit.md` via 3-Gate Proof without breaking Desktop Lenis, Pure CSS reveals, Protected GSAP (if `STORYTELLING_GSAP_v4.md` active), or `DESIGN.md`.
2. CODE SECURITY: Enforce `.trim()` + length >= 2 input validation, digits-only phone sanitization, `rel="noopener noreferrer"` on `target="_blank"`, zero raw `innerHTML`/`set:html`/`{@html}`, block `javascript:` dynamic `href`, parameterized D1 `.bind()`, audit `PUBLIC_*` vars for zero secret leaks, verify `<meta name="generator">` stripped, and zero DOM/selection blockers.
3. CLOUDFLARE PAGES `public/_headers`: Verify 4 modern headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) + tailored `Content-Security-Policy` compatible with fonts, zero-cookie analytics, and active Lenis/GSAP (omit deprecated legacy XSS header).
5. DEPENDENCY & BUILD GATE: Check `package.json` for vulnerable/unused deps (ask before modifying), run `pnpm run build` until 0 errors & 0 warnings, append Security Sign-Off to `.byddlk/refactor_audit.md`, and update `.byddlk/memory/context.md` (`STATUS: READY_FOR_DEPLOY`).

### [OPSIONAL] CLOSING: CLIENT HANDOFF DOSSIER (Model: Gemini 4 Neon medium)
Jalankan setelah Stage 3.5B lulus total dan build produksi dikunci.

> Baca `prompt/03-addons/09_ADDON_CLIENT_HANDOFF.md` (sesuaikan path folder add-on).
> Generate paket serah terima untuk klien **[NAMA BRAND]** (Tier **[1/2/3]**, Bahasa **[ID/EN]**).
> Live URL: **[URL PRODUKSI]** | Client Portal: **[LINK PORTAL]**.
> Paket SEO Terpasang: **[DEFAULT / SEO BASIC / SEO FULL]**.
> Data Audit Final (Stage 3.5B): **[TEMPEL SKOR/LCP RIIL, ATAU TULIS "GUNAKAN DATA TERAKHIR DI KONTEKS"]**.
> Garansi Pasca-Launch: **[MISAL: 14 HARI BUG-FIX / CARE PLAN AKTIF]**.

**Checklist Eksekusi Lokal (30 Detik):**
1. Buka `_handoff/HANDOFF_DOSSIER.html` di browser -> `Ctrl+P` -> **Save as PDF** (aktifkan *Background graphics*, matikan *Headers and footers*).
2. Bungkus arsip source code bersih di root proyek:
   `zip -r ../[nama-brand]-source-code.zip . -x "node_modules/*" "dist/*" ".astro/*" ".git/*" "_handoff/*" "_internal/*" ".env*"`
3. Unggah PDF Dossier + arsip `.zip` ke Client Portal, lalu tempel ringkasan dari `_handoff/HANDOFF_TO_CLIENT.md` ke tab Handover/Sign-Off.
```

## Standalone Utility Tools
- **High-Rate Flagship Storytelling (GSAP-First + Lenis, Isolated from Tiers 1–3):** `prompt/STORYTELLING_GSAP_v4.md` (`Neon xhigh` -> `Neon high` -> `Neon xhigh`)
- **Recopywriting In-Place (Full Site / Targeted + Industry Lexicon):** `prompt/RECOPY_v4.md` (`Neon high`)
- **Total Architectural Redesign (2-Step Legacy/Existing + Anti-Clone Lock):** `prompt/REDESIGN_v4.md` (`Neon xhigh` -> `Neon high`)
- **Studio R&D (Awwwards / Framer / Webflow -> Original V4.0 Preset via `Argon`):** `prompt/REVERSE_ENGINEER_ARGON.md` (`Argon high`)
- **Design Critic (Optional Pre-Build or Post-Build Awwwards Visual Critique):** `prompt/05-utilities/ARGON_DESIGN_CRITIC.md` (`Argon high`)
### Optional SEO Add-on Triggers
| Add-on | Stage / Model | 1-Line Activation Trigger |
| :--- | :--- | :--- |
| **01 Basic SEO** | Stage 3 (`Neon medium`) | `Activate .prompts/03-expansion-modules/01_ADDON_SEO_BASIC.md` |
| **02 Full SEO** | 1A/1B (`Neon high`) + 3 (`Neon medium`) | `Activate .prompts/03-expansion-modules/02_ADDON_SEO_FULL.md (Mode A/B)` |
| **06 Local Maps** | Stage 3 (`Neon medium`) | `Activate .prompts/03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md` |
| **07 Content Retainer** | Stage 3 (`Neon high`) | `Activate .prompts/03-expansion-modules/07_ADDON_SEO_CONTENT_RETAINER.md` |
| **08 Paid Audit** | Discovery (`Neon high` or `Argon high`) | `Activate .prompts/03-expansion-modules/08_ADDON_SEO_AUDIT_TEARDOWN.md` |
