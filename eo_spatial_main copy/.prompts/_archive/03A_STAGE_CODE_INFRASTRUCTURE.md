# Stage 3A — Code Infrastructure & Shell Assembly (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)` — **[LOCKED]**
**Session Rule:** Execute in a **fresh `gemini-cli` session** after Stage 2.
**Obey `GEMINI.md` first.**

**Required Context Reads (Strict Token Discipline):**
1. `DESIGN.md` *(Root visual design system, `@theme`, Island Hydration Contract, Adaptive Footer mode, Motion Tier)*
2. `.dniwebcraft/stage2_output.md` *(Locked DOM skeletons, `IMAGE_BRIEFS`, `DATA_SCHEMA_LOCK`)*
3. `.dniwebcraft/stage1b_copywriting.md` *(Complete verbatim copy)*
4. `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md` *(Tailwind v4 constitution)*
5. `.prompts/04-directives/00_MASTER_DIRECTIVE.md`

⛔ **FORBIDDEN:** Do NOT scan `02_TASTE_PRESETS.md` in Stage 3. Every visual token, radius, and DOM skeleton is already locked in `DESIGN.md` and `.dniwebcraft/stage2_output.md`.

---

## 00 — Pre-Flight Verification & Stack Guard (Mandatory Step 0)

Before writing any component code:
1. **Audit `package.json` first:** Verify exact installed major versions of `astro` (5+), `@tailwindcss/vite` (Tailwind v4), `svelte` (5+), `@astrojs/svelte`, `lucide-astro`, and `lenis` (plus `gsap` ONLY if Tier 3 Interactive). Never guess imports. Use `pnpm` strictly.
2. **Astro Config (`astro.config.mjs`):** Configure `@tailwindcss/vite` as a Vite plugin, `@astrojs/svelte()` integration (if islands exist), and `@astrojs/sitemap()` for default sitemap generation.
3. **Svelte 5 Runes Lock:** Use ONLY `$props()`, `$state()`, `$derived()`. Legacy Svelte 3/4 (`export let`, `$:`) is strictly forbidden. Escape literal closing script tags inside JS strings (`'</scri' + 'pt>'`).
4. **Local Assets First:** Inspect `src/assets/images/` before building. Prioritize existing local assets via static ES imports and Astro `<Image />`. NEVER use raw HTML `<img>` tags or store image paths as strings inside `.data.js`.

---

## 01 — Core Infrastructure & Token Laws

### 1. Centralized Tailwind v4 (`src/styles/global.css`)
- Entry point MUST be `@import "tailwindcss";` and `@import "./animations.css";`. NEVER create `tailwind.config.*` or use `@tailwind base/components/utilities`.
- Register all semantic tokens, OKLCH/HEX palette, fluid `clamp()` typography scales, spacing, radius scope, and custom chromatic shadows (`--shadow-l1..l4`) inside `@theme` and `:root` exactly matching `DESIGN.md`.
- **Zero v3 Syntax:** Use `bg-(--var)`, native slash opacity (`bg-black/50`, `border-white/8`), `bg-linear-to-*`, `flex flex-col gap-*`, `shrink-0`, `grow`, `shadow-xs`, `outline-hidden`, `aspect-video`, `aspect-square`.
- **Browser Surfaces:** Theme `::selection`, `caret-color`, thin scrollbar, sharp `focus-visible` rings, and `font-variant-numeric: tabular-nums` for metrics/pricing.
- **Zero `transition-all`:** Define explicit transition properties using calibrated motion tokens:
  - UI micro-interactions (`.btn-thunk`, `.card-thunk`, toggles): `150ms–250ms`, `cubic-bezier(0.2, 0, 0, 1)`.
  - Editorial scroll reveals: `600ms–800ms`, `cubic-bezier(0.16, 1, 0.3, 1)`.
  - Respect preset depth exceptions for `.card-thunk` (for zero-border or shadow-as-border presets, transition `box-shadow` or surface luminance instead of injecting a hard border).

### 2. Tier-Split Motion Infrastructure (`Layout.astro` & `src/styles/animations.css`)
- **Lenis Desktop Smooth Scroll (All Tiers):** Wire Lenis in `Layout.astro` strictly for non-touch desktop viewports (`window.innerWidth >= 768 && !isTouchDevice`, `touchMultiplier: 0`). Strictly disabled on mobile/touch screens.
- **Tier 1 ($399), Tier 2 ($699) & Katalog UMKM:**
  - **100% Pure CSS Motion + Lenis Desktop. STRICTLY ZERO GSAP.**
  - Provide a single below-the-fold scroll-reveal system (`[data-reveal]`) using CSS + minimal `IntersectionObserver` (guarded by `@media (prefers-reduced-motion: reduce)`).
  - **LCP Safeguard:** NEVER apply `opacity: 0` initial hidden states or opacity animations to above-the-fold Hero elements (Hero image or `<h1>`). Use pure `transform` / `clip-path` only.
- **Tier 3 ($899 Interactive / Creative Showcase):**
  - Implement Lenis Desktop + **Protected GSAP** (`src/scripts/GsapMotion.ts`) strictly via global skill `gsap-cwv-optimizer` (Zero-TBT deferred loader synced with `lenis.on('scroll', ScrollTrigger.update)`).
  - Do NOT attach the fallback CSS `IntersectionObserver` to elements already controlled by GSAP ScrollTrigger.

