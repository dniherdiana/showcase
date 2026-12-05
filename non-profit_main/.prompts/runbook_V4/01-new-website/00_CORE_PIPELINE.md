# ⚡ RUNBOOK V4.0: CORE PIPELINE (SHARED STAGES: 0, 1A, 1B, 2, 2.5, 3.5A, 3.5B & HANDOFF)

> **Root Constitution:** `GEMINI.md` | **SOP & Reference:** `.prompts/PANDUAN_REFERENSI_V4.md`
> **Cara Pakai Harian:**
> 1. **Stage 0 -> Stage 2:** Copy-paste per blok dari file ini (`00_CORE_PIPELINE.md`).
> 2. **Stage 3 (Build, Fresh Session: `Neon high` T2/T3 · `Neon medium` static T1/UMKM T1 · `Neon xhigh` T3 GSAP · `Codex / GPT-6` complex logic/Sheets/Admin):** Copy-paste **1 file paket spesifik** di `.prompts/runbook_V4/01-new-website/`:
>    - `3A1_UMKM_T1_POLOS.md` · `3A2_UMKM_T2_SHEETS.md` · `3A3_UMKM_T3_ADMIN_PANEL.md`
>    - `3B_TIER1_LANDING_PAGE.md` · `3C_TIER2_WEBSITE_BISNIS.md` · `3D_TIER3_STORYTELLING_GSAP.md` *(-> `.prompts/STORYTELLING_GSAP_v4.md`)*
> 3. **Stage 3.5A (`Hydrogen high` Read-Only Audit -> `Neon medium` Mechanical Cleanup) -> Stage 3.5B (`Neon high`, plus optional `Codex / GPT-6` Deep Technical & Security Audit) -> Handoff (`Hydrogen medium`):** Kembali ke bagian bawah file ini.

### Hybrid Best-Model-Per-Task Allocation (Unified Antigravity Quota Strategy: Codex / GPT-6 + Gemini 4 Neon)

| Stage / Track | Model (`gemini-cli` / External) | Thinking | Scope & Output Artifact |
| :--- | :--- | :---: | :--- |
| **Stage 0 & Technical Setup / Scaffolding** | `Gemini 4 Neon` | `medium` | `.byddlk/stage0_intelligence.md` (fast, quota-light brief extraction & repo setup) |
| **Stage 1A (Discovery, Belief Shift & Sitemap)** | `Gemini 4 Neon` | `high` | `.byddlk/stage1a_architecture.md` (repo-aware architecture & buyer argument structure) |
| **Stage 1B & Recopy (`RECOPY_v4.md`)** | **`Codex / GPT-6`** *(Primary; `Gemini 4 Neon high` fallback in `gemini-cli`; `Neon medium` for verbatim `*.data.js` wiring)* | `high` / `medium` | `.byddlk/stage1b_copywriting.md` (2-pass separate ID & EN from raw `FACT_ANCHORS`, locked verbatim with `[HUMAN-LOCKED]`) |
| **Stage 2 (Design DNA) & Stage 3B (Tier 3 GSAP)** | **`Gemini 4 Neon`** *(LOCKED; NO `src/` code in Stage 2)* | `xhigh` | `DESIGN.md` + `.byddlk/stage2_output.md` (Awwwards/Framer craft, Split-Drawer preset mutation, Tier 3 Motion Contract & GSAP) |
| **Stage 2.5 (Client PRD, Optional)** | `Gemini 4 Hydrogen` | `high` | `_prd/PROJECT_PRD_[ClientName].md` + `.html` (non-technical client proposal) |
| **Stage 3A (Frontend UI Build, Fresh Session)** | **`Gemini 4 Neon`** *(T2, T3 & `REDESIGN_v4.md`: `high`; static T1 LP & UMKM T1 Polos: `medium`)* | `high` / `medium` | Production `src/` (Astro 5 + Tailwind v4 + Layout/Micro-Craft) + `public/_headers` + `robots.txt` |
| **Complex Logic, State & Integrations** | **`Codex / GPT-6`** | `high` | Svelte 5 Runes calculators/filters, UMKM T2 Sheets, UMKM T3 Admin Panel, Client Portal, hard debugging (edge-case discipline, zero Antigravity quota burn) |
| **Routine Mechanical Code Cleanup (`REFACTOR_CODE_v4.md` / `04_STAGE_REFACTOR_AUDIT.md`)** | **`Gemini 4 Neon`** | `medium` | Dead imports, `@theme` cleanup, JS bundle trimming; zero visual or `*.data.js` regression |
| **Deep Technical & Security Audit (`CODEX_TECHNICAL_AUDIT.md`) & Stage 3.5B** | **`Codex / GPT-6`** *(read-only audit report)* -> **`Gemini 4 Neon`** *(apply fixes, UI/visual QA & security hardening)* | `high` | Verified `public/_headers` + `audit-dist.mjs` + deterministic terminal verification (`pnpm run build`, `git diff`) |
| **Read-Only Audits & Studio R&D** | `Gemini 4 Hydrogen` *(read-only 17-point `hydrogen-auditor` ONLY; never delegate visual UI edits)* · `Gemini 4 Argon` *(optional read-only `ARGON_DESIGN_CRITIC.md` / Logo-Swap Test & Studio R&D preset synthesis)* | `high` | `.byddlk/refactor_audit.md` (audit report), read-only design critique, or `taste-presets/` synthesis |

