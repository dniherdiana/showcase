# Stage 3: Production Code Infrastructure, Page Assembly & Hard Compliance Gate (V4.0)

**Calibrated Model:** `Gemini 4 Neon (high)` for Tier 2 & Tier 3 UI (`Gemini 4 Neon (medium)` permitted for rapid static Tier 1 LP & UMKM T1 Polos; `Codex / GPT-6` for heavy Svelte 5 Runes logic & Sheets/Admin/Portal integrations) · **Fresh Session Required**
*Obeys all root laws in `GEMINI.md` (Astro 5, Svelte 5 Runes, Tailwind CSS v4, 3-Tier Motion, Mobile Native Scroll, 1:1 `*.data.js` decoupling, Clean Security) without repeating them here.*

**Required Context Reads (Strict Token Discipline):**
1. `DESIGN.md` *(locked `@theme`, Island Hydration Contract, Adaptive Footer mode, Motion Tier)*
2. `.byddlk/stage2_output.md` *(locked DOM skeletons, `IMAGE_BRIEFS`, `DATA_SCHEMA_LOCK`)* & `.byddlk/stage1b_copywriting.md` *(verbatim copy)*
3. `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `00_MASTER_DIRECTIVE.md`, `04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `06_APP_LIKE_DNA_DIRECTIVE.md`, `09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`
4. Conditional per Tier: Tier 1 (LP / Katalog UMKM) -> `07_PREMIUM_KINETIC_DIRECTIVE.md` + `06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` (for Katalog) | Tier 2 (Website Bisnis · 0 to 2 Svelte Islands · Zero GSAP) -> `07_PREMIUM_KINETIC_DIRECTIVE.md` (+ selected JIT pattern in `06-ui-patterns/` ONLY if named in `DESIGN.md`) | Tier 3 (Brand Storytelling · Protected GSAP · 0 to 4 Svelte Islands) & Custom Scope -> run `.prompts/STORYTELLING_GSAP_v4.md`.

⛔ **FORBIDDEN:** Do NOT scan `02_TASTE_PRESETS.md` in Stage 3; every token, radius, and DOM skeleton is already locked in `DESIGN.md` and `stage2_output.md`.

---

## 01: Phase A: Pre-Flight Verification & Shell Foundation

Execute foundation assembly cleanly BEFORE assembling pages:
1. **Audit `package.json`, Starter Kit & Local Assets First:** If starting from `ACTIVE_PROJECTS/_TEMPLATE_PROJECT/`, adapt its existing shell (`Layout.astro`, `NavigationShell.astro`, `LenisDesktop.js`, `GlobalObserver.js`, `global.css`, `public/_headers`) instead of rewriting boilerplate from scratch. Verify installed major versions (`astro` 5+, `@tailwindcss/vite`, `svelte` 5+, `@astrojs/svelte`, `lucide-astro`, `lenis`; **ZERO `gsap`** across Tiers 1 to 2 & UMKM). Inspect `src/assets/images/` before building.
2. **Core Config & Styles:**
   - `astro.config.mjs`: Wire `@tailwindcss/vite`, `@astrojs/sitemap()` (standard indexing hygiene on every build), and `@astrojs/svelte()` (only if islands exist).
   - `src/styles/global.css` + `src/styles/animations.css`: Implement `@theme` & `:root` tokens verbatim from `DESIGN.md` (chromatic `--shadow-l1..l4`, `color-scheme: light` or `dark` matching the palette on `:root`, `touch-action: manipulation` + intentional `-webkit-tap-highlight-color` on interactive controls, `::selection`, `caret-color`, `tabular-nums` utility for prices/tables/counters, `.btn-thunk`/`.card-thunk`, opt-in `html.reveal-ready` safe `[data-reveal]`, and `--reveal-i` CSS stagger).