### 3. Clean Security & Defense Foundation (Elegant UX Standard)
- **Hardened `public/robots.txt`:** Allow organic search crawlers (`Googlebot`, `Bingbot`, `Applebot`, `DuckDuckBot`); disallow competitive SEO scrapers (`AhrefsBot`, `SemrushBot`, `Bytespider`, `DataForSeoBot`, `PetalBot`, `MJ12bot`, `SpyFu`, `CCBot`).
- **Zero Fingerprint:** Strip `<meta name="generator">` from `Layout.astro` `<head>`.
- **No Anti-UX Deterrents:** Do NOT apply `user-select: none` on `<body>`, do NOT block right-click, and do NOT hijack `Ctrl+U` / `Ctrl+S`.
- **Shift-Left Code Security:**
  - Enforce `.trim()` and length validation (`cleanInput.length >= 2`) on all text/form/search inputs; digits-only sanitization on phone inputs.
  - Enforce `rel="noopener noreferrer"` on every `target="_blank"` link.
  - Strictly ban unsafe raw `innerHTML`, Astro `set:html`, and unchecked Svelte `{@html}`.
  - Use parameterized `.bind()` on all Cloudflare D1 queries.
  - Never spread untrusted user input directly into Svelte `$state`.

---

## 02 — Mandatory Directory Structure & 1:1 Data Decoupling

Organize `src/` cleanly:
```text
src/
├── styles/
│   ├── animations.css             # Calibrated motion tokens, t-* micro-transitions & reduced-motion guards
│   └── global.css                 # @import "tailwindcss"; + @import "./animations.css"; + @theme
├── layouts/
│   └── Layout.astro               # Master Shell, Lenis desktop, basic SEO meta, safe pb-24 md:pb-0
├── assets/
│   └── images/                    # Static local images imported via astro:assets
├── scripts/
│   └── GsapMotion.ts              # (Tier 3 Interactive ONLY — omitted in Tier 1/2)
├── components/
│   ├── base/                      # Button.astro (.btn-thunk, min-h-12), Container.astro, SectionHeader.astro, HairlineDivider.astro
│   ├── common/
│   │   ├── Navbar.astro & Navbar.data.js       # Desktop top header + Mobile Bottom Dynamic Capsule
│   │   └── Footer.astro & Footer.data.js       # Adaptive per DESIGN.md (Mega-Footer OR Minimal Footer)
│   ├── [route]Page/               # Page-scoped sections (e.g., homePage/, servicesPage/)
│   │   └── [Section].astro & [Section].data.js # Strict 1:1 sibling data files
│   └── islands/                   # Svelte 5 Runes islands ONLY if mapped in DESIGN.md
└── pages/
    └── *.astro                    # Pristine orchestrators (< 100 lines each)
```

### Data Decoupling Laws
- **Strict 1:1 Sibling Pairing:** Every section component (`ComponentName.astro`) pairs with a sibling `ComponentName.data.js` in the same folder. Do NOT lump an entire page into one shared `home.data.js` and do NOT split data into a separate `src/data/` folder.
- **Verbatim Copy Fidelity:** Export copy verbatim from `.dniwebcraft/stage1b_copywriting.md`. NEVER inflate short cards into 80–150 word essays and NEVER truncate narrative sections.
- **Zero Slop Data:** Zero em-dashes (`—`), en-dashes (`–`), hanging hyphens (` - `), `//`, or eyebrow fields (`sectionLabel` / `tagline` rendered above headings). Zero decorative numbering (`01`, `02`); map `lucide-astro` icon names instead.

---

## 03 — Shell Components Mandate (Navbar & Adaptive Footer)

1. **`Navbar.astro` (Zero Hamburger — Locked Standard):**
   - **Desktop (`hidden md:block`):** Clean sticky architectural header with brand mark, primary route links, active path state, and optional single low-friction CTA if defined in `DESIGN.md`.
   - **Mobile (`id="mobile-nav-container"`, `fixed bottom-[env(safe-area-inset-bottom,1rem)] md:hidden`):** V1.6.1 **Bottom Dynamic Capsule** (collapsed floating pill expanding smoothly into a thumb-zone menu panel). Must maintain a solid or frosted opaque surface (`bg-(--bg-surface)/95`) so scrolled content never bleeds through.
   - **Forbidden:** Zero top-right hamburger menus, zero `#css-nav-toggle` markup.
   - **Safe Bottom Clearance:** Apply `pb-24 md:pb-0` on `<main>` or `<body>` in `Layout.astro`.

2. **`Footer.astro` (Adaptive per `DESIGN.md`):**
   - Build strictly according to `ADAPTIVE_FOOTER_MODE` locked in `DESIGN.md`:
     - `ENTERPRISE_MEGA_FOOTER`: Multi-column directory, brand authority statement, verified credentials, HQ & natural-format hours, direct routing contacts, legal links.
     - `ARCHITECTURAL_MINIMAL_FOOTER`: Clean 1px hairline layout, concise brand line, core routes, direct contact CTA, copyright.

---

## 04 — Stage 3A Deliverables & DNA Stamp

Execute foundation assembly cleanly (DO NOT build full pages until Stage 3B):
1. `astro.config.mjs` (Vite Tailwind v4 + Svelte 5 if needed + Sitemap)
2. `public/robots.txt` (Hardened anti-spy robots)
3. `src/styles/animations.css` & `src/styles/global.css`
4. `src/components/base/` (`Button.astro`, `Container.astro`, `SectionHeader.astro`, `HairlineDivider.astro`)
5. `src/components/common/` (`Navbar.astro` + `.data.js`, `Footer.astro` + `.data.js`)
6. `src/layouts/Layout.astro` (with Desktop Lenis + basic `<title>` / `<meta name="description">` + Tier 3 `GsapMotion.ts` if applicable)

### Component DNA Stamp (Line 1 Metadata)
Begin every generated UI/style file with a lightweight 1-line comment stamp:
`<!-- byDDLK V4 DNA | Preset: [XX] | Tier: [1/2/3] | Motion: [PureCSS/GSAP] -->` (or `/* ... */` for CSS/JS).
