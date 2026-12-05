# Stage 3B — Page Assembly, Islands & Hard Compliance Gate (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)` — **[LOCKED]**
**Position in Workflow:** Continues immediately from Stage 3A foundation. Reads locked `DESIGN.md`, `.dniwebcraft/stage2_output.md`, and `.dniwebcraft/stage1b_copywriting.md`.
**Obey `GEMINI.md` first.**

---

## 01 — Sequential Page-by-Page Assembly & Diversity Lock

Build MPA pages **ONE BY ONE** (`index.astro` → next route → next route). NEVER draft all pages blindly in a single pass without checking sibling silhouettes.

1. **Read Previous Pages First:** Before building route N, read the `.astro` files of already built routes and `.dniwebcraft/page_signature_manifest.md`.
2. **Enforce 8-Axis Uniqueness:** Every sibling page MUST differ from all prior pages in `HERO_TOPOLOGY`, `SECTION_ORDER`, and at least **3 additional axes** (minimum 4 differing axes total). Palette-swaps with identical layout geometry are rejected.
3. **Strict DOM Skeleton Fidelity:** Compile the exact `MANDATORY_DYNAMIC_DOM_SKELETONS` locked in `.dniwebcraft/stage2_output.md`. Do NOT fall back to generic 3-column card grids or symmetrical 50/50 splits.
4. **Component Ceilings:** Keep each `.astro` section <= 400 lines, each `src/pages/*.astro` orchestrator <= 100 lines, each helper <= 50 lines, max 4 nesting levels.

---

## 02 — Motion, Media, Typography & Craft Rules

### Rule 14 — Tier-Split Motion Physics Gate
- **Tier 1/2 & Katalog UMKM:** CSS-only animations + Desktop Lenis (**Zero GSAP**). Animate strictly `transform`, `opacity` (below-the-fold only), and `clip-path`. NEVER animate `width`, `height`, `top`, `left`, or `margin`.
- **Tier 3 Interactive:** Preserve and wire **Protected GSAP** (`ScrollTrigger` / `SplitText`) strictly per `gsap-cwv-optimizer` (Zero-TBT deferred loader, zero `opacity: 0` animation on Hero LCP).
- **Universal Motion Laws:**
  - Guard all animations with `@media (prefers-reduced-motion: reduce)`.
  - NEVER use `transition-all`; specify exact properties.
  - Avoid repeating the exact same entrance signature across two consecutive sections.
  - Zero decorative motion slop (`animate-pulse`, pinging dots, infinite floating badges).

### Optional JIT UI Patterns (`.prompts/06-ui-patterns/`)
Do NOT read all pattern files upfront. Load a pattern file ONLY when its Tier matches and it serves the page's conversion or Signature Moment goal:
- **Tier 1 (UMKM):**
  - `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` — Store Notice carrier with synced `FAQPage` JSON-LD (recommended default for UMKM catalogs).
- **Tier 2 (Bisnis) & Tier 3 (Bisnis + Storytelling):**
  - `.prompts/06-ui-patterns/02_STICKY_STACKING_CARDS.md` — Pure CSS sticky stacking cards.
  - `.prompts/06-ui-patterns/03_STICKY_ROTATING_BADGE.md` — Desktop-only (`hidden md:block`) floating stamp.
  - `.prompts/06-ui-patterns/04_PURE_CSS_CASE_STUDY_SPLIT.md` — Pure CSS sticky split case study showcase.
  - `.prompts/06-ui-patterns/05_STORE_NOTICE_SCHEMA_PATTERN.md` — Optional for Tier 2 local service businesses.

### Rule 15 — Image Art-Direction & Astro `<Image />` Gate
- **Static Imports & `<Image />` Only:** Always use `import { Image } from 'astro:assets';` and statically import images from `src/assets/images/` with explicit `sizes` and native aspect classes (`aspect-video`, `aspect-square`, `aspect-4/3`, `aspect-16/10`). NEVER use `<img>` or put image paths inside `.data.js`.
- **Safe Asset Fallback:** If a slot's local photo asset has not been supplied yet, either import a verified local placeholder asset in `src/assets/images/` OR render the preset's structured visual container (dark atmospheric visual surface, metric rail, or interactive mockup per `DESIGN.md`) rather than hallucinating external URLs or crashing the build.
- **Optical Polish:** Apply subtle transparent outlines (`ring-1 ring-black/10` light / `ring-1 ring-white/10` dark) where media touches matching canvas tone. Maintain AA contrast (`>= 4.5:1`) for any text over imagery against the **lightest** region. Never repeat the exact same crop twice on one site.