---

## Stage 0: Intake & Scope Intelligence
### 0A. Standard Intake (UMKM Katalog / Tier 1 LP / Tier 2 Website Bisnis)
**Model:** `Gemini 4 Neon (medium)` | **Prasyarat:** 1 file intake terisi (`01_INTAKE_UMKM_KATALOG_ID.md`, `02A`/`02B` LP, atau `03A`/`03B` Bisnis) | **Output:** `.byddlk/stage0_intelligence.md`
```text
Act as a Principal Market Intelligence Analyst and Conversion Strategist for byDDLK.

Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` (Section 04 Customer Intelligence & Section 05 Competitor Exploitation) and the completed client intake from `.prompts/01-intake/[NAMA_FILE_INTAKE].md`.

EXECUTE STAGE 0 (CUSTOMER CLARITY, OPERATIONAL PROOF & COMPETITIVE INTELLIGENCE):
1. BUYER PROFILE, POV LOCK, FACT_ANCHORS & MODE LOCK: Who is visiting this site, what exact problem or need brings them here, and what practical questions must be answered so they feel satisfied and confident before inquiring? Obey `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`: lock `POV_MODE` (`PRAGMATIC_BUSINESS_POV` vs `BRAND_STORYTELLING_POV`), exact client pronoun (`saya`/`kami`, `I`/`we`), `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` vs `NAMED_PRACTITIONER_OR_FOUNDER`, zero fake `Person`), `YMYL_SENSITIVITY` (`STANDARD` vs `HIGH_YMYL` for health/legal/finance), `VISUAL_PROOF_MODE` (`LOCAL_PHYSICAL_PROOF` vs `BRAND_EDITORIAL_VISUAL`), `TRAFFIC_MODE` (`ORGANIC_SEO` vs `ADS_SOCIAL_CONVERSION`), active client official socials/GBP (`sameAs`), and extract raw `FACT_ANCHORS` (`Q1` to `Q7`, including `Q6` Scope Boundaries). Apply the Two-Track Gate: halt `ORGANIC_SEO` briefs lacking `FACT_ANCHORS` (`[BLOCKED: THIN_CLIENT_INTAKE]`), or log `PASSIVE_BRIEF_FALLBACK: TRUE` for passive `ADS_SOCIAL_CONVERSION` briefs without fabricating stats.
2. 5 FRICTION ANXIETIES & OPERATIONAL PROOF: List 5 concrete hesitations blocking inquiry/order and match each with real Operational Proof from the intake (clear process, quality standards, specs, deliverables, warranties; never fabricate vanity stats or awards).
3. COMPETITOR WEAKNESS & DESIGN DNA EXPLOITATION: Dissect 2 peers/competitors (extract live DNA via `pnpm dlx @superdesign/cli extract-website --url <url> --design-md` if URLs exist). Expose 2 clarity/business gaps + 2 visual/UX flaws per competitor and write 3 direct counter-attack vectors framed positively around customer clarity.
4. TASTE DIALS CALIBRATION: Compute VARIANCE (1-10), MOTION (1-10, capped to Pure CSS + Desktop Lenis for all 3 standard tiers + UMKM), DENSITY (1-10) with reasons, and define the single focal clarity anchor.
5. SAVE OUTPUT: Compile complete intelligence briefing into `.byddlk/stage0_intelligence.md`.
```

### 0B. Tier 3 Brand Storytelling & Custom Scope Intake
**Model:** `Gemini 4 Neon (medium)` | **Prasyarat:** `04A_INTAKE_STORYTELLING_ID.md` atau `04B_INTAKE_STORYTELLING_EN.md` terisi | **Output:** `.byddlk/stage0_intelligence.md`
```text
Act as a Creative Strategist and Conversion Psychologist for byDDLK.

Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` (Section 04 & 05), `.prompts/STORYTELLING_GSAP_v4.md` (Section 00 Discovery), and the completed intake brief.

EXECUTE STAGE 0 (BRAND ATMOSPHERE, CUSTOMER CLARITY & STORYTELLING INTELLIGENCE):
1. AUDIENCE, POV LOCK, FACT_ANCHORS & MODE LOCK: Target visitor profile, what confidence or experience they seek, and the main skepticism the site must resolve through Operational Proof and brand craft. Obey `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`: lock `POV_MODE: BRAND_STORYTELLING_POV` (50% Brand World & Craft · 50% Buyer Experience; Show, Don't Boast, quiet authority without hard-selling), exact client pronoun (`saya`/`kami`, `I`/`we`), `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` vs `NAMED_PRACTITIONER_OR_FOUNDER`), `YMYL_SENSITIVITY` (`STANDARD` vs `HIGH_YMYL`), `VISUAL_PROOF_MODE`, `TRAFFIC_MODE`, active client official socials/GBP (`sameAs`), and extract raw `FACT_ANCHORS` (`Q1` to `Q7`, including `Q6` fit boundaries without fabricating data).
2. BRAND STANDARDS & VISUAL METAPHOR: Convert the brand's standards and spatial/editorial references into concrete UI rules (whitespace pacing, typography scale, color pigment, tactile texture) without sacrificing clarity or CTA visibility.
3. TASTE DIALS & VISUAL BENCHMARKS: Compute VARIANCE (1-10), MOTION (1-10), DENSITY (1-10), and dissect visual references (extract via `@superdesign/cli` if URLs exist; never invent stats).
4. SAVE OUTPUT: Compile complete intelligence briefing into `.byddlk/stage0_intelligence.md`.
```