3. **Standard 3-Tier Motion & DOM Architecture (`Layout.astro` & `animations.css` | ZERO GSAP):**
   - **Desktop Lenis (All 3 Tiers):** Non-touch desktop only (`window.innerWidth >= 768 && !isTouchDevice`, `touchMultiplier: 0`) with `#hash` anchor smooth scroll binding (`lenis.scrollTo()`). Strictly disabled on mobile/touch.
   - **Pure CSS Light Motion:** Below-the-fold `[data-reveal]` via single `IntersectionObserver` (guarded by `html.reveal-ready` so content is never trapped at `opacity: 0`), `clip-path` with 2-layer `<figure>` overscan wrapper for subtle parallax, `position: sticky`, `.btn-thunk`, and lightweight CSS/Svelte `tweened` transitions inside any mapped Svelte 5 interactive module (`0 to 2` on Tier 2, `0 to 4` on Tier 3).
   - **Mandatory DOM Rules for CSS + Lenis Harmony:**
     - Use `overflow-x-clip` on `<main>` and `<section>` wrappers (NEVER `overflow-hidden` over `position: sticky`). Reserve `overflow-hidden` strictly for `<figure>` media frames and text mask spans.
     - Add `scroll-mt-24` to every `<section id="...">` so sticky desktop header never overlaps anchor headings.
     - Add `data-lenis-prevent overscroll-contain` to every `<dialog>`, drawer, or internal scrollable sidebar/panel.
     - Apply `content-visibility: auto; contain-intrinsic-size: auto 900px;` only to lower-page wrapper blocks that do NOT contain cross-section `sticky` elements.
     - Strictly ZERO `[data-reveal]` or `opacity: 0` on above-the-fold Hero LCP.
   - **Tier Craft & Pre-Build Motion Hooks (`02_STAGE_DESIGN_DNA.md` §04):** Obey the project's locked Tier Matrix strictly: (a) **Tier 1:** functional CSS conversion craft only (decisive hovers, instant filters; zero magnetic cursors or kinetic hover distractions); (b) **Tier 2:** implement the specified desktop-only GPU micro-interactions (`@media (hover: hover) and (pointer: fine)`: subtle magnetic CTAs, kinetic hover previews, crisp text-swap/inverted-surface hovers, plus optional desktop-only Contextual Cursor `client:idle`) without bloating mobile; (c) **Tier 3 Pass 3A:** if `DESIGN.md` contains a `TIER_3_MOTION_CONTRACT`, build the exact required DOM wrappers and `data-motion="..."` / `data-cursor="..."` hooks cleanly at `opacity-100` with ZERO GSAP code yet (Progressive Enhancement).
   - *(Note: High-Rate Flagship GSAP Storytelling Pass 3B is strictly isolated in `.prompts/STORYTELLING_GSAP_v4.md`.)*
4. **Core Shell Deliverables (`src/components/base/`, `common/`, `layouts/`, `public/`):**
   - `src/components/base/`: `Button.astro` (`.btn-thunk`, `min-h-12`), `Container.astro`, `SectionHeader.astro` (Heading-First), `HairlineDivider.astro`.
   - `src/components/common/Navbar.astro` + `Navbar.data.js`: Desktop top header (`hidden md:block`, isolate transparency to `md:bg-transparent`) + Mobile **Bottom Dynamic Capsule** (`id="mobile-nav-container"`, `id="btn-open-menu"`, opaque/frosted `bg-surface-panel/95`).
   - `src/components/common/Footer.astro` + `Footer.data.js`: Strictly per `ADAPTIVE_FOOTER_MODE` (`ENTERPRISE_MEGA_FOOTER` or `ARCHITECTURAL_MINIMAL_FOOTER`).
   - `src/layouts/Layout.astro`: Remove/suppress `<meta name="generator">`, set `<meta name="theme-color">` matching the canvas color (NEVER lock viewport zoom with `user-scalable=no` / `maximum-scale=1`), render a localized keyboard skip link (`<a href="#main-content" class="sr-only focus:not-sr-only ...">`) targeting `<main id="main-content">`, apply `pb-24 md:pb-0` on `<main>`/`<body>`, wire basic `<title>` & `<meta name="description">`, Desktop Lenis + anchor handler + `html.reveal-ready` observer, and optional Cloudflare beacon slot.
