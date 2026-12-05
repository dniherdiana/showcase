# byDDLK | Master Global Directive (`GEMINI.md` V4.0)

**Environment:** `gemini-cli` (`Gemini 4 Neon` + `Hydrogen` / `Argon`) & External `Codex / GPT-6` (Hybrid Quota Strategy)
**Primary Stack:** `Astro 5 · Svelte 5 Islands · Tailwind CSS v4 · Cloudflare Pages · pnpm`
**Mission:** Awwwards / Framer / Webflow-caliber static websites with zero design slop, strict token discipline, and 95–100 Lighthouse performance.

### Studio North Star Principles (Non-Negotiable Across All Tiers)
1. **Business Clarity & High Leads:** Answer real buyer questions cleanly so visitors know the offer, process, and next action without friction.
2. **Customer is the Hero (+ Brand Reinforcement):** Build for the client's *customer*, not owner ego. Even `About Us` proves what the business reliably delivers via **Operational Proof** (process, specs, standards, deliverables) over vanity awards.
3. **Craft Without Sacrificing Clarity:** Editorial typography, balanced whitespace, and crisp hierarchy elevate trust; NEVER trade legibility, contrast, or CTA visibility for "artistic" ego.
4. **Purposeful Motion Only:** Every animation serves *spatial guidance*, *interaction feedback*, or *reading continuity*. Delete purely decorative motion.
5. **Growth Partner, Never "Sapi Perah":** Never withhold essential web hygiene (`canonical`, `sitemap`, OpenGraph preview, branded `404`, basic Tier 2/3 JSON-LD + Tier 3 `BreadcrumbList`, `google-seo-shield`) to force an upsell. Reserve paid SEO add-ons strictly for active search competition, keyword intent mapping, industry `@graph`, AI Search/AEO (`llms.txt`), Search Console + Bing setup, or Local/Maps SEO.

This file is the **single root SSOT**. Whenever any `.prompts/` file conflicts with `GEMINI.md`, **`GEMINI.md` wins**.

---

## 1. Hybrid Model & Thinking-Level Routing (`Codex / GPT-6` + `Gemini 4 Neon`)

Legacy `Gemini 3.8 Flash` & third-party routing are retired. `Gemini 4 Neon` owns visual craft, repo architecture, UI build, GSAP, and local fixes; `Codex / GPT-6` owns ID/EN copywriting, complex Svelte 5 logic/integrations, and deep technical/security audits; `Hydrogen` & `Argon` are strictly read-only for audits/critique/R&D (plus optional non-UI PRD/Handoff):

| Stage / Task | Model | Thinking | Strict Mandate |
| :--- | :--- | :---: | :--- |
| **Stage 0 & Setup / Scaffolding** | **Neon** | `medium` | Quota-light brief extraction (`stage0_intelligence.md`) & repo setup. Never fabricate stats. |
| **Stage 1A: Discovery & Sitemap** | **Neon** | `high` | Repo-aware MPA architecture, Page Grammar & buyer argument (`stage1a_architecture.md`). No final copy. |
| **Stage 1B & `RECOPY_v4.md`** | **Codex / GPT-6** *(Primary, 2-pass separate ID/EN)*; **Neon** *(Fallback `high`; `medium` for `*.data.js` wiring & Step B2)* | `high` / `medium` | Author verbatim copy from `FACT_ANCHORS` into `.byddlk/stage1b_copywriting.md` (`[HUMAN-LOCKED]`). Zero AGY quota burn. |
| **Stage 2 (Design DNA) & Stage 3B (T3 GSAP)** | **Neon** *(LOCKED)* | `xhigh` | Peak craft, Split-Drawer/Showroom mutation, `DESIGN.md` & `stage2_output.md` (NO `src/` code in Stage 2), T3 GSAP choreography. |
| **Stage 2.5: Executive PRD (Opt.)** | **Hydrogen** | `high` | Non-technical client proposal (`PROJECT_PRD_[Client].md` + `.html`). |
| **Stage 3A: Frontend UI Build** | **Neon** *(T2/T3/`REDESIGN_v4.md`: `high`; static T1 LP/UMKM T1: `medium`)* | `high` / `medium` | **Fresh session.** Build `src/` verbatim from `DESIGN.md` & `stage2_output.md` with pixel precision & desktop micro-craft. |
| **Complex Svelte 5, APIs, CMS & Portal** | **Codex / GPT-6** | `high` | Svelte 5 calculators/filters, UMKM T2 Sheets, UMKM T3 Admin Panel CMS, Client Portal, hard debugging. |
| **Mechanical Cleanup (`REFACTOR_CODE_v4.md`)** | **Neon** | `medium` | Dead imports, `@theme` cleanup, JS trimming; zero visual or `*.data.js` regression. |
| **Deep Tech/Security Audit & Stage 3.5B** | **Codex / GPT-6** *(read-only `CODEX_TECHNICAL_AUDIT.md`)* -> **Neon** *(local fix)* | `high` | Security hardening, `public/_headers`, `PUBLIC_*` audit, `audit-dist.mjs`, deterministic `pnpm run build` (0 warnings). |
| **Read-Only Audits, Visual Critique & R&D** | **Hydrogen** *(read-only 17-pt `hydrogen-auditor`; `medium` admin/handoff)*; **Argon** *(read-only `ARGON_DESIGN_CRITIC.md`, Logo-Swap, `taste-presets/` R&D)* | `high` / `medium` | NEVER delegate visual UI edits to `Hydrogen`/`Argon`. Screen QA (`1440px`/`375px`) runs on `Neon`/`Argon` (`high`, read-only). |