---

## Stage 1A: Discovery & Sitemap Architecture
**Model:** `Gemini 4 Neon (high)` | **Prasyarat:** `.byddlk/stage0_intelligence.md` | **Output:** `.byddlk/stage1a_architecture.md`
```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 03_CMS_BLOG | 04_ANALYTICS | 10_PWA | 14_INTERACTIVE]
Read `.prompts/02-core-stages/01A_STAGE_DISCOVERY_AND_ARCHITECTURE.md` and `.byddlk/stage0_intelligence.md`.

EXECUTE STAGE 1A (SITEMAP TOPOLOGY & SECTION STRATEGY):
1. Consume locked Taste Dials (Variance, Motion, Density), `POV_MODE` (`PRAGMATIC_BUSINESS_POV` vs `BRAND_STORYTELLING_POV`), pronoun lock, and clarity anchor from `stage0_intelligence.md`.
2. Formulate a dynamic MPA sitemap (1 page for LP, 3 pages for UMKM Katalog, up to 4 pages for Bisnis / Brand Storytelling) with ordered section topologies, Page-by-Page POV Matrix, and locked `PAGE_GRAMMAR` + `ADAPTIVE_FOOTER_MODE`.
3. Every section MUST answer a real visitor question, deliver Operational Proof, or resolve a Stage 0 buyer hesitation, with explicit `POV + Buyer Benefit` and `Scope Boundary` in each section copy brief. Do NOT write final copywriting here.
4. If migrating an old domain, include a 301 Redirect Preservation Map for high-equity URLs.
5. ADD-ON GATE: If `ACTIVE_ADDONS` includes `02_SEO_FULL`, force `TRAFFIC_MODE: ORGANIC_SEO` and read `.prompts/03-expansion-modules/02_ADDON_SEO_FULL.md` Phase A to lock `docs/seo_keyword_map.md` (1-page-1-intent, zero cannibalization). If `ACTIVE_ADDONS` is `NONE`, do NOT inject paid add-on deliverables.
6. Save complete architecture contract to `.byddlk/stage1a_architecture.md`.
```

