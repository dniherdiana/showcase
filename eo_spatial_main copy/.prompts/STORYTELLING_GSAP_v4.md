# TIER 3 & CUSTOM ENGINE: BRAND STORYTELLING (GSAP-FIRST + LENIS · V4.0)

- **Target Scope:** Official execution engine for **Tier 3 Brand Storytelling Website (up to 4 pages · 1 to 3 signature desktop scroll moments · 0 to 4 optional Svelte 5 interactive components)** and **Custom Scope** projects beyond 4 pages.
- **Strict Isolation Rule:** Protected GSAP is **strictly limited** to Tier 3 Brand Storytelling and Custom Scope. **Tier 1 Landing Page, Katalog UMKM (T1 to T3), and Tier 2 Website Bisnis** strictly run **Desktop Lenis + Pure CSS only (ZERO GSAP)**.
- **Client Communication Rule:** Never mention `GSAP`, `Lenis`, `ScrollTrigger`, `SplitText`, or `Svelte` in client-facing UI copy; describe only the visual pacing and fast mobile scrolling.
- **Core Philosophy (Choreography-First):** Feed the selected GSAP choreography menu and its physical DOM requirements **BEFORE** Stage 2 designs the layout, so `DESIGN.md` and DOM skeletons are born pin-ready, track-ready, and CWV-safe from line one.

| Step | Model (`gemini-cli` / External) | Thinking | Required Skill | Output Artifact |
| :--- | :--- | :---: | :--- | :--- |
| **Step A: GSAP-First Design DNA & DOM Blueprint** | `Gemini 4 Neon` *(LOCKED, NO `src/` code)* | `xhigh` | `gsap-cwv-optimizer` | `DESIGN.md` + `.byddlk/stage2_output.md` + `page_signature_manifest.md` |
| **Step B: Pass 3A Static/CSS Foundation** *(Fresh Session)* | `Gemini 4 Neon` *(ZERO GSAP code yet; route heavy Svelte 5 logic to `Codex / GPT-6`)* | `high` | - | GSAP-ready `src/` DOM with `data-motion="..."` hooks (ready for `375px` review) |
| **Step C: Pass 3B Protected GSAP Injection** | `Gemini 4 Neon` | `xhigh` | `gsap-cwv-optimizer` | `src/scripts/GsapMotion.ts` + Interaction-Deferred Loader |
| **Step D: Flagship Audit & Security Hardening** | `Hydrogen` (`3.5A` read-only audit) -> `Neon` (`medium` cleanup) -> `Codex / GPT-6` *(optional audit)* -> `Neon` (`3.5B` `high` fix) | `high` / `medium` | `hydrogen-auditor` + `google-seo-shield` + `gsap-cwv-optimizer` | `.byddlk/refactor_audit.md` + `public/_headers` + `audit-dist.mjs` + 0-error `pnpm run build` |

---

## 00. MINI STORYTELLING DISCOVERY (5 Extra Questions On Top of `03A`/`03B` Business Intake)

Before running Stage 0B / Step A for a custom high-rate storytelling client, capture these 5 points:
1. **Narrative Arc:** What 3 to 4 chapters should the visitor experience from top to bottom so they understand both the brand's standards and how it solves their need?
2. **Spatial / Editorial Atmosphere:** If this website felt like a physical space or magazine, what lighting, pacing, and tactile quality should it evoke?
3. **1 to 3 Signature Motion Moments:** Which exact section(s) deserve choreographed scroll motion (and why does motion clarify that chapter rather than decorate it)?
4. **High-Resolution Media Readiness:** Are high-res editorial photos, project imagery, or crisp visuals ready for full-bleed / scrubbed stages?
5. **Commercial Conversion Anchor:** Amid the storytelling, where and how should an interested buyer reach out without friction?

---

## 01. CWV-SAFE GSAP CHOREOGRAPHY MENU (Pick 1 to 3 Moments Before Step A)

