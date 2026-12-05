# 🧮 STAGE 3D: TIER 3 WEBSITE BISNIS INTERAKTIF (`$899` / `Rp3,9jt`)

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/04A_INTAKE_INTERAKTIF_ID.md` atau `04B_INTAKE_INTERAKTIF_EN.md`)*.
> 2. **Stage 3 (Build — Fresh Session `Neon high`):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** **Seluruh isi Tier 2 Website Bisnis** (hingga 4 halaman + SEO/JSON-LD bawaan) **+ 1 Modul Interaktif Kustom Svelte 5** (kalkulator estimasi biaya, filter visual, atau slider perbandingan sebelum/sesudah) yang hasil pilihannya langsung terkirim ke WhatsApp / Email.
- **Stack & Motion:** Astro 5 Static-First + **1 Svelte 5 Runes Island (`client:visible` / `client:idle`)** · Pure Tailwind v4 · Desktop Lenis + Pure CSS Ringan + Svelte `tweened` (**ZERO GSAP**) · Mobile Native Scroll.

```text
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, and `.prompts/03-expansion-modules/01_ADDON_SEO_BASIC.md` (+ ONLY the `.prompts/06-ui-patterns/` file explicitly named in `DESIGN.md`).

EXECUTE STAGE 3D (TIER 3 WEBSITE BISNIS INTERAKTIF — TIER 2 + 1 SVELTE 5 MODULE · ZERO GSAP):
1. TIER 2 FOUNDATION + 1 CUSTOM SVELTE 5 INTERACTIVE MODULE:
   - Assemble all 4 MPA pages sequentially with 1:1 sibling `*.data.js` files and 8-axis silhouette uniqueness (keep all non-interactive sections 0-JS `.astro`).
   - Build the **1 custom Svelte 5 Runes (`$props`, `$state`, `$derived`) interactive module** mapped in `DESIGN.md` (cost estimator, visual filter, or before/after comparison slider), hydrated strictly via `client:visible` or `client:idle` (NEVER blanket `client:load`).
   - Implement real deterministic calculation/filtering logic from the client intake (no fake dummy numbers), complete UI states (empty, valid, inline error, `tabular-nums`, `min-h-12` tap targets), `data-lenis-prevent overscroll-contain` on any sticky/scrollable summary sidebar or mobile drawer, and clean lead routing attaching the visitor's exact selections to WhatsApp or Email (`.trim()`, digits-only phone sanitization, `rel="noopener noreferrer"`).
2. PURE TAILWIND V4 & GROWTH PARTNER SEO HYGIENE:
   - Pure Tailwind v4 (`@import "tailwindcss";` + `@theme`; zero v3 syntax, zero `transition-all`).
   - Include standard free web hygiene + semantic JSON-LD: `<link rel="canonical">`, `@astrojs/sitemap`, OpenGraph/Twitter Card, branded `404.astro`, verified homepage core entity JSON-LD (XSS-safe serialized), `public/_headers` (4 modern headers), clean `public/robots.txt`, and stripped `<meta name="generator">`.
3. MOTION & DOM HARMONY (ZERO GSAP):
   - Desktop Lenis (`window.innerWidth >= 768 && !isTouchDevice`, with `#hash` anchor scroll) + 100% Pure CSS animations (`clip-path` with 2-layer `<figure>` overscan wrapper, `position: sticky`, safe below-the-fold `[data-reveal]` with `html.reveal-ready`, zero Hero LCP `opacity: 0`) + lightweight CSS/Svelte `tweened` transitions inside the interactive module. *(For custom High-Rate GSAP Storytelling clients, use `prompt/STORYTELLING_GSAP_v4.md` instead.)*
   - Enforce `overflow-x-clip` on sections, `scroll-mt-24`, Mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`, `pb-24 md:pb-0`, zero hamburger; hide cleanly while mobile drawer is open), Adaptive Footer per `DESIGN.md`, and Mobile Native Scroll.
4. VERIFICATION GATE:
   - Enforce Clean Security (zero raw `innerHTML`/`set:html`/`{@html}`, zero `PUBLIC_*` leaks, listener cleanup on unmount, zero DOM/selection locks).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate and verify `pnpm run build` exits with 0 errors and 0 warnings.
```