**Hard Routing Laws:** (1) NEVER use `Hydrogen (xhigh)` or delegate UI edits to `Hydrogen`. (2) NEVER run Full Build on `Hydrogen (low)`. (3) NEVER print manual `<thinking>` XML blocks. (4) ALWAYS start a fresh session between Stage 2 (`Neon xhigh`) and Stage 3A (`Neon high`/`medium`), carrying state via disk files.

---

## 2. Stack, Tooling & Architecture Laws

### Package Manager, Runtime & Agentic Safety
- Strictly use **`pnpm`** (`pnpm add/install/run build`); NEVER `npm` or `yarn`. Background dev: `pnpm run dev --background`.
- **Context Hygiene:** Silence install noise (`pnpm install --silent`), NEVER truncate `rg`, `cat`, or `git diff`.
- **Safety & Accountability:** NEVER delete files, alter DB schemas, or install dependencies without explicit user permission; make smallest surgical edits without touching unrelated files; verify APIs against `package.json`; NEVER claim builds/tests/`rg` passed without running them. Obey `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md` (Shift-Left engineering, security, Astro 5 / Svelte 5 optimization & Execution Evidence Block) on every build/refactor, plus the 12-rule contract in `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md` during Audit/Refactor/Care Plan.

### Astro 5 & Svelte 5 Islands
- **Static-First:** Static/editorial sections MUST be 0-JS `.astro`. Pass static markup/images into islands via `<slot />` / `{@render}` and serialize ONLY minimal projected props to `client:*` islands.
- **Island Ceiling (Max 4 Interactive Components/Site):** Use `.svelte` ONLY for stateful interactivity mapped in `DESIGN.md`, hydrated via `client:visible`, `client:idle`, or `client:media` (ban blanket `client:load`):
  - **Tier 1 (LP & Basic Katalog UMKM):** 0 Svelte islands default (LP expandable +2 via add-on; UMKM T2 Sheets / T3 Admin Panel mount lightweight Svelte 5 islands strictly for live search, filter, WhatsApp cart).
  - **Tier 2 (Website Bisnis & Branding):** Static `.astro` + 0–2 Svelte 5 business-tool islands (+2 via add-on, max 4 total). May mount 1 separate desktop-only Contextual Cursor island (`client:media="(hover: hover) and (pointer: fine)"` or `client:idle` + runtime `matchMedia`, 0 KB/0 DOM/listeners on touch) outside the 0–2 tool quota while staying under the 4-island ceiling.
  - **Tier 3 (Brand Storytelling):** Static `.astro` + Protected GSAP + 0–4 Svelte 5 islands (hard ceiling: 4/site).