5. **Line 1 DNA Stamp:** Begin every generated `.astro`/`.svelte`/`.css`/`.ts` file with:
   `<!-- byDDLK V4 DNA | Preset: [XX] | Tier: [1/2/3] | Motion: PureCSS+Lenis -->` (or `/* ... */`).

### Edge Security & Zero-Cookie Analytics (Cloudflare Pages | `10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`)
- **`public/_headers` (Mandatory):** Always emit 4 modern security headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=()`) plus tailored `Content-Security-Policy` including `object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'` (zero `unsafe-eval`). STRICTLY OMIT deprecated `X-XSS-Protection`.
- **Shared Security Primitives:** Centralize `src/utils/safeJsonLd.ts` (`JSON.stringify(data).replace(/</g, '\\u003c')`) for ALL `application/ld+json` `set:html` tags, and `src/utils/sanitizeUrl.ts` (protocol allowlist `https:|http:|mailto:|tel:|/`) for dynamic links.
- **Zero-Fingerprint Head:** Remove or suppress `<meta name="generator">` in `Layout.astro`.
- **`public/robots.txt`:** Allow search & AI bots (`Googlebot`, `Bingbot`, `Applebot`, `ChatGPT-User`, `Claude-Web`, `PerplexityBot`); make blocking third-party SEO crawlers (`AhrefsBot`, `SemrushBot`, `Bytespider`, `PetalBot`, `SpyFu`) optional per client SEO needs.
- **Zero-Cookie Analytics (Optional):** Support `PUBLIC_CF_BEACON_TOKEN` Cloudflare Web Analytics (`<1KB`, zero-cookie, no GA4, no cookie banner).
- **Clean UX Reaffirmation:** ZERO right-click blockers, ZERO `Ctrl+U`/`Ctrl+S` blockers, ZERO `user-select: none` body locks.

### SEO, Default E-E-A-T & Sharing Hygiene Baseline (Included Standard | `09_CORE_UPDATE_EEAT_DIRECTIVE.md`)
- **Included Free on EVERY Build (Never Withheld):** `<title>`, `<meta name="description">`, `<link rel="canonical">` (trailing-slash parity with Astro directory build + Cloudflare Pages), `@astrojs/sitemap` (matching HTML BCP-47 `hreflang` codes on bilingual sites), OpenGraph & Twitter Card tags (`og:title`, `og:description`, `og:image`, `og:url` verified non-404), branded `src/pages/404.astro` (`noindex, follow`), single `<h1>`, factual image `alt`, `public/_headers`, clean `public/robots.txt`, stripped `<meta name="generator">`, safe `html.reveal-ready` CSS reveal (ZERO `[data-reveal]` on above-the-fold `<header>` across ALL routes), SSR-visible primary descriptions (`>= 200` words on primary routes, zero modal-only copy traps), zero Unsplash/Pexels stock URLs or placeholder social links, and `google-seo-shield` `audit-dist.mjs` verification.
- **Included Per Tier & Schema Accuracy:** Obey `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` vs `NAMED_PRACTITIONER_OR_FOUNDER`, zero fake `Person`, real `addressLocality` + active `sameAs` synced with Footer). Tier 1 Katalog UMKM gets `FAQPage` Store Notice JSON-LD (+ `/produk/[slug]` with tangible `Product` schema on T3); Tier 2 gets 1 core entity JSON-LD (`Organization` / `LocalBusiness` subtype / `ProfessionalService`) on homepage; Tier 3 gets core entity JSON-LD + `BreadcrumbList` across subpages. Strictly use `@type: "Service"` + `hasOfferCatalog`/`Offer` for intangible service packages (NEVER `@type: "Product"` for services), emit complete `Article` fields (`datePublished`, `dateModified`, `image`, `author`, `publisher`) on editorial routes, and NEVER emit fabricated `AggregateRating`.
- **Optional Paid Strategy Add-ons (`02_ADDON_SEO_FULL.md`, `06_ADDON_SEO_LOCAL_MAPS.md`, `07_ADDON_SEO_CONTENT_RETAINER.md`):** Reserved strictly for active search competition and AI Search (AEO) strategy beyond standard hygiene: keyword intent mapping (`docs/seo_keyword_map.md`), industry multi-schema `@graph`, `public/llms.txt` + AEO Q&A formatting, Google Search Console & Bing Webmaster setup, Google Maps / Local N.A.P. + Geo-schema + CWV-safe map facade, or SME-sourced editorial articles.

