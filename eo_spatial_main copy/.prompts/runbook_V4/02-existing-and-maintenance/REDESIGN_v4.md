# STANDALONE PROMPT: V4.0 TOTAL REDESIGN (LEGACY / EXISTING PROJECTS)
**Pipeline:**
- **Step 1 (Brand Harvest & Blueprint):** `Gemini 4 Neon (high)` (NO `src/` edits yet).
- **Step 2 (Total DOM Mutation & Visual Rebuild):** Fresh Session `Gemini 4 Neon (high)` (route any copywriting rewrite to `Codex / GPT-6` in 2 separate ID/EN passes; execute mechanical cleanup via `Gemini 4 Neon (medium)`).
- **Step 3 (Audit, Mechanical Cleanup & Security Hardening):** Read-only 17-point audit `Hydrogen (high)` -> Mechanical code cleanup `Neon (medium)` -> UI/visual & security hardening `Neon (high)`.

### V4.0 Guardrails (`02_STAGE_DESIGN_DNA.md` & `GEMINI.md`)
- **`[HUMAN-LOCKED]` & Logo-Swap Lock:** Copy `[HUMAN-LOCKED]` `*.data.js` strings verbatim without paraphrasing (2-pass separate ID/EN if unlocked copy changes), and NEVER strip concrete client operational details just for card symmetry.
- **Tier, Anti-Slop & Stack Lock:** Enforce Tier H1 scale (`T1` `38px to 52px` zero magnetic cursor, `T2` `48px to 68px` + desktop GPU micro-craft, `T3` expressive display + `TIER_3_MOTION_CONTRACT`), ban eyebrows/pill badges/ping dots/glow blobs/hamburger menus/Hero LCP preloader delays while preserving Awwwards quiet craft, and lock Astro 5, Svelte 5 Runes, Tailwind v4 `@theme` (zero `tailwind.config.*`), desktop-only Lenis, `375px` native scroll, and `pb-24 md:pb-0` Bottom Dynamic Capsule clearance.

---

## 🔵 STEP 1: BRAND HARVEST, LEGACY AUDIT & V4 BLUEPRINT (`Gemini 4 Neon high`)

```text
Read `GEMINI.md` (if present), `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, and ONLY the single selected preset row in `.prompts/04-directives/02_TASTE_PRESETS.md` (§02.1) + its single file `.prompts/04-directives/taste-presets/preset_[XX].md`.
⛔ FORBIDDEN: Do NOT scan the full preset catalog, and do NOT write production `src/` code in Step 1.

