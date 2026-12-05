# 🏢 STAGE 3C: TIER 2 WEBSITE BISNIS & BRANDING

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/03A_INTAKE_BISNIS_ID.md` atau `03B_INTAKE_BISNIS_EN.md`)*.
> 2. **Stage 3 (Build, Fresh Session `Gemini 4 Neon high` untuk UI/layout · `Codex / GPT-6` jika ada Svelte 5 Runes logic berat):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** Full website bisnis hingga 4 halaman (Beranda, Tentang, Layanan, Kontak / Portofolio), + **0 hingga 2 fitur interaktif kustom bawaan** bila relevan (filter layanan, kalkulator estimasi, atau perbandingan sebelum/sesudah; bisa ditambah hingga maks 4 via Add-on `+2`), + SEO teknis & 1 core entity JSON-LD bawaan.
- **Stack & Motion:** Astro 5 Static-First + **0 hingga 2 Svelte 5 Runes Islands (`client:visible`/`client:idle`, hanya jika dipetakan di `DESIGN.md`)** · Pure Tailwind v4 · Desktop Lenis + Pure CSS Ringan + Svelte `tweened` (**ZERO GSAP**) · Mobile Native Scroll.

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA | 14_INTERACTIVE]
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, and `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md` (+ ONLY the `.prompts/06-ui-patterns/` file explicitly named in `DESIGN.md` and `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STAGE 3C (TIER 2 WEBSITE BISNIS & BRANDING | FULL BUSINESS MPA · 0 TO 2 OPTIONAL SVELTE ISLANDS · ZERO GSAP):
1. MULTI-PAGE BUSINESS ARCHITECTURE & INTERACTIVE ISLAND LOCK:
   - Adapt the existing starter shell (`ACTIVE_PROJECTS/_TEMPLATE_PROJECT/` if initialized), assemble all mapped MPA routes (up to 4 custom pages) sequentially with strict 1:1 sibling `*.data.js` files and 8-axis silhouette uniqueness across sibling pages, keeping static/editorial sections 100% 0-JS `.astro`.
   - Build ONLY the **0 to 2 custom Svelte 5 Runes (`$props`, `$state`, `$derived` over `$effect`, keyed `{#each}`) interactive components** explicitly mapped in `DESIGN.md` (or up to 4 total if `14_INTERACTIVE` is active), hydrated strictly via `client:visible`, `client:idle`, or `client:media` for desktop-only islands (NEVER blanket `client:load`; serialize ONLY minimal projected props). Implement deterministic logic, `tabular-nums`, `min-h-12` tap targets, `data-lenis-prevent overscroll-contain` on any scrollable drawer/summary, and clean WhatsApp/Email routing attaching visitor selections.
   - Obey Customer-is-Hero & Conversion Path Gate across every page (especially About Us framing business standards around customer benefit, clear Operational Proof near hesitation points, and contextual lead routing via WhatsApp/Email).
2. INHERITED V4.0 BASELINE, TIER 2 SEO & VERIFICATION (`GEMINI.md` & `03_STAGE_BUILD.md`):
   - Strictly obey Tailwind v4 (`@theme`, zero v3 syntax/`transition-all`), Growth Partner free SEO hygiene + **1 verified core entity JSON-LD (`Organization` or `LocalBusiness` on homepage, serialized via `safeJsonLd` escaping `<` -> `\u003c`)**, Desktop-only Lenis + Pure CSS + lightweight Svelte `tweened` + optional desktop-only Contextual Cursor (`client:media="(hover: hover) and (pointer: fine)"` or `client:idle` + runtime `matchMedia`, `ZERO GSAP`, `html.reveal-ready`, `overflow-x-clip`, `scroll-mt-24`, Bottom Dynamic Capsule + `pb-24 md:pb-0`), and Clean Security.
   - Scope Lock: Implement paid add-ons ONLY if listed in `ACTIVE_ADDONS` (merge schemas cleanly without duplicating scripts; keep ZERO GSAP and `<= 4` Svelte islands total).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=2` (0 errors) with an Execution Evidence Summary.
```