Select ONLY **1 to 3 deliberate signature moments** per page (obey `Calm -> Engineered Peak -> Calm`). Every pattern below locks its exact DOM contract so Step B and Step C never clash:

1. **`pinned-narrative-split` (Pinned Storytelling Split | Desktop Only)**
   - **DOM Contract:** Outer `<section data-motion="pinned-split" class="relative overflow-x-clip scroll-mt-24">` -> `grid grid-cols-1 lg:grid-cols-12 items-start` -> sticky/pinned left thesis column (`data-motion-pin`) + right multi-chapter narrative/media column.
   - **Mobile `375px` Fallback:** Stacks vertically with native scroll (zero pinning on mobile/touch).
2. **`horizontal-showcase-track` (Pinned Horizontal Gallery | Desktop Only)**
   - **DOM Contract:** 3-layer wrapper: `<section data-motion="h-scroll-pin" class="relative overflow-x-clip">` -> `<div class="lg:h-dvh lg:flex lg:items-center">` -> `<div data-motion-track class="flex flex-col gap-6 lg:flex-row lg:w-max lg:gap-8">`.
   - **Mobile `375px` Fallback:** Standard vertical stack or native CSS horizontal snap rail (`overflow-x-auto snap-x`), zero JS pin.
3. **`scrubbed-curtain-stage` (Scrubbed Media Scale & Clip Curtain | Below-the-Fold)**
   - **DOM Contract:** `<figure data-motion="curtain-stage" class="overflow-hidden aspect-16/10">` -> `<div data-motion-media class="h-full w-full will-change-transform">` -> Astro `<Image />`. Animates strictly GPU `clip-path` + `scale`/`yPercent` (`force3D: true`).
4. **`viewport-splittext` (On-Demand Below-the-Fold Editorial Headline Reveal)**
   - **DOM Contract:** Clean `<h2 data-motion="split-headline">` with plain text (no nested inline pills/spans). Initialized strictly inside `ScrollTrigger.create({ once: true, onEnter })` with `{ type: "lines,words", aria: "none" }`. **NEVER on above-the-fold Hero `<h1>`.**
5. **`staggered-chapter-reveal` (Below-the-Fold Architectural Row/Card Entry)**
   - **DOM Contract:** `<div data-motion="chapter-group">` containing `[data-motion-item]` children. Animates strictly `y` + `opacity` via `ScrollTrigger` once (`fastScrollEnd: true`), never attached to Hero LCP.

**Universal Non-Negotiable Laws (All 5 Patterns):**
- **Hero LCP & Conversion Path Immunity (Universal Safeguard 1):** Above-the-fold Hero `<h1>`, Hero `<Image />`, and primary CTA MUST render immediately at `opacity: 1` via pure CSS/SSR (ZERO GSAP, ZERO `opacity: 0` initial lock, zero delayed/hidden primary navigation or CTA behind preloader gates).
- **Local Physical Proof Color Integrity (Universal Safeguard 2):** When a Tier 3 client operates a physical local business (`VISUAL_PROOF_MODE == LOCAL_PHYSICAL_PROOF`, e.g., flagship architect, builder, aesthetic clinic, bespoke workshop), keep portfolio/case/facility `<Image />` proof bright, accurate in natural color, and un-obscured (zero dark scrims hiding project quality and zero AI-fabricated substitutes) while keeping full Tier 3 pacing across narrative bands.
- **Mobile Native Scroll:** Wrap all Lenis + desktop pin/scrub choreography inside `gsap.matchMedia()` for `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` plus non-touch guard, dropping cleanly to fast native scroll at `375px`.
- **Zero `overflow-hidden` on Ancestors:** Root wrappers and sections MUST use `overflow-x-clip`; reserve `overflow-hidden` strictly for `<figure>` media frames or text mask spans.
- **Scrollable Inner Containers:** Any `<dialog>`, drawer, or scrollable panel MUST carry `data-lenis-prevent overscroll-contain`.

---

## 🔵 STEP A: GSAP-FIRST DESIGN DNA & DOM BLUEPRINT (`Gemini 4 Neon xhigh` | NO `src/` CODE)