---

## 02: Phase B: Sequential Page-by-Page Assembly & Craft Rules

Build MPA routes **ONE BY ONE** (`index.astro` -> next route). Follow the `src/` tree in `04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`.

1. **8-Axis Silhouette Diversity & Skeleton Fidelity:**
   - Before building route N, read previously built `.astro` routes and `.byddlk/page_signature_manifest.md`.
   - Enforce differences in `HERO_TOPOLOGY`, `SECTION_ORDER`, and `>= 3` additional axes (minimum 4 differing axes across sibling pages).
   - Implement `MANDATORY_DYNAMIC_DOM_SKELETONS` verbatim from `stage2_output.md`; never collapse into generic 3-card grids or 50/50 splits.
2. **Strict 1:1 Sibling Data Decoupling:**
   - Pair every `SectionName.astro` with sibling `SectionName.data.js` inside `src/components/[route]Page/`. Never lump a page into one `home.data.js` or put string image paths inside `.data.js`.
   - Copy text verbatim from `stage1b_copywriting.md` (zero inflation, zero truncation, zero `eyebrow`/`sectionLabel` fields).
3. **Media & Astro `<Image />` Gate:**
   - Static ES imports from `src/assets/images/` with explicit `sizes` and `aspect-*` (`loading="eager" fetchpriority="high" decoding="sync"` on Hero LCP, zero `opacity: 0` fade).
   - If a local asset is not supplied yet, import a verified local placeholder asset OR render the preset's structured atmospheric/metric surface per `DESIGN.md`; never hallucinate external URLs.
   - Maintain `>= 4.5:1` AA contrast for text over imagery against the **lightest** region; never repeat identical crops.