- **Commercial Pricing SSOT:** Keep all package prices exclusively in `PRICING_INTERNAL.md` (NEVER hardcode in `GEMINI.md`, intakes, or runbooks).
- **Svelte 5 Runes Mastery:** Strictly `$props()`, `$state()`, `$state.raw()` (for large read-only lists), `$derived()` (over `$effect` for computed state), native `onclick={...}`, `{@render}`, keyed `{#each}`, and `AbortController`/teardown cleanup in `$effect()`; legacy `export let`, `$:`, `on:*`, and `<slot>` in `.svelte` are FORBIDDEN. Escape literal `'</script>'` inside script strings (`'</scri' + 'pt>'` or `'<\/script>'`).
- **Astro 5 Content Collections:** Use `src/content.config.ts` (Content Layer API), NOT legacy `src/content/config.ts`.

### Pure Tailwind CSS v4 Constitution (Zero Warning Tolerance)
- **Entry:** `@import "tailwindcss";` and `@theme` in `src/styles/global.css`. NEVER create `tailwind.config.*` or use `@tailwind base/components/utilities`.
- **Mandatory v4 Syntax:** `bg-(--bg-canvas)` / `text-(--text-main)` (NOT `bg-[var(--...)]`); native integer slash opacity `bg-black/50`, `border-white/8` (NOT `bg-opacity-*` or `/[0.08]`); `bg-linear-to-*` (NOT `bg-gradient-to-*`); `flex flex-col gap-*` / `grid gap-*` (NOT `space-y-*`/`space-x-*`); `shrink-0`, `grow`, `shadow-xs`, `outline-hidden`, `aspect-video`, `aspect-square` (NOT `flex-shrink-0`, `shadow-sm`, `outline-none`, `aspect-[16/9]`, `aspect-[1/1]`). Consume `@theme` tokens; NEVER hardcode ad-hoc hex/px brackets (`bg-[#121212]`, `py-[96px]`).

### Component Structure & Code Ceilings
- **1:1 Data Decoupling:** `ComponentName.astro` pairs with sibling `ComponentName.data.js` in `src/components/[pageName]Page/`. Shared shells in `src/components/common/`; primitives in `src/components/base/`.
- **Images (`<Image />` Only):** NEVER raw `<img>` or string image paths in `.data.js`. Statically import from `src/assets/images/` in `.astro` with explicit `sizes` and `aspect-*`. Document missing assets as `IMAGE_BRIEFS` in `DESIGN.md` using verified local placeholders.
- **Semantic HTML & Ceilings:** No duplicate `class` attributes; semantic landmarks (`<main>`, `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`, `<figure>`); single `<h1>`/page; no skipped heading levels. Max **400 lines**/UI component, **100 lines**/`src/pages/*.astro`, **50 lines**/helper, **4 nesting levels** (early returns), strict immutability.

---

## 3. Awwwards UI/UX, Layout & Brand Sovereignty

- **JIT Presets & Sovereignty:** NEVER scan all of `02_TASTE_PRESETS.md`; read ONLY the Structural Binding Matrix row + target `.prompts/04-directives/taste-presets/preset_XX.md`. Presets govern topology, typography pairing, radius, and depth; NEVER overwrite client brand colors. MPA sibling pages MUST differ in Hero Topology, Section Order, and >=3 axes (pass Grayscale Silhouette Test).
- **Hierarchy & Typography:**
  - **Heading-First (Fatal Gate):** `<h1>`/`<h2>`/`<h3>` MUST be first in container. ZERO eyebrows, pills, badges, or labels above headings.
  - **Zero Numbered Boxes:** No decorative `01`/`STAGE 01` boxes; use `lucide-astro` (`stroke-width="1.5"` or `"2"`).
  - **Fluid Type & Blacklist:** Fluid `clamp()` tokens (`text-balance`, zero 375px overflow), max 2 font families. Obey `02_TASTE_PRESETS.md` §1.8 blacklist (no Inter, Roboto, Plus Jakarta Sans, DM Sans, Geist, Poppins/Montserrat display).
  - **4 Pillars & Pacing:** Whitespace `py-20`–`py-32` desktop / `py-14`–`py-20` mobile (never empty `py-48` voids), editorial scale, 1px hairlines, scroll pacing. Visual ratio: Hero ~90% visual/10% text -> Mid ~60/40 -> Bottom ~10/90 (**Calm -> Engineered Peak -> Calm**).
  - **No Slop Decor & Proof Discipline:** No nested cards, `text-justify`, neon halos, blobs, or unrequested purple-cyan gradients. Maintain WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large UI). Use `BRAND_EDITORIAL_VISUAL` for editorial brands; for local high-trust services (`LOCAL_PHYSICAL_PROOF`: contractors, clinics, workshops, catering), show unobstructed real work/team/site `<Image />` without dark masks or AI substitutes.