REDESIGN CONFIGURATION:
- TARGET PRESET: Preset [XX]
ANTI-CLONE VARIATION LOCK (MANDATORY):
- HERO_VARIANT: [#1 | #2 | #3] (from `hero_topology_pool`: MUST differ from previous same-industry client)
- FONT_SET: [primary (`typography`) | alt (`typography_alt`)]
- MID_SCROLL_RHYTHM: [Pilih 1: ledger-rows | sticky-split | asymmetric-bento | editorial-rail] + [Optional: 1 inverted dark/light contrast band mid-page]
- PROJECT TIER: [Pilih 1: Tier 1 LP / Katalog UMKM | Tier 2 Website Bisnis | Tier 3 Brand Storytelling (GSAP) | Custom Scope]
- ADAPTIVE FOOTER MODE: [Pilih 1: ENTERPRISE_MEGA_FOOTER | ARCHITECTURAL_MINIMAL_FOOTER]
- BRAND COLOR MODE: [Pilih 1: PRESERVE_EXISTING_BRAND_COLORS (Default) | USE_PRESET_PALETTE]

EXECUTE LEGACY HARVEST & V4 BLUEPRINT:
1. INSPECT EXISTING REPO (`package.json`, `astro.config.*`, `src/styles/`, `src/layouts/`, `src/components/`, `src/pages/`, `src/assets/`):
   - Classify the site's **Visitor Mode**: *Persuade (Marketing)* | *Operate (Workspace)* | *Read (Editorial/Docs)* | *Experience (Portfolio/Showcase)*.
   - Harvest the client's authentic brand colors (Brand Color Sovereignty: NEVER overwrite authentic brand colors unless `USE_PRESET_PALETTE` is chosen).
   - Inventory all existing pages/routes, real copy (`[HUMAN-LOCKED]` preserved verbatim), real images, and interactive widgets.
   - Flag legacy debt to be purged in Step 2: Tailwind v3 syntax / `tailwind.config.*`, top hamburger menus (`#css-nav-toggle`), raw `<img>` tags, Svelte 4 syntax, `user-select: none` body locks / right-click blockers (Benteng No. 4), eyebrows/pill badges/ping dots/glow blobs/Hero LCP preloader delays, em/en-dashes, and decorative `01/02` boxes.
2. LOCK MOTION, TIER & ISLAND CONTRACT (`02_STAGE_DESIGN_DNA.md` §04):
   - Universal Mobile Law: Mobile/touch (`375px`) MUST use strictly native browser scroll (ZERO Lenis on mobile across all tiers).
   - Tier 1 (LP/Katalog UMKM: proportional H1 `38px to 52px`, zero magnetic/kinetic cursor) & Tier 2 (Website Bisnis: H1 `48px to 68px`, desktop-only GPU micro-craft): Desktop Lenis + Pure CSS ringan (`overflow-x-clip`, `scroll-mt-24`, `data-lenis-prevent`, safe below-the-fold `[data-reveal]`). **STRICTLY ZERO GSAP.** (Tier 2 includes 0 to 2 optional Svelte 5 islands; LP may add up to 2 via add-on; Katalog Sheets/Admin includes filter/cart island; max 4 interactive components per site.)
   - Tier 3 Brand Storytelling & Custom Scope (`.prompts/STORYTELLING_GSAP_v4.md`): Expressive display + `TIER_3_MOTION_CONTRACT`, Desktop Lenis + Protected GSAP (`ScrollTrigger`/`SplitText` via `gsap-cwv-optimizer`, Zero-TBT, zero `opacity: 0` fade on Hero LCP) + 0 to 4 optional Svelte 5 islands.
   - Map exact `.astro` (0-JS static) vs `.svelte` (Runes, `client:visible`/`client:idle`) island boundaries.
3. TOTAL DOM MUTATION BLUEPRINT (ZERO CSS-RESKINNING):
   - Demolish legacy 50/50 or monotonous 3-card grids while preserving Awwwards quiet craft and Logo-Swap protection (never remove concrete client operational details for symmetry). Map every existing route to a transformed DOM skeleton obeying Preset [XX]'s selected `HERO_VARIANT`, `FONT_SET`, `MID_SCROLL_RHYTHM`, `RADIUS_SCOPE`, `BORDER/DEPTH_MODEL`, and `SYMMETRY` (must pass the Grayscale Silhouette Test; sibling MPA routes must differ across >= 4 of the 8 Structural Axes).
   - Enforce Scroll-Based Visual Ratio (Hero 90/10 -> Mid-scroll 60/40 -> Conversion 90/10), `Calm -> Engineered Peak -> Calm`, fluid `clamp()` typography (off-blacklist fonts), and mathematically verified WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` UI).
   - Lock 1:1 sibling `*.data.js` decoupling plan (moving any hardcoded `.astro` copy cleanly into sibling `.data.js` while keeping 100% of verified client facts and `[HUMAN-LOCKED]` strings intact).

OUTPUT (SAVE TO DISK AND STOP):
1. Generate/Update root `DESIGN.md` (complete Tailwind v4 `@theme` tokens, WCAG Contrast Table, Island Hydration Contract, Motion Tier Lock, Adaptive Footer & Mobile Bottom Dynamic Capsule spec).
2. Generate `.byddlk/redesign_blueprint.md` (Legacy Debt Purge Checklist + Complete Physical DOM Skeletons for every route).
3. Initialize `.byddlk/memory/context.md` (<= 50 lines).

🛑 STOP AFTER SAVING THESE FILES. Instruct me to open a fresh session on `Gemini 4 Neon (high)` for Step 2.
```

---

## 🟢 STEP 2: TOTAL DOM MUTATION & V4 REBUILD (`Gemini 4 Neon high` - FRESH SESSION)

```text
Read ONLY these files:
1. `GEMINI.md` (if present), `DESIGN.md`, and `.byddlk/redesign_blueprint.md`
2. `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md` & `.prompts/04-directives/00_MASTER_DIRECTIVE.md`
3. `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, & `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`
4. Conditional per Tier in `DESIGN.md`:
   - Tier 1 LP / Katalog UMKM: Read `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md` + `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` (for Katalog)
   - Tier 2 Website Bisnis: Read `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md` (+ selected JIT file in `.prompts/06-ui-patterns/` if named in `DESIGN.md`; ZERO GSAP; 0 to 2 optional Svelte 5 islands)
   - Tier 3 Brand Storytelling & Custom Scope: Follow `.prompts/STORYTELLING_GSAP_v4.md` & load global skill `gsap-cwv-optimizer` (0 to 4 optional Svelte 5 islands)

EXECUTE TOTAL V4.0 REDESIGN REBUILD:
1. PURGE LEGACY DEBT FIRST:
   - Upgrade CSS to pure Tailwind v4 (`@import "tailwindcss";` + `@theme` in `src/styles/global.css`; remove legacy `tailwind.config.*` if upgrading from v3; ask before uninstalling/installing packages via `pnpm`).
   - Completely purge legacy top hamburger markup (`#css-nav-toggle`, drawers) and any Benteng No. 4 (`user-select: none` body lock, right-click/`Ctrl+U` blocking).
2. REBUILD COMMON SHELLS:
   - `src/layouts/Layout.astro`: Strip `<meta name="generator">`, apply `pb-24 md:pb-0`, configure Desktop-only Lenis (`window.innerWidth >= 768 && !isTouchDevice` with `#hash` anchor scroll, Mobile = Native Scroll) + safe `html.reveal-ready` observer, and wire Protected GSAP ONLY if Tier 3 Brand Storytelling / Custom (`STORYTELLING_GSAP_v4.md`) is active.
   - `src/components/common/Navbar.astro`: Desktop top header (`hidden md:block`) + Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `id="btn-open-menu"`).
   - `src/components/common/Footer.astro`: Build strictly per `ADAPTIVE_FOOTER_MODE` in `DESIGN.md`.
   - `public/robots.txt`: Hardened anti-spy robots allowing organic search crawlers.