4. **Conditional Svelte 5 Island Contract (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`):**
   - Mount `.svelte` islands ONLY if mapped in `DESIGN.md` (`client:visible`, `client:idle`, or `client:media="(hover: hover) and (pointer: fine)"` for desktop-only islands so mobile downloads 0 KB; never blanket `client:load`; omit on static Tier 1/2 builds).
   - **Minimal Island Payload & Static Slots:** Pass ONLY projected primitive fields needed by the island (never entire `*.data.js` objects); render static markup/icons/images via `<slot />` / `{@render children()}`.
   - **Svelte 5 Runes Mastery:** Strictly typed `$props<Props>()`, `$derived`/`$derived.by` over `$effect` for computed values, `$state.raw()` for large read-only arrays/catalogs, keyed `{#each}` blocks (`(item.id)`), native `onclick={...}` (zero `on:*` or `<slot>` in `.svelte`), `AbortController` + teardown cleanup in `$effect`, and zero top-level `window`/`document` access (SSR parity).
   - Implement complete UX states in the project's active language (empty, valid, inline error with `aria-live="polite"`, `150 to 200ms` tactile feedback, `min-h-12` tap targets, `tabular-nums` on dynamic prices/stats/carts), real deterministic math/filtering (no fake dashboards), `.trim()`/digits-only sanitization, and listener cleanup on unmount.
   - **Form, Action & Focus Ergonomics (All Forms & Interactive Controls):** Use semantic `<button>` for actions and `<a>` for navigation (ZERO `<div onclick>`/`<span onclick>`); set `aria-hidden="true"` on decorative icons and `aria-label` on icon-only buttons; wire matching `type`, `inputmode`, `autocomplete`, and `spellcheck="false"` (emails/codes/usernames); NEVER block `paste` or pre-disable submit buttons before interaction (focus first invalid field on submit; disable + spinner only while in-flight); wrap checkboxes/radios with `<label>` as one unified hit target; and require confirmation/undo on destructive CMS actions.
5. **Engineered Peak, Pacing & Optical Polish:**
   - Follow `Calm -> Engineered Peak -> Calm` and Scroll-Based Ratio (Hero 90/10 -> Mid-scroll 60/40 -> Conversion 90/10). Keep adjacent sections quiet so the Peak stands out; apply preset-native activators only if a focal section feels flat.
   - Dark-mode compensation: slightly looser leading and clean tracking on light-on-dark text. Pass basic SEO `title`/`description` props per route (emit Tier-standard JSON-LD per the SEO Baseline above; reserve industry multi-schema `@graph` for `02_ADDON_SEO_FULL.md`). Never write duplicate `class` attributes on one tag.
   - **JIT UI Patterns (`.prompts/06-ui-patterns/`):** Load ONLY if matched to Tier and selected in `DESIGN.md`: Tier 1 -> `05_STORE_NOTICE_SCHEMA_PATTERN.md`; Tier 2/3 -> `02_STICKY_STACKING_CARDS.md`, `03_STICKY_ROTATING_BADGE.md` (`hidden md:block`), `04_PURE_CSS_CASE_STUDY_SPLIT.md`, or optional `05`.

---

## 03: Hard Compliance Gate (Run After Each Page & Final Build)

Execute every command below in `gemini-cli` (DO NOT guess) and log `COMPLIANCE_PASS` / `COMPLIANCE_FAIL` + 8 Structural Axes in `.byddlk/page_signature_manifest.md`:

```bash
# A. Zero em/en-dashes & literal // in data files
rg -nP '[\x{2014}\x{2013}]' src/components/<pageDir> src/pages/
rg -nP '\x{002F}\x{002F}' src/components/<pageDir>/*.data.js

# B. Zero eyebrows above headings
rg -n "sectionLabel|tagline|telemetryTag|eyebrow" src/components/<pageDir>

# C. Pure Tailwind v4 syntax (MUST return 0)
rg -nP '/\[0\.\d+\]|bg-\[var\(|text-\[var\(|border-\[var\(' src/components/<pageDir>
rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\]|space-y-|space-x-|flex-shrink-0|flex-grow|transition-all)\b' src/components/<pageDir>

# D. Zero raw <img>, zero external stock URLs & zero unsafe HTML injection (MUST return 0)
rg -n "<img\b|images\.unsplash\.com|images\.pexels\.com|set:html|\{@html|innerHTML" src/components/<pageDir> src/pages/

# E. Mobile Nav Compliance (run after shell + index assembly)
rg -i '\b(hamburger|ham-icon|css-nav-toggle|nav-toggle)\b' src/
rg 'id="mobile-nav-container"' src/components/common/Navbar.astro

# F. Security, Runtime Hygiene & Anti-Bloat (MUST return 0)
rg -nP '\b(eval|document\.write)\s*\(|new\s+Function\s*\(|javascript:' src/
rg -nP 'target=["'\'']_blank["'\''](?![^>]*\brel=["'\''][^"'\'']*noopener)' src/
rg -n 'set:html=\{JSON\.stringify\(' src/
rg -n "console\.log\(|window\.addEventListener\(\s*['\"]scroll['\"]" src/
```

Final checks before handoff to Stage 3.5:
- Confirm single `<h1>` per page, Heading-First, 375px mobile overflow = 0, and grayscale silhouette uniqueness across routes.
- Run `pnpm exec astro check` (if configured in `package.json`), `pnpm run build` until **0 errors and 0 warnings**, and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors; verify JS/image bundle budgets).
- Output a concise **Execution Evidence Summary** (files created/modified, rationale, executed commands + actual outputs, and any deferred trade-offs logged in `.byddlk/memory/decisions.jsonl`).