### Rule 16 — Conditional Svelte 5 Island UX Contract
*(Applies ONLY to components explicitly mapped as `.svelte` in `DESIGN.md`'s Island Hydration Contract; omit completely on 100% static Tier 1/2 builds.)*
- Use **Svelte 5 Runes strictly** (`$props`, `$state`, `$derived`) with clean event listener teardown on unmount.
- Hydrate with `client:visible` or `client:idle` (never blanket `client:load`).
- Define complete UX states in the **project's active language (ID or EN)**: empty/initial state, interactive/valid state, clear inline validation error state, and tactile feedback (`150–200ms`, `min-h-12` / 48px touch targets).
- Any calculator, estimator, or filter MUST run real deterministic math/filtering and display assumptions transparently (no fake dashboards). Enforce `.trim()` and sanitization on all user inputs.

### Rule 17 — Engineered Peak, Attention Choreography & Scroll Ratio
Follow the **Scroll-Based Ratio** and **Engineered Peak Rule** from `GEMINI.md`:
- **Hero (Above Fold):** ~90% visual/whitespace, 10% text. Clear 3-second clarity + dominant visual anchor + single primary CTA style.
- **Mid-Scroll (Education/Proof):** ~60% visual, 40% text (*Show, don't tell*).
- **Conversion/Pricing (Bottom):** ~90% crisp text/UI, 10% visual. Pure decision clarity.
- **Pacing (`Calm → Engineered Peak → Calm`):** Every page has ONE dominant visual/emotional Peak and 1–3 memorable anchors. Sections adjacent to the Peak are **intentionally permitted to stay quiet and breathable** so the Peak stands out.
- **Targeted Anti-Plain Patch:** Upgrade a section ONLY if an intended focal/mid-scroll section looks unintentionally flat or like a generic text desert—using preset-appropriate activators (oversized display type, full-bleed media, 1px hairline frames, subtle grain/material texture, or asymmetric grid breaks). Never break the Engineered Peak by making every section loud.

### Rule 18 — Typography, Optical Polish & Semantic HTML
- **Fluid Typography & Measure:** Consume `clamp()` tokens from `global.css` (`DESIGN.md`). Constrain body paragraphs with native **`max-w-prose`** (or `max-w-2xl`) and ensure headings scale safely at `375px` mobile (`text-balance`, zero horizontal overflow).
- **Dark Mode Compensation:** When rendering light text on dark surfaces, apply slightly looser leading and clean tracking so glyphs stay crisp.
- **Proximity Over Containers:** Group related items with spatial `gap` rhythm and 1px hairlines before reaching for boxes. Zero nested cards.
- **Semantic HTML5 (Zero Div Soup):** Use `<main>`, `<header>`, `<nav>`, `<section>` (with heading), `<article>`, `<aside>`, `<figure>`/`<figcaption>`, `<ul>`/`<li>`, `<time>`, `<footer>`. Single `<h1>` per page, no skipped heading levels.
- **Basic On-Page SEO Only:** Pass optimized `title` and `description` props from every `src/pages/*.astro` to `<Layout>`. Do NOT inject complex JSON-LD/OpenGraph unless the Full SEO Add-on is commissioned.
- **Anti-Blink & Mobile Dock Clarity:** Never write duplicate `class` attributes on one element. Keep desktop navbar transparency isolated to `md:bg-transparent` so the Mobile Bottom Dynamic Capsule always stays opaque/legible.

---

## 03 — Hard Compliance Gate (Mechanical Per-Page Check)

Before declaring a page complete and moving to the next route, execute these exact `rg` commands in `gemini-cli` (DO NOT guess) and record `COMPLIANCE_PASS` / `COMPLIANCE_FAIL` in `.dniwebcraft/page_signature_manifest.md`:

```bash
# A. Zero banned symbols & dashes in rendered files
rg -nP '[\x{2014}\x{2013}]' src/components/<pageDir> src/pages/
rg -nP '\x{002F}\x{002F}' src/components/<pageDir>/*.data.js

# B. Zero eyebrows above headings
rg -n "sectionLabel|tagline|telemetryTag|eyebrow" src/components/<pageDir>

# C. Pure Tailwind v4 syntax check (MUST return 0)
rg -nP '/\[0\.\d+\]|bg-\[var\(|text-\[var\(|border-\[var\(' src/components/<pageDir>
rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\]|space-y-|space-x-|flex-shrink-0|flex-grow|transition-all)\b' src/components/<pageDir>

# D. Zero raw <img> tags & zero unsafe HTML injection (MUST return 0)
rg -n "<img\b|set:html|\{@html|innerHTML" src/components/<pageDir>

# E. Mobile Nav Compliance (run once after shell + index assembly)
rg -i '\b(hamburger|ham-icon|css-nav-toggle|nav-toggle)\b' src/
rg 'id="mobile-nav-container"' src/components/common/Navbar.astro
```

Also verify:
- **Single `<h1>`** per page & Heading-First confirmed.
- **Visual/Browser Check (when local server is active):** Run `pnpm run dev --background`, inspect desktop + 375px mobile renders (or screenshots against `.dniwebcraft/references/`), verify grayscale silhouette difference, zero horizontal overflow, and readable contrast.
- **Update Manifest:** Append the completed page's 8 Structural Axes and `COMPLIANCE_PASS` block to `.dniwebcraft/page_signature_manifest.md`.
- **Line 1 DNA Stamp:** Include `<!-- byDDLK V4 DNA | Preset: [XX] | Tier: [1/2/3] | Motion: [PureCSS/GSAP] -->` on every assembled component file.
