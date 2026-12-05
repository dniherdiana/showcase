# 🧮 ADD-ON 14: ADDITIONAL INTERACTIVE FEATURES (+2 SVELTE 5 MODULES)

- **Harga & Acuan Komersial:** Mengacu pada `PRICING_INTERNAL.md` · **Estimasi:** `+4 hari kerja`
- **Berlaku Untuk:**
  - **Tier 1 Landing Page:** Menambah dari `0` menjadi **1 hingga 2 fitur interaktif**.
  - **Tier 2 Website Bisnis:** Menambah dari `2` fitur bawaan menjadi **batas maksimal 4 fitur interaktif** dalam 1 website.
  - *(Tier 3 Brand Storytelling sudah mencakup hingga 4 fitur interaktif secara gratis; tidak perlu add-on ini.)*
- **Stack & Motion:** Astro 5 Static-First + **Svelte 5 Runes (`$props`, `$state`, `$derived`)** hydrated via `client:visible` or `client:idle` (NEVER blanket `client:load`) · Pure CSS / Svelte `tweened` (**ZERO GSAP** pada T1 & T2).

```text
Load plugin skill: `logic-test` (extract pricing/filtering/sanitization math into pure `src/utils/*.ts` helpers and verify via zero-dep `node --test`).
Read ONLY: `GEMINI.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, `DESIGN.md`, `package.json`, `astro.config.mjs`, `src/styles/global.css`, the target page hosting the interactive feature(s), and the client's interactive spec.

EXECUTE ADD-ON 14 (ADDITIONAL INTERACTIVE FEATURES · UP TO +2 SVELTE 5 MODULES · MAX 4 TOTAL PER SITE):
1. HARD CEILING & STATIC-FIRST CHECK:
   - Verify total Svelte 5 interactive components across the entire website will NOT exceed 4.
   - Keep all surrounding editorial/static sections 100% 0-JS `.astro`. Pass ONLY minimal projected props to `<astro-island>` and pass static markup/icons via `<slot />` / `{@render children()}`.
   - Check `package.json` first; ask permission before installing `svelte @astrojs/svelte` if absent.
2. BUILD 1 TO 2 CUSTOM SVELTE 5 RUNES ISLANDS (`src/components/islands/[ModuleName].svelte`):
   - Strictly typed Svelte 5 Runes (`$props<Props>()`, `$state`, `$state.raw` for read-only lists, `$derived` over `$effect`, keyed `{#each}`, native `onclick={...}`), hydrated via `client:visible`, `client:idle`, or `client:media` for desktop-only features.
   - Implement real deterministic calculation, filtering, or before/after comparison logic matched to the client's actual business rules (zero dummy math).
   - Include complete UI states (empty, valid, inline validation error), `tabular-nums`, `min-h-12` tap targets, `data-lenis-prevent overscroll-contain` on any scrollable drawer/summary, and clean WhatsApp/Email routing attaching the visitor's selections (`.trim()`, digits-only phone sanitization, URL protocol allowlist, `rel="noopener noreferrer"`).
   - Motion strictly Pure CSS / Svelte `tweened` (ZERO GSAP on Tier 1 and Tier 2).
3. VERIFICATION GATE & ACCOUNTABLE REPORT:
   - Enforce Clean Security (zero `eval`/`javascript:`/raw `innerHTML`/`set:html`/`{@html}`, zero `PUBLIC_*` secret leaks, `AbortController` + teardown cleanup in `$effect`, SSR parity with zero top-level `window` access).
   - Run `.prompts/02-core-stages/03_STAGE_BUILD.md` `rg` checks, `pnpm exec astro check` (if configured), `pnpm run build` (0 errors, 0 warnings), and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors); report files changed and actual command outputs.
```