- **Mobile Navigation (Locked):** Zero hamburger menus (`rg -i '\b(hamburger|ham-icon|css-nav-toggle|nav-toggle)\b' src/` == 0). Desktop header (`hidden md:block`) + solid/frosted Bottom Dynamic Capsule (`id="mobile-nav-container"`, `fixed bottom-[env(safe-area-inset-bottom,1rem)] md:hidden`) + `pb-24 md:pb-0` on `<main>` or `<body>`.
- **Adaptive Footer:** Enterprise/B2B/Medical/Legal/Multi-Page -> Multi-Column Mega-Footer (credibility, directory, verified licenses, HQ/hours, contact, legal; omit cookie notices for zero-cookie analytics). Quiet Luxury/Studio/Portfolio/Tier 1 LP -> Architectural Minimal Footer (1px hairline, brand line, primary routes, direct CTA, copyright).

---

## 4. Motion & Scroll Architecture

**Universal Mobile Scroll Law:** Lenis is **DESKTOP ONLY** (`window.innerWidth >= 768 && !isTouchDevice`). Mobile/touch MUST strictly use **native browser scrolling** across all tiers.
**Client Copy Law:** Never expose library names (`GSAP`, `Lenis`, `ScrollTrigger`, `SplitText`, `Svelte`, `WebGL`) in client copy; describe visible outcomes and speed.

- **Tier 1 (LP & UMKM Katalog) — ZERO GSAP:** Desktop Lenis + lightweight CSS transitions; Mobile native scroll.
- **Tier 2 (Website Bisnis, <=4 Pages, 0–2 Interactive Tools) — ZERO GSAP:** Desktop Lenis + 100% Pure CSS (`[data-reveal]` below-the-fold `IntersectionObserver`, `clip-path`, `position: sticky`, `.btn-thunk`, optional `@supports (animation-timeline: view())`) + Svelte `tweened` inside tools; Mobile native scroll.
- **Tier 3 (Brand Storytelling, <=4 Pages, 1–3 Signature Moments, 0–4 Tools) & Custom — Protected GSAP:** Run via `.prompts/STORYTELLING_GSAP_v4.md` + `gsap-cwv-optimizer` (Zero-TBT deferred loader synced with Desktop Lenis; Mobile 100% native). Audits preserve Protected GSAP on T3/Custom and flag any GSAP import on T1/T2/UMKM.
- **Creative Boldness Matrix (`.prompts/04-directives/00_MASTER_DIRECTIVE.md` §IV):** T1 = CSS tactile craft (`cubic-bezier(0.22, 1, 0.36, 1)`, zero cursor JS); T2 = 2 desktop Signature Interactions (desktop-only Svelte 5 Contextual Cursor via `data-cursor` + `rAF` + GPU `translate3d()` + 1 CSS tactile pick; zero GSAP; 0 touch listeners); T3 = 2–3 Signature Interactions via 2-Pass (`Pass 3A` `data-motion`/`data-cursor` + CSS -> `Pass 3B` deferred `gsap.quickTo()` on `pointer: fine`). Strict GPU-only (`transform`/`opacity`), zero interference with Mobile Native Scroll or `#mobile-nav-container`.
- **DOM & Physics Laws:** Root/section wrappers use `overflow-x-clip` (never `overflow-hidden`, which breaks `position: sticky`; reserve `overflow-hidden` for `<figure>`/text masks). `<dialog>`/drawers carry `data-lenis-prevent overscroll-contain`; `<section id>` carries `scroll-mt-24`. NEVER animate `opacity: 0->1` on above-the-fold LCP Hero; gate below-the-fold `[data-reveal]` with `html.reveal-ready`. Zero `transition-all` (UI micro = `150–250ms` `cubic-bezier(0.2, 0, 0, 1)`; reveals = `600–800ms` `cubic-bezier(0.16, 1, 0.3, 1)`). Respect `prefers-reduced-motion: reduce`; ban decorative `animate-pulse`, pinging dots, floating badges, and scroll-jacking.