---

## Stage 1B: Massive Copywriting
**Model:** `Codex / GPT-6` *(Primary, 2-pass separate ID & EN; fallback `Gemini 4 Neon (high)` in `gemini-cli`; `Neon (medium)` for Step B2 Strict Proofread & verbatim `*.data.js` wiring)* | **Prasyarat:** `stage0` + `stage1a` | **Output:** `.byddlk/stage1b_copywriting.md`
```text
MODE: [AUTO (default) | MANUAL_SKELETON]
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS]
# AUTO = full copy via copywriting-id/en Voice Anchor | MANUAL_SKELETON = Step B1 bullets + [HUMAN COPY SLOT] only (zero prose)
Load global skills: `copywriting-en` and `copywriting-id`.
Read ONLY: `GEMINI.md`, `.byddlk/stage0_intelligence.md`, `.byddlk/stage1a_architecture.md`, and `.prompts/02-core-stages/01B_STAGE_MASSIVE_COPYWRITING.md` (plus `docs/seo_keyword_map.md` if `02_SEO_FULL` is active).

ROLE: Voice Director & Multi-Industry Copywriter (Codex / GPT-6 primary; Gemini 4 Neon high fallback).
TASK: Follow the selected MODE in `01B_STAGE_MASSIVE_COPYWRITING.md` for every route and section in `stage1a_architecture.md`, calibrated to client industry and price tier.

MANDATORY LAWS:
1. 2-MODE POV, `FACT_ANCHORS` & `TRAFFIC_MODE`: Obey locked `POV_MODE`, `VISUAL_PROOF_MODE`, and `TRAFFIC_MODE` in `stage1a_architecture.md` (`PRAGMATIC_BUSINESS_POV` vs. `BRAND_STORYTELLING_POV`). Build Hero, Services, Case Proof, and FAQ around locked `FACT_ANCHORS` (`Q1` to `Q7`), weave in >= 1 authentic service boundary (`Q6`), keep About Us focused on customer-benefiting standards, and enforce `TRAFFIC_MODE` (halt empty `ORGANIC_SEO` briefs with `[BLOCKED: THIN_CLIENT_INTAKE]`; for passive `ADS_SOCIAL_CONVERSION`, describe real workflow honestly without fabricating numbers). If `02_SEO_FULL` is in `ACTIVE_ADDONS`, align headings/internal anchor phrasing cleanly with `docs/seo_keyword_map.md` without keyword stuffing.
2. `GEMINI.md` §5 & SKILL COMPLIANCE: Enforce `copywriting-en` / `copywriting-id`, native EN⇄ID transcreation (client POV `saya`/`kami`, neutral audience nouns), Spoken Test & plain layperson register, fair-use boundaries on free claims, max 1 `"Anda"` per Indonesian sentence, Heading-First (zero eyebrows), zero em/en-dashes/`//`/slop buzzwords/false antithesis/AI mic-drop fragments/calques/cross-section repeats, and `[NEEDS CLIENT INPUT]` for missing stats.
3. PROPORTIONAL DENSITY & SINGLE OUTPUT: Follow `01B_STAGE_MASSIVE_COPYWRITING.md` word budgets (`25` to `55` word cards, `70` to `110` word narratives) and output one definitive version directly.

