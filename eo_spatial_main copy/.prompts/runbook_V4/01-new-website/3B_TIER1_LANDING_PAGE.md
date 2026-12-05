# ⚡ STAGE 3B: TIER 1 LANDING PAGE

> **Alur Eksekusi Lengkap Paket Ini:**
> 1. **Stage 0 -> Stage 2:** Copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md) *(Intake: `.prompts/01-intake/02A_INTAKE_LP_ID.md` atau `02B_INTAKE_LP_EN.md`)*.
> 2. **Stage 3 (Build, Fresh Session `Gemini 4 Neon medium`):** Copy-paste blok prompt di bawah ini.
> 3. **Stage 3.5A -> Stage 3.5B -> Handoff:** Kembali copy-paste dari [`00_CORE_PIPELINE.md`](./00_CORE_PIPELINE.md).

- **Cakupan:** 1 halaman fokus konversi (`/`), 5 hingga 7 seksi terarah (Hero + Operational Proof + alur kerja + jawaban keraguan + CTA langsung ke WhatsApp / Email / Booking).
- **Stack & Motion:** **100% Static `.astro` (0 Svelte)** · Pure Tailwind v4 · Desktop Lenis + CSS Ringan (**ZERO GSAP**) · Mobile Native Scroll.

```text
ACTIVE_ADDONS: [NONE | 02_SEO_FULL | 06_LOCAL_MAPS | 04_ANALYTICS | 10_PWA | 14_INTERACTIVE]
Read ONLY: `GEMINI.md`, `DESIGN.md`, `.byddlk/stage2_output.md`, `.byddlk/stage1b_copywriting.md`, `.prompts/02-core-stages/03_STAGE_BUILD.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/04_STACK_AND_ARCHITECTURE_DIRECTIVE.md`, `.prompts/04-directives/06_APP_LIKE_DNA_DIRECTIVE.md`, `.prompts/04-directives/07_PREMIUM_KINETIC_DIRECTIVE.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, and `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md` (plus ONLY the `.prompts/03-expansion-modules/` files matching `ACTIVE_ADDONS`).

EXECUTE STAGE 3B (TIER 1 LANDING PAGE | 1 FOCUSED PAGE · ZERO GSAP):
1. SINGLE-PAGE CONVERSION LOCK:
   - Adapt the existing starter shell (`ACTIVE_PROJECTS/_TEMPLATE_PROJECT/` if initialized) and build 1 focused high-conversion route (`src/pages/index.astro`, < 100 lines) composed of 1:1 section components + sibling `*.data.js` inside `src/components/homePage/`. Use **0 `.svelte` islands by default** (1 to 2 `client:visible`/`client:idle` ONLY if `14_INTERACTIVE` is active in `ACTIVE_ADDONS`).
   - Obey the Conversion Path Gate: 1 primary CTA clearly visible above the fold on desktop & `375px` mobile, Operational Proof placed directly before commitment, and contextual low-friction lead routing (pre-filled WhatsApp for ID or clear Email/Booking for EN with `rel="noopener noreferrer"`).
   - Do NOT inject UMKM catalog cart/Store Notice patterns unless explicitly requested.
2. INHERITED V4.0 BASELINE & VERIFICATION (`GEMINI.md` & `03_STAGE_BUILD.md`):
   - Strictly obey Tailwind v4 (`@theme`, zero v3 syntax/`transition-all`), Growth Partner free SEO hygiene (`canonical`, `@astrojs/sitemap`, OG/Twitter, branded `404`, `public/_headers`, `robots.txt`, stripped `<meta name="generator">`), Desktop-only Lenis + Pure CSS (`ZERO GSAP`, `html.reveal-ready`, `overflow-x-clip`, `scroll-mt-24`, Bottom Dynamic Capsule + `pb-24 md:pb-0`, `ARCHITECTURAL_MINIMAL_FOOTER` or per `DESIGN.md`), and Clean Security.
   - Scope Lock: Implement paid add-ons ONLY if listed in `ACTIVE_ADDONS` (keep ZERO GSAP and `<= 2` Svelte islands max via `14_INTERACTIVE`).
   - Run every `rg` check in `03_STAGE_BUILD.md` Hard Compliance Gate, verify `pnpm run build` exits with 0 errors and 0 warnings, and run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs . --tier=1` (0 errors) with an Execution Evidence Summary.
```