```text
Load global skill: `gsap-cwv-optimizer`.
Read ONLY:
1. `GEMINI.md`, `.byddlk/stage0_intelligence.md`, `.byddlk/stage1a_architecture.md`, `.byddlk/stage1b_copywriting.md`
2. `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`
3. `.prompts/STORYTELLING_GSAP_v4.md` (Section 01 Choreography Menu)
4. ONLY Preset [XX]'s row in `.prompts/04-directives/02_TASTE_PRESETS.md` (§02.1) + `.prompts/04-directives/taste-presets/preset_[XX].md`

HIGH-RATE STORYTELLING CONFIGURATION:
- TARGET PRESET: Preset [XX]
- SELECTED GSAP CHOREOGRAPHY (1 to 3 max): [e.g., pinned-narrative-split, scrubbed-curtain-stage, viewport-splittext]
- CUSTOM_GSAP_REFERENCE *(Optional, leave "NONE" for standard menu)*: [NONE | Paste 20 to 50 line GSAP snippet / local recipe path `.prompts/06-ui-patterns/gsap/...` / name a bundled official GreenSock reference inside `gsap-cwv-optimizer/references/` (`gsap-scrolltrigger.md`, `gsap-plugins.md`, `gsap-timeline.md`, `gsap-utils.md`) for plugins like `Flip`, `Observer`, `DrawSVG`, or `SplitText`]
- ANTI-CLONE VARIATION LOCK:
  - HERO_VARIANT: [#1 | #2 | #3] (from `hero_topology_pool`)
  - FONT_SET: [primary (`typography`) | alt (`typography_alt`)]
  - MID_SCROLL_RHYTHM: [ledger-rows | sticky-split | asymmetric-bento | editorial-rail]
- INTERACTIVE SVELTE ISLAND (if scoped): [NONE | Specific Svelte 5 module]

EXECUTE STEP A (GSAP-FIRST DESIGN DNA & DOM BLUEPRINT | NO `src/` CODE):
1. CHOREOGRAPHY-FIRST ARCHITECTURE: Design every page's visual pacing (`Calm -> Engineered Peak -> Calm`) AROUND the selected GSAP moments above (and `CUSTOM_GSAP_REFERENCE` if provided; if a specific GSAP plugin API needs verification, query `context7` or that single plugin doc URL, never crawl the entire GSAP docs) so each animated section has the exact required DOM wrapper (`overflow-x-clip`, pin containers, 3-layer horizontal track if selected, `data-motion="..."` hooks, and clean `375px` mobile native-scroll fallback).
2. HERO LCP IMMUNITY: Lock Hero above-the-fold to 100% pure CSS/SSR (`opacity: 1` immediately, zero GSAP on Hero LCP).
3. TOKENS & CONTRAST: Lock Tailwind v4 `@theme` tokens (`DESIGN_SYSTEM_CONTRACT.md`), Brand Color Sovereignty, fluid `clamp()` typography, WCAG AA Contrast Table (`>= 4.5:1` body, `>= 3:1` UI), Bottom Dynamic Capsule, Adaptive Footer, and Astro 5 / Svelte 5 Island Hydration Contract.
4. MOTION SPEC TABLE: In `DESIGN.md`, publish the `TIER_3_MOTION_CONTRACT` / `GSAP_CHOREOGRAPHY_CONTRACT` table mapping each `data-motion="..."` hook -> Route -> Trigger/Start -> Desktop Behavior (`gsap.matchMedia("(min-width: 1024px)")`) -> Mobile `375px` Native Fallback -> Cleanup rule.
5. OUTPUT: Publish `DESIGN.md`, `.byddlk/stage2_output.md` (with exact GSAP-ready `MANDATORY_DYNAMIC_DOM_SKELETONS` + `IMAGE_BRIEFS`), `.byddlk/page_signature_manifest.md`, and `.byddlk/memory/context.md` (`MODE: HIGH_RATE_STORYTELLING_GSAP`).

🛑 STOP AFTER SAVING THESE FILES. Open a fresh `Gemini 4 Neon (high)` session for Step B (Pass 3A).
```