OUTPUT: Save output to `.byddlk/stage1b_copywriting.md`. 🛑 STOP after saving. Do NOT generate `DESIGN.md` or Astro code.
```
**Step B2 Trigger (`Gemini 4 Neon medium`, after human fills `[HUMAN COPY SLOT]`):** `MODE: STRICT_PROOFREAD on .byddlk/stage1b_copywriting.md per 01B Step B2 (typos/caps/spacing ONLY, zero rewrite, mark [HUMAN-LOCKED]).`

---

## Stage 2: Design DNA & Preset Lock
**Model:** `Gemini 4 Neon (xhigh)` *(LOCKED)* | **Prasyarat:** `stage1b_copywriting.md` + 1 target Preset ID | **Output:** `DESIGN.md`, `.byddlk/stage2_output.md`, `page_signature_manifest.md`
```text
TARGET PRESET: Preset [XX]  # Misal: Preset 03 / Preset 27
ANTI-CLONE VARIATION LOCK (MANDATORY):
- HERO_VARIANT: [#1 | #2 | #3] (from `hero_topology_pool`, MUST differ from previous same-industry client)
- FONT_SET: [primary (`typography`) | alt (`typography_alt`)]
- MID_SCROLL_RHYTHM: [Pilih 1: ledger-rows | sticky-split | asymmetric-bento | editorial-rail] + [Optional: 1 inverted dark/light contrast band mid-page]

Read `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, and ONLY Preset [XX]'s row in `02_TASTE_PRESETS.md` (§02.1) + `.prompts/04-directives/taste-presets/preset_[XX].md`.

EXECUTE STAGE 2 (DESIGN DNA, CONVERSION PATH GATE, DOM BLUEPRINT & ISLAND LOCK; NO `src/` CODE):
1. Bind `HERO_VARIANT`, `FONT_SET`, `MID_SCROLL_RHYTHM`, Brand Color Sovereignty, and Tailwind v4 `@theme` + WCAG AA Contrast Table per `DESIGN_SYSTEM_CONTRACT.md` & `02_STAGE_DESIGN_DNA.md`.
2. Lock Conversion Path Gate (1 above-the-fold CTA, Operational Proof near hesitation points), `VISUAL_PROOF_MODE` (`LOCAL_PHYSICAL_PROOF`: unobstructed natural-color real work/site `<Image />` slots without dark scrims; `BRAND_EDITORIAL_VISUAL`: editorial craft), and **Tier Clarity Calibration** (`UMKM/T1/T2`: apply `Business Clarity Guard`: allow `7/5` clarity splits, scannable catalog/tier grids, and light clean canvas; `Tier 3`: keep full §1.7/§1.11 originality + 2 Universal Safeguards).
3. Lock 8-axis DOM skeletons, Astro 5 + Svelte 5 Island Contract (`<= 4` total, `client:visible`/`client:idle`), Bottom Dynamic Capsule, Adaptive Footer, and Motion (`T1/T2/UMKM`: Desktop Lenis + Pure CSS, zero GSAP; `T3`: Step A in `.prompts/STORYTELLING_GSAP_v4.md`).
4. Output Art Direction `IMAGE_BRIEFS` and save `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/page_signature_manifest.md`, and `.byddlk/memory/context.md`. 🛑 STOP and open a fresh session for Stage 3 (`Neon high` for T2/T3 UI, `Neon medium` for static T1/UMKM T1, `Neon xhigh` for Stage 3B Tier 3 GSAP, `Codex / GPT-6` for complex logic/integrations) using `3A1` to `3D` in `.prompts/runbook_V4/01-new-website/`.
```

---

## Stage 2.5: Executive Client PRD *(Optional, Recommended for Tier 2, Tier 3, UMKM T3 & Custom Storytelling)*
**Model:** `Gemini 4 Hydrogen (high)` | **Prasyarat:** `stage0`, `stage1a`, `stage1b`, `DESIGN.md`, `stage2_output.md` | **Output:** `_prd/PROJECT_PRD_[ClientName].md` + `_prd/PROJECT_PRD_[ClientName].html` (Print-Ready PDF)
```text
Read `.prompts/05-utilities/05_UTIL_PRD_GENERATOR.md`, active Intake in `.prompts/01-intake/`, `.byddlk/stage0_intelligence.md`, `.byddlk/stage1a_architecture.md`, `.byddlk/stage1b_copywriting.md`, `DESIGN.md`, and `.byddlk/stage2_output.md`.

Generate a clear, scannable, non-technical Executive Client PRD (3-minute read, zero AI/developer jargon, Customer-is-Hero framing) in the client's primary language:
1. Ensure `_prd/` is listed in `.gitignore` so internal PRD files are never deployed.
2. Save `_prd/PROJECT_PRD_[ClientName].md` (clean summary for Client Portal / Notion).
3. Save `_prd/PROJECT_PRD_[ClientName].html` (print-ready A4 PDF styled with the client's exact `DESIGN.md` palette, color swatches, and Google Fonts).
```
*(Buka `_prd/PROJECT_PRD_[ClientName].html` di browser -> `Ctrl+P` -> **Save as PDF** dengan *Background graphics* aktif.)*

---

## 🔀 STAGE 3 (FRESH SESSION), PINDAH KE FILE PAKET SPESIFIK:
Buka **1 file** yang sesuai pesanan klien di `.prompts/runbook_V4/01-new-website/` untuk copy-paste Stage 3:
- **UMKM T1 Polos:** `.prompts/runbook_V4/01-new-website/3A1_UMKM_T1_POLOS.md`
- **UMKM T2 Google Sheets:** `.prompts/runbook_V4/01-new-website/3A2_UMKM_T2_SHEETS.md`
- **UMKM T3 Admin Panel CMS:** `.prompts/runbook_V4/01-new-website/3A3_UMKM_T3_ADMIN_PANEL.md`
- **Tier 1 Landing Page:** `.prompts/runbook_V4/01-new-website/3B_TIER1_LANDING_PAGE.md`
- **Tier 2 Website Bisnis:** `.prompts/runbook_V4/01-new-website/3C_TIER2_WEBSITE_BISNIS.md`
- **Tier 3 Brand Storytelling:** `.prompts/runbook_V4/01-new-website/3D_TIER3_STORYTELLING_GSAP.md` *(menuju `.prompts/STORYTELLING_GSAP_v4.md`)*

*(Setelah Stage 3 selesai dan `pnpm run build` lulus 0 error, kembali ke Stage 3.5A di bawah ini.)*

---

## Stage 3.5A: Gatekeeper Audit & Mechanical Cleanup *(All Standard Tiers & UMKM)*
**Model:** `Gemini 4 Hydrogen (high)` *(Read-Only 17-Point Audit, zero visual UI edits)* -> `Gemini 4 Neon (medium)` *(Mechanical Cleanup)* | **Prasyarat:** Stage 3 build selesai | **Output:** `.byddlk/refactor_audit.md`
```text
Load global skills: `hydrogen-auditor` and `google-seo-shield` (+ `chrome-mcp-audit` when browser MCP is active).
Read `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, and `DESIGN.md`.

EXECUTE STAGE 3.5A (PASS 3.5A PER `04_STAGE_REFACTOR_AUDIT.md` & `GEMINI.md`: ZERO VISUAL REDESIGN):
1. STRICT VISUAL, COPY & LOGO-SWAP LOCK: Preserve `DESIGN.md` layout, colors, spacing, Tier H1 scale (`T1` `38px to 52px` zero magnetic cursor, `T2` `48px to 68px` + desktop GPU micro-craft, `T3` expressive display + `TIER_3_MOTION_CONTRACT`), `[HUMAN-LOCKED]` `*.data.js` strings verbatim (route copy rewrites to `Codex / GPT-6` in 2 separate ID/EN passes), concrete client operational details (Logo-Swap protection), Desktop Lenis (`375px` native scroll), and Protected GSAP when `STORYTELLING_GSAP_v4.md` is active (verify ZERO GSAP on T1/T2/UMKM).
2. MECHANICAL CLEANUP & STACK PURITY (`Neon medium`): Purge dead code/imports, extract `3+` repeated hover/button styles into `src/styles/global.css`, enforce Astro 5, Svelte 5 Runes (`<= 4` total), Tailwind v4 `@theme` (zero `tailwind.config.*`), `pb-24 md:pb-0` Bottom Dynamic Capsule clearance, device gates `(hover: hover) and (pointer: fine)` + runtime `matchMedia`, GPU-only `translate3d()`, and `html.reveal-ready` guard on `[data-reveal]`/`.scroll-reveal-el`.
3. COMPLIANCE & SEO SHIELD AUDIT (`Hydrogen high`): Run the full 17-Point Check (`04_STAGE_REFACTOR_AUDIT.md`) + `hydrogen-auditor` Gate 6 (UI micro-craft: `touch-action: manipulation`, `tabular-nums`, `color-scheme`/`theme-color`, skip link, form ergonomics, terse `file:line` findings) + `google-seo-shield` (`FACT_ANCHORS`, `LOCAL_PHYSICAL_PROOF` photo authenticity, `canonical`/`hreflang`/sitemap/OG-image parity, no `robots.txt` vs `noindex` conflict, `public/_headers` without legacy XSS header, zero DOM/selection locks).
4. Score /100 (pass >= 95), log `HANDOFF_TO_PASS_3.5B` items, and write `.byddlk/refactor_audit.md`.
```

---

## Stage 3.5B: UI/Visual Fixes, Security Hardening & Final Pre-Deploy Check *(FRESH SESSION)*
**Model:** `Gemini 4 Neon (high)` *(plus optional `Codex / GPT-6` read-only `CODEX_TECHNICAL_AUDIT.md` -> `Neon high` local fix)* | **Prasyarat:** `.byddlk/refactor_audit.md` | **Output:** Verified `public/_headers`, 0-warning `pnpm run build`, updated `refactor_audit.md`
```text
Read `.byddlk/refactor_audit.md`, `DESIGN.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, and `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`; inspect `src/`, `public/`, `astro.config.*`, and `package.json`. Load `google-seo-shield` (plus `chrome-mcp-audit` if active).

EXECUTE STAGE 3.5B (UI/VISUAL FIXES, SECURITY HARDENING, 3-GATE PROOF & FINAL BUILD GATE):
1. Resolve complex or UI/visual contract flags from `.byddlk/refactor_audit.md` via 3-Gate Proof without breaking `[HUMAN-LOCKED]` `*.data.js` copy, Logo-Swap operational details, Tier Calibration, Desktop Lenis (`375px` native scroll), `pb-24 md:pb-0` Bottom Dynamic Capsule clearance, Protected GSAP (if `STORYTELLING_GSAP_v4.md` active), or `DESIGN.md` (route copy edits to `Codex / GPT-6` in 2 separate ID/EN passes).
2. CODE SECURITY: Enforce `.trim()` + length >= 2 & schema/allowlist validation on inputs/API/Sheets, digits-only phone sanitization, URL protocol allowlist (`sanitizeUrl`), `rel="noopener noreferrer"` on `target="_blank"`, XSS-safe `safeJsonLd` (`<` -> `\u003c`), zero `eval`/`new Function`/`document.write`/inline `on*=` in `.astro`/raw `innerHTML`/`set:html`/`{@html}`, parameterized D1 `.bind()`, Origin/CSRF + `HttpOnly; Secure; SameSite` cookies + raster-only non-SVG uploads for `/admin`/`/api/*`, audit `PUBLIC_*` vars for zero secret leaks, verify `<meta name="generator">` stripped, and zero DOM/selection blockers.
3. CLOUDFLARE PAGES `public/_headers`: Verify 4 modern headers (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`) + tailored `Content-Security-Policy` (`object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`, compatible with fonts, zero-cookie analytics, and active Lenis/GSAP without `unsafe-eval`; omit deprecated legacy XSS header).
4. DEPENDENCY, TYPECHECK, SECURITY/BUNDLE AUDIT, SEO DIST, A11Y & BUILD GATE: Check `package.json` for vulnerable/unused deps (`pnpm audit` if network permits; ask before modifying), run `pnpm exec astro check` (if configured), run `pnpm run build` until 0 errors & 0 warnings, run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors; check JS/image budgets), run `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch` (use default mode only if domain/socials are explicitly deferred for pre-launch dev), verify `axe-core` WCAG 2.2 AA (`0` serious/critical violations via `chrome-mcp-audit` Snippet 5–6 or `pnpx @axe-core/cli`) when preview server is running, append full Execution Evidence Sign-Off to `.byddlk/refactor_audit.md` (and key trade-offs to `.byddlk/memory/decisions.jsonl`), and update `.byddlk/memory/context.md` (`STATUS: READY_FOR_DEPLOY`).
```

---

## [OPSIONAL] CLOSING: CLIENT HANDOFF DOSSIER *(Model: Gemini 4 Hydrogen medium)*
Jalankan setelah Stage 3.5B lulus total dan build produksi dikunci:
```text
Read `.prompts/03-expansion-modules/09_ADDON_CLIENT_HANDOFF.md`.
Generate paket serah terima untuk klien **[NAMA BRAND]** (Paket **[UMKM T1/T2/T3 | LP | Bisnis | Brand Storytelling]**, Bahasa **[ID/EN]**).
Live URL: **[URL PRODUKSI]** | Client Portal: **[LINK PORTAL]**.
Paket SEO Terpasang: **[STANDARD SEO BAWAAN / KEYWORD STRATEGY & AEO (02) / LOCAL MAPS (06)]**.
Status Intake (`TRAFFIC_MODE`): **[ORGANIC_SEO (Lengkap) / ADS_SOCIAL_CONVERSION (PASSIVE_BRIEF_FALLBACK)]**.
Data Audit Final (Stage 3.5B): **[TEMPEL SKOR/LCP RIIL, ATAU TULIS "GUNAKAN DATA TERAKHIR DI KONTEKS"]**.
Garansi Pasca-Launch: **[30 HARI GARANSI TEKNIS / CARE PLAN AKTIF]**.
```
**Checklist Eksekusi Lokal (30 Detik):**
1. Buka `_handoff/HANDOFF_DOSSIER.html` di browser -> `Ctrl+P` -> **Save as PDF** (aktifkan *Background graphics*, matikan *Headers and footers*).
2. Bungkus arsip source code bersih di root proyek:
   `zip -r ../[nama-brand]-source-code.zip . -x "node_modules/*" "dist/*" ".astro/*" ".git/*" "_handoff/*" "_internal/*" ".env*"`
3. Unggah PDF Dossier + arsip `.zip` ke Client Portal, lalu tempel ringkasan dari `_handoff/HANDOFF_TO_CLIENT.md` ke tab Handover/Sign-Off.
4. *(Opsional — Peningkatan ENGINE)* Jalankan plugin skill `v4-retro` di akhir proyek untuk meninjau friksi nyata dari `.byddlk/refactor_audit.md` & `.byddlk/memory/decisions.jsonl` dan mengusulkan maksimal 5 peningkatan terukur bagi `ENGINE/` (proposal-first).

---

## Optional Growth Add-on Triggers *(For New Builds: Set `ACTIVE_ADDONS` in Stage 1A/1B/3 · For Standalone Upgrades: Copy Prompt Inside Each File)*
| Add-on | Stage / Model | Trigger / Usage |
| :--- | :--- | :--- |
| **01 Basic SEO Reference Checklist** | Included Standard (All Tiers) | `.prompts/03-expansion-modules/01_ADDON_SEO_BASIC.md` *(Included Free)* |
| **02 Keyword Strategy, Rich Schema & AEO** | 1A (`Neon high`) · 1B (`Codex / GPT-6`, fallback `Neon high`) · 3/Mode B (`Neon medium`) | Add `02_SEO_FULL` to `ACTIVE_ADDONS`, or copy prompt in `.prompts/03-expansion-modules/02_ADDON_SEO_FULL.md` |
| **06 Local Maps & GBP** | Stage 3 / Standalone (`Neon medium`) | Add `06_LOCAL_MAPS` to `ACTIVE_ADDONS`, or copy prompt in `.prompts/03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md` |
| **07 Content Retainer** | UI Components (`Neon medium`) · Articles (`Codex / GPT-6`, `Neon high` fallback) | `Activate .prompts/03-expansion-modules/07_ADDON_SEO_CONTENT_RETAINER.md` |
| **08 Paid Audit** | Discovery (`Hydrogen high` + `chrome-mcp-audit`) | `Activate .prompts/03-expansion-modules/08_ADDON_SEO_AUDIT_TEARDOWN.md` |