3. REBUILD PAGES SEQUENTIALLY (ONE BY ONE):
   - Follow `.byddlk/redesign_blueprint.md` DOM skeletons verbatim (no generic 3-card fallbacks).
   - Enforce 1:1 sibling `*.data.js` decoupling (preserve `[HUMAN-LOCKED]` strings verbatim and never strip concrete operational details for card symmetry; route unlocked copy to `Codex / GPT-6` in 2 separate ID/EN passes), Astro `<Image/>` static imports (zero raw `<img>`, zero string image paths in `.data.js`), `lucide-astro` icons (zero `01/02` boxes), Awwwards quiet craft (zero eyebrows, pill badges, ping dots, glow blobs, hamburger menus, or Hero LCP preloader delays), zero em/en-dashes, Svelte 5 Runes only (`$props`/`$state`/`$derived`), zero `transition-all`, `375px` native scroll, and Shift-Left Security (`.trim()`, `rel="noopener noreferrer"`, zero raw `innerHTML`/`set:html`/`{@html}`).
4. HARD COMPLIANCE GATE (RUN ALL COMMANDS BEFORE FINISHING):
   - `rg -nP '[\x{2014}\x{2013}]' src/` (0 matches)
   - `rg -n "sectionLabel|tagline|telemetryTag|eyebrow" src/components/` (0 matches)
   - `rg -nP '/\[0\.\d+\]|bg-\[var\(|text-\[var\(|border-\[var\(' src/` (0 matches)
   - `rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\]|space-y-|space-x-|transition-all)\b' src/` (0 matches)
   - `rg -i '\b(hamburger|ham-icon|css-nav-toggle|nav-toggle)\b' src/` (0 matches)
   - `rg 'id="mobile-nav-container"' src/components/common/Navbar.astro` (MUST match)
   - `rg -n "<img\b|set:html|\{@html|innerHTML|eval\(|new Function\(|javascript:|console\.log\(" src/` (0 matches; JSON-LD must use `safeJsonLd`)
   - Run `pnpm exec astro check` (if configured), `pnpm run build` until 0 errors and 0 warnings, and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors), then output an Execution Evidence Summary.
```

---

## 🟣 STEP 3: POST-REDESIGN AUDIT & SECURITY HARDENING (Recommended)
Jalankan read-only audit (`Hydrogen high` via `hydrogen-auditor`), mechanical code cleanup (`Gemini 4 Neon medium`), dan security hardening + visual/3-Gate verification (`Gemini 4 Neon high`) dari `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md` untuk memverifikasi `public/_headers` Cloudflare Pages dan mengunci build produksi.

---

## ⚡ BONUS: SURGICAL 1-SECTION REDESIGN (`Gemini 4 Neon high`)
Gunakan prompt mini ini kalau proyek lama Anda secara umum sudah bagus, hanya **1 komponen/seksi** yang terasa kaku atau kurang "mahal":

```text
Read `GEMINI.md`, `DESIGN.md` (if present), `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `src/styles/global.css`, and `[TARGET_COMPONENT_PATH]`.

MODIFIER MODE: [Pilih 1 atau 2: [BOLDER] | [QUIETER] | [DISTILL] | [DELIGHT] | [TYPESET]]
PROJECT TIER: [Tier 1 LP / Katalog UMKM | Tier 2 Website Bisnis | Tier 3 Brand Storytelling (GSAP) | Custom Scope]

SURGICAL REDESIGN RULES:
1. Mutate ONLY `[TARGET_COMPONENT_PATH]` (preserving `[HUMAN-LOCKED]` `*.data.js` strings verbatim and Logo-Swap operational details; route copy changes to `Codex / GPT-6` in 2 separate ID/EN passes) without altering colors outside `global.css` or breaking sibling sections.
2. Elevate layout silhouette, typographic contrast, and spacing rhythm strictly following Tier-Aware Calibration (`T1` `38px to 52px` zero magnetic cursor, `T2` `48px to 68px` + desktop GPU micro-craft, `T3` expressive display + `TIER_3_MOTION_CONTRACT`), Pure Tailwind v4 `@theme` (zero `tailwind.config.*`), Astro `<Image/>`, `lucide-astro`, Awwwards quiet craft (zero eyebrows, pill badges, ping dots, glow blobs, hamburger menus, or Hero LCP preloader delays), and zero `transition-all`.
3. Verify zero horizontal overflow and native scroll at `375px` mobile (`pb-24 md:pb-0` clearance), run `pnpm run build` (0 errors), and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors).
```