---

## 🟢 STEP B: PASS 3A | GSAP-READY STATIC/CSS FOUNDATION (`Gemini 4 Neon high` | FRESH SESSION)

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA]
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, and `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md` (plus ONLY the `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STEP B (PASS 3A: STATIC/CSS FOUNDATION | ZERO GSAP CODE YET):
1. Build the complete Pure Tailwind v4 + Astro 5 + 1:1 sibling `*.data.js` codebase (+ any mapped Svelte 5 Runes island with `client:visible`/`client:idle`/`client:media`, minimal serialized props, `$derived` over `$effect`, keyed `{#each}`), Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`), Adaptive Footer, Standard Tier 3 SEO Hygiene (`SEOHead.astro`, canonical lock, `@astrojs/sitemap`, OpenGraph/Twitter preview, branded `404.astro` with `noindex, follow`, 1 verified core entity JSON-LD on homepage + `BreadcrumbList` across subpages via `safeJsonLd` escaping `<` -> `\u003c`, stripped `<meta name="generator">`), `public/_headers` (4 modern headers + strict CSP keeping `style-src 'self' 'unsafe-inline'` for GSAP/Astro), clean `robots.txt`, and Clean Security baseline. If `ACTIVE_ADDONS` is `NONE`, do NOT implement paid add-ons; if specific IDs are listed, execute the matching `.prompts/03-expansion-modules/` specs cleanly without duplicating JSON-LD scripts.
2. GSAP-READY DOM LOCK (PROGRESSIVE ENHANCEMENT | ZERO GSAP IMPORTS YET):
   - Implement every `MANDATORY_DYNAMIC_DOM_SKELETON` and `TIER_3_MOTION_CONTRACT` wrapper from `DESIGN.md` / `stage2_output.md` verbatim, placing exact `data-motion="..."` and `data-cursor="..."` hooks, clean CSS tactile baseline, `overflow-x-clip` section wrappers, `scroll-mt-24`, and `data-lenis-prevent overscroll-contain` on any `<dialog>` or scrollable inner panel.
   - Render 100% of Pass 3A HTML fully visible (`opacity-100`) without JS; ZERO `opacity-0` initial traps and ZERO fallback CSS `IntersectionObserver` on elements owned by `data-motion="..."` (to prevent animation conflicts in Pass 3B).
   - Keep Hero 100% pure CSS/SSR at `opacity: 1` (`loading="eager" fetchpriority="high" decoding="sync"` on Hero `<Image />`).
3. Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits 0, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=3` (0 errors).
4. 🛑 STOP for visual and `375px` mobile layout review BEFORE running Step C (Pass 3B).
```

---

## 🔥 STEP C: PASS 3B | PROTECTED GSAP & LENIS INJECTION (`Gemini 4 Neon xhigh`)

```text
Load global skill: `gsap-cwv-optimizer`.
Read ONLY: `DESIGN.md` (`TIER_3_MOTION_CONTRACT` / `GSAP_CHOREOGRAPHY_CONTRACT`), `src/layouts/Layout.astro`, `src/styles/animations.css`, and components containing `data-motion="..."`.
CUSTOM_GSAP_REFERENCE *(Optional, match Step A)*: [NONE | Paste snippet / local recipe path / bundled `gsap-cwv-optimizer/references/gsap-*.md`]

EXECUTE STEP C (PASS 3B: PROTECTED GSAP & CWV INJECTION):
1. DO NOT rewrite or restructure Pass 3A layout grids or markup unless fixing a missing `overflow-x-clip` or `data-motion` hook.
2. Create `src/scripts/GsapMotion.ts` synced with Desktop-only Lenis inside `gsap.matchMedia()` for `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` plus non-touch guard (`isTouchDevice` check). Mobile/touch (`375px`) MUST remain 100% native browser scroll.
3. Wire the Interaction-Deferred Dynamic Loader (`scroll`, `mousemove`, `touchstart`, `wheel`, `keydown` with `{ passive: true, once: true }` + `3500ms` fallback) in `src/layouts/Layout.astro`, NEVER synchronous at initial load or `requestIdleCallback`-only.
4. Bind GSAP animations strictly to the existing `data-motion="..."` hooks from Pass 3A (using `gsap.from()` only after load for below-the-fold reveals):
   - GPU-only transforms (`x`, `y`, `xPercent`, `yPercent`, `force3D: true`; never animate `top`/`left`/`width`/`height`/`margin`), `anticipatePin: 1` on every pinned section, at most one `ScrollTrigger.refresh()` after init.
   - Contextual Cursor & Magnetic Polish: inject `gsap.quickTo()` contextual cursor for `data-cursor="..."` targets (and subtle preset-matched magnetic CTA if mapped) through the same Interaction-Deferred Loader (`3500ms` fallback), locked to `(hover: hover) and (pointer: fine)` + `prefers-reduced-motion: reduce`, with zero DOM/listeners on touch and zero interference on `#mobile-nav-container`.
   - On-demand viewport `SplitText` strictly inside `ScrollTrigger.create({ once: true, onEnter })` with `{ aria: "none" }`.
   - Zero GSAP on above-the-fold Hero LCP (`opacity-100`); include `@media (prefers-reduced-motion: reduce)` CSS fallback.
5. Verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=3` (0 errors; confirm initial non-deferred JS stays within Tier 3 budget).
```

---

## 🛡️ STEP D: FLAGSHIP AUDIT & SECURITY HARDENING (Pass 3.5A -> Pass 3.5B)

### D1. Pass 3.5A | Read-Only Audit & Protected GSAP Check (`Hydrogen high` Audit -> `Neon medium` Mechanical Cleanup)
```text
Load global skills: `hydrogen-auditor`, `google-seo-shield`, and `gsap-cwv-optimizer` (+ `chrome-mcp-audit` when browser MCP is active).
Read `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, and `DESIGN.md`.

EXECUTE FLAGSHIP PASS 3.5A (HIGH-RATE STORYTELLING AUDIT):
1. STRICT VISUAL & MOTION PRESERVATION: FORBIDDEN to strip, simplify, or rewrite Protected GSAP in `src/scripts/GsapMotion.ts`, the Interaction-Deferred Loader, `{ aria: "none" }`, or Desktop Lenis sync. Verify Mobile `375px` stays strictly native scroll with zero horizontal overflow.
2. Purge dead code, unused imports, duplicate blocks (Rule of Three DRY), and redundant Tailwind utilities.
3. Run full 17-Point & Google SEO Shield Audit (Tailwind v4 purity, Astro `<Image/>`, Bottom Dynamic Capsule, Adaptive Footer, Heading-First, zero em/en-dashes/slop, WCAG AA >= 4.5:1, Hero LCP immediate paint, `html.reveal-ready` crawler reveal guard, canonical/hreflang/sitemap/OG-image parity, zero `example.com`/placeholder links, `public/_headers` hygiene, zero DOM/selection locks).
4. Score /100 (pass >= 95), log security/complex items under `HANDOFF_TO_PASS_3.5B`, and write `.byddlk/refactor_audit.md`.
```

### D2. Pass 3.5B | Security Hardening & Final Build (`Neon high`, Fresh Session · Optional `Codex / GPT-6` Audit)
Run standard **Stage 3.5B** from `.prompts/runbook_V4/01-new-website/00_CORE_PIPELINE.md` (including `audit-code-security.mjs . --tier=3` and `google-seo-shield` `audit-dist.mjs ./dist --strict-launch` after `pnpm run build`), preserving `src/scripts/GsapMotion.ts` and ensuring `public/_headers` CSP keeps `style-src 'self' 'unsafe-inline'` alongside `object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'` so active Lenis/GSAP + fonts + zero-cookie analytics run cleanly without `unsafe-eval` or inline `onclick=` handlers.