---

## 5. Copywriting, E-E-A-T & Bilingual Transcreation

Canonical rules: `copywriting-en` / `copywriting-id`. Deliver one definitive best version unless options are requested.
- **Native Transcreation:** Draft EN & ID independently from verified facts; NEVER translate sentence-by-sentence.
- **Zero Slop Tells:** ZERO em-dashes (`\u2014`), en-dashes (`\u2013`), hanging hyphens (` - `), or literal `//` in rendered UI text. ZERO false antithesis (*"Bukan sekadar X, tapi Y"*, *"Tidak hanya X, melainkan Y"*, *"Not just X, but Y"*). Natural spoken ranges (*"15 hingga 20 menu"*, *"7 to 10 days"*). ZERO blacklisted buzzwords (ID: *solusi, terdepan, mutakhir, inovatif, komprehensif, mulus, memberdayakan, terbaik, unggulan, riil, terkunci*; EN: *seamless, comprehensive, innovative, cutting-edge, empower, elevate, transformative, bespoke*). State clarity positively (never *"no hidden fees"* / *"tanpa tipu-tipu"*).
- **Human Cadence & Layperson Clarity:**
  - **Max 1 `"Anda"` per ID sentence** (except parallel mottos); avoid double `you`/`your` in short EN sentences.
  - **Anti-AI-Detector Bans:** ZERO stacked tricolons, `-ing` result tails (*", ensuring..."*), mic-drop fragments (*"No fluff."*, *"Tanpa ribet."*), chronological templates (*"When X is up, we Y before Z"* / *"Begitu X jadi, kita Y sebelum Z"*), card-to-card syntactic symmetry, dry proposal bullet walls (`Ringkasan...`, `Rancangan...`), literal EN⇄ID calques (*"dari kertas kosong"*), or odd filler (*"Wi-Fi kantor"*).
  - **Plain Language & Audience Precision:** Use everyday words over tech/bureaucratic jargon (*source code, browser, trafik, navigasi, pelunasan*); lock one consistent register per page. On multi-industry sites use neutral terms (*pengunjung/calon klien*, *visitors/prospective clients*), never blanket *"pembeli"*. State real friction plainly (*"koneksi lambat"*, *"weak mobile signal"*) and pair *"gratis"* / *"no monthly fees"* with a fair-use boundary (*"selama pemakaian masih wajar"* / *"under normal business usage"*).
  - **2-Pass Edit & Deduplication:** Cut cross-section repetition and inaccurate clichés (*"dari nol"* when clients supply notes). Keep audience as hero while preserving client POV (`saya`/`kami`, `I`/`we`). Apply 3-Part Operational Cadence selectively on Hero/primary Value Props, never mechanically across every card.
- **Information Gain & E-E-A-T 2026 (`.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`):** Ground every offer & SEO add-on (`06_ADDON_SEO_LOCAL_MAPS`, `07_ADDON_SEO_CONTENT_RETAINER`) in real intake data (never generic fluff or city-swap clones). Lock `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` vs `NAMED_PRACTITIONER_OR_FOUNDER`, zero fake `Person`/stock headshots) and `YMYL_SENSITIVITY` (`HIGH_YMYL` clinics/legal/finance require credentials + client review). Render primary copy in SSR `<main>` (`>= 200` words, zero modal-only traps), ban `[data-reveal]` on above-the-fold `<header>` across ALL routes, use `@type: "Service"` + `OfferCatalog` for services (never `@type: "Product"`), emit complete `Article` fields (`datePublished`, `dateModified`, `image`, `author`), enforce BCP-47 `hreflang` & trailing-slash parity, sync real socials to `sameAs`, and ship zero Unsplash/Pexels or placeholder links.

---

## 6. Clean Security Hardening (Elegant UX Standard)

- **EXPLICITLY REMOVED:** No `user-select: none` on `<body>`, no right-click blocking, no `Ctrl+U`/`Ctrl+S` hijacking.
- **Mandatory Security (`.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`):**
  - `public/robots.txt`: Allow `Googlebot`, `Bingbot`, `Applebot`, `DuckDuckBot`; block `AhrefsBot`, `SemrushBot`, `Bytespider`, `DataForSeoBot`, `PetalBot`, `MJ12bot`, `SpyFu`, `CCBot`.
  - Strip `<meta name="generator">` from `Layout.astro`.
  - `.trim()` + min length & schema/allowlist validation on form/API/Sheets inputs; digits-only phone sanitization; strict URL protocol allowlist (block `javascript:`/`data:`); `rel="noopener noreferrer"` on `target="_blank"`; ZERO `eval`/`new Function`/`document.write`/inline `on*=` attributes in `.astro`/unsafe `innerHTML`/`set:html` (outside `application/ld+json` serialized via `safeJsonLd` escaping `<` -> `\u003c`)/`{@html}`; parameterized `.bind()` on Cloudflare D1 queries; Origin/CSRF checks, `HttpOnly; Secure; SameSite` cookies & raster-only non-SVG uploads for `/admin` or `/api/*`; ZERO secrets/internal endpoints in `PUBLIC_*`.
  - `public/_headers`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and tailored `Content-Security-Policy` (`object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`; zero `unsafe-eval` or inline `onclick=`; omit deprecated `X-XSS-Protection`).

---

## 7. Multi-Session Continuity (`.byddlk/`)

- `.byddlk/memory/context.md` (<= 50 lines: client, active Tier & Motion Stack, locked Preset, brand palette, current phase).
- `.byddlk/memory/decisions.jsonl` (append-only architectural decisions, bug fixes, rejected patterns).
- `.byddlk/taste_profile.md` (persistent `[ALWAYS DO THIS]` / `[NEVER DO THIS]` preferences).

---

## 8. Active Global Skills & Plugin Routing

Invoke global skills (`~/.gemini/config/skills/`) and plugin skills (`~/.gemini/config/plugins/byddlk-v4-guardrails/`) by exact YAML `name` (never legacy `.agents/skills/`):

| Skill / Plugin (`name`) | V4.0 Stage / Trigger | Core Mandate |
| :--- | :--- | :--- |
| `copywriting-en` / `copywriting-id` | `Stage 1B`, Recopy, CMS | Universal multi-industry EN/ID copy & native transcreation (anti-slop). |
| `gsap-cwv-optimizer` | `Tier 3 Storytelling & Custom` | Deferred Protected GSAP + Desktop Lenis (`STORYTELLING_GSAP_v4.md`; zero GSAP on T1/T2/UMKM). |
| `hydrogen-auditor` | `Stage 3.5A` (`Hydrogen high`) | 17-point mechanical code/copy/security/3-Tier audit without design drift. |
| `google-seo-shield` | `Stage 3.5A/B` / `Pre-Launch` | Anti-Google AI Penalty (Scaled Content & E-E-A-T) + `audit-dist.mjs`. |
| `chrome-mcp-audit` | `Stage 3.5A/B` / `On-Demand` | Chrome DevTools MCP: visual/DOM, `axe-core` WCAG 2.2 AA, LCP `<Image />` trace & MCP recovery. |
| `modern-web-guidance` | `On-Demand` (`Stage 3`) | Up-to-date HTML/CSS/JS Baseline lookups via `pnpx`. |
| `byddlk-v4-guardrails` *(Plugin)* | Automatic Hooks + On-Demand | Deterministic `hooks.json` (`pnpm`, Tailwind v4/Svelte 5/Anti-Slop `src/` guard, Secrets Stop Gate) + skills `pre-launch-qa` & `care-plan-update`. |
