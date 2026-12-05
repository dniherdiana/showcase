# Stage 3.5: Dual-Pass Audit, Mechanical Cleanup & Security Hardening (V4.0)

*Inherits root stack (Astro 5, Svelte 5 Runes, Tailwind v4 `@theme` without `tailwind.config.*`), desktop-only Lenis, `375px` native scroll, `pb-24 md:pb-0` Bottom Dynamic Capsule clearance, and Clean Security laws from `GEMINI.md` without repeating them here.*
- **PASS 3.5A (`Gemini 4 Hydrogen high` read-only audit via `hydrogen-auditor` + `google-seo-shield` -> `Gemini 4 Neon medium` mechanical code cleanup):** Audit 17-point compliance and clean verified dead code/duplication without changing visual design intent, `[HUMAN-LOCKED]` copy, or client operational details.
- **PASS 3.5B (`Gemini 4 Neon high`, Fresh Session):** Execute UI/visual refactors, security hardening (`public/_headers`, sanitization, `PUBLIC_*` audit), 3-Gate Proof patches, and verify `pnpm run build` (0 errors, 0 warnings) plus `google-seo-shield` `audit-dist.mjs` gate. Route any copywriting rewrites to **`Codex / GPT-6`** (2-pass separate ID and EN).

**Read First (Both Passes):** `DESIGN.md`, `.byddlk/stage1b_copywriting.md`, `stage2_output.md`, `page_signature_manifest.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, plus `src/`, `public/`, `astro.config.*`, and `package.json`.

---

## Code Quality & Refactoring Rules (Applies to Stage 3.5A, 3.5B & Care Plan Maintenance)

1. Preserve existing architecture unless a proven issue requires a change.
2. Prefer the smallest change that solves the actual problem.
3. Do not introduce unnecessary abstractions, wrappers, utilities, or components.
4. Do not duplicate existing logic or create parallel implementations.
5. Reuse existing components and utilities when appropriate.
6. Remove dead code only when its unused status is verified.
7. Do not invent dependencies, APIs, framework features, or requirements.
8. Verify framework syntax against the installed version and official documentation.
9. Never claim a build, test, or lint check passed without executing it.
10. Do not modify unrelated files.
11. Preserve existing functionality and visual behavior.
12. Every refactor must have a clear, measurable benefit. **If no meaningful improvement is justified, do not refactor.**

### Mandatory Reporting (Log Inside `.byddlk/refactor_audit.md`)
- **Before implementation:** Explain the actual problem, identify affected files, explain the proposed solution, and identify risks/alternatives.
- **After implementation:** Report changed files, explain why each change was necessary, report executed verification commands and actual results, and identify any unresolved issues.

---

# 🔵 PASS 3.5A: AUDIT & MECHANICAL CLEANUP (`Hydrogen high` Audit -> `Neon medium` Cleanup)

## A1. Visual, Copy, Tier & Craft Preservation Locks
- **Visual, Copy & Logo-Swap Lock:** NEVER alter layout geometry, grid ratios, typography scale, colors, spacing, or intentional craft (`data-cursor`, `data-motion`, `cubic-bezier`) during Pass 3.5A. Preserve `[HUMAN-LOCKED]` strings in `*.data.js` verbatim (zero paraphrasing; if copy must change, route to `Codex / GPT-6` with 2-pass separate ID/EN), and NEVER strip concrete client operational details (`FACT_ANCHORS`, specs, scope limits) just to make cards look symmetrical (Logo-Swap protection).
- **Tier-Aware Calibration & Motion Audit (`02_STAGE_DESIGN_DNA.md` §04 & `00_MASTER_DIRECTIVE.md` §IV):**
  - **Tier 1 (LP/UMKM):** Proportional H1 `38px to 52px`, Desktop Lenis + CSS conversion craft only (ZERO magnetic/kinetic cursor JS, ZERO GSAP).
  - **Tier 2 (Website Bisnis):** H1 `48px to 68px`, Desktop Lenis + Pure CSS + optional desktop-only Contextual Cursor `.svelte` (`client:idle`, `rAF` + `translate3d()`, ZERO GSAP).
  - **Tier 3 Brand Storytelling & Custom Scope (`.prompts/STORYTELLING_GSAP_v4.md`):** **FORBIDDEN** to strip or rewrite Protected GSAP (`src/scripts/GsapMotion.ts`), `TIER_3_MOTION_CONTRACT` `data-motion`/`data-cursor` hooks, deferred `gsap.quickTo()` contextual cursor (`pointer: fine`), or Desktop Lenis (`gsap-cwv-optimizer`).
  - **Mechanical Interaction Fixes (Mandatory):**
    - **Device Gate Check:** Contextual Cursor and heavy hover effects MUST have `@media (hover: hover) and (pointer: fine)` plus a runtime `window.matchMedia` check (0 execution/DOM/listeners on mobile/touch).
    - **GPU & CWV Check:** Refactor any `top`/`left`/`width`/`height`/`margin` animations or Hero LCP-blocking `opacity: 0` into `transform: translate3d()` and immediate initial paint WITHOUT deleting the interaction effect.
    - **Accessibility Check:** Verify `prefers-reduced-motion: reduce` fallback exists and `#mobile-nav-container` / Mobile Native Scroll is unobstructed.
  - **Islands & Data:** Remove unjustified `.svelte` wrappers around static content; preserve genuine mapped Svelte 5 Runes islands (`client:visible`/`client:idle`; Tier 2's desktop-only Contextual Cursor does not consume the 0 to 2 business-tool quota, but total site islands remain strictly `<= 4`) and clean 1:1 sibling `.data.js` pairing.

## A2. Audit Scope & Controlled Cleanup
1. **Integrity, Default E-E-A-T & Anti-Penalty SEO (`google-seo-shield` + `09_CORE_UPDATE_EEAT_DIRECTIVE.md`):** Broken local imports, dead/placeholder links (`example.com`, unreplaced root social URLs, external `images.unsplash.com`/`images.pexels.com` stock URLs), fabricated metrics/awards/testimonials/ratings or fake `Person` authors (`IDENTITY_MODE` & `YMYL_SENSITIVITY` compliance), thin SSR pages (`< 200` words on primary routes caused by modal-only Svelte content), `@type: "Product"` misused on intangible services or `Article` missing `datePublished`/`author`, HTML vs sitemap `hreflang` or trailing-slash drift, above-the-fold `<header data-reveal>` on any route (including legal pages), cookie-cutter location/blog pages lacking Information Gain, AI/dark-masked substitutes hiding real proof on `LOCAL_PHYSICAL_PROOF` local service sites, unguarded initial `opacity: 0` reveals (require `html.reveal-ready`), `375px` horizontal overflow, WCAG AA contrast fails.
2. **Code, Astro/Svelte & Dependency Bloat (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`):** Dead code, unused imports/components/listeners/packages, leftover `console.log`/swallowed `catch {}`, oversized serialized props passed into `<astro-island>` (`client:*`), desktop-only islands using `client:idle` instead of `client:media`, `$effect` used where `$derived` belongs, unkeyed `{#each}` blocks, missing `$effect` teardown/`AbortController`, redundant Tailwind utility chains, duplicate `class` attributes, mirror components (merge only at zero visual risk).
3. **17-Point Compliance Gate:** Pure Tailwind v4 syntax (`@theme`, zero `tailwind.config.*`), Astro `<Image />` only, Svelte 5 Runes only, desktop-only Lenis + `375px` native scroll, Bottom Dynamic Capsule + `pb-24 md:pb-0` (zero mobile hamburger menus), Adaptive Footer matching `DESIGN.md`, zero eyebrows/pill badges/ping dots/glow blobs/Hero LCP preloader delays while preserving Awwwards quiet craft, zero `01`/`02` boxes, zero em/en-dashes/`//`/slop words/false antithesis/double `"Anda"`, plain layperson register lock, honest fair-use qualifiers, single `<h1>` per page, and zero anti-UX body locks.
4. **Edge Headers & Clean DOM Check:** Confirm `public/_headers` exists with the 4 modern security headers (strictly omitting deprecated `X-XSS-Protection`) and zero DOM-blocking scripts exist.
5. **Priority & Output:** Classify as **P0 to P3**; auto-fix zero-risk P0/P1 mechanical bloat; log security, cross-file, and visual findings under `HANDOFF_TO_PASS_3.5B`. Score `/100` (pass `>= 95/100`) and write `.byddlk/refactor_audit.md`.

### DRY & Zero-Bloat Duplication Gate (Rule of Three)
- **Rule of Three (+ Immediate Security Extraction):** Never abstract code that appears only twice. Extract ONLY when an identical pattern appears 3+ times OR belongs to a high-churn module (IDR/currency formatter, WhatsApp order link builder, URL query parser, repeated SEO meta tags). **Exception:** Security primitives (`src/utils/safeJsonLd.ts`, `src/utils/sanitizeUrl.ts`) MUST be centralized immediately so escaping/allowlist logic is never duplicated inconsistently.
- **On-Demand Scan (Zero Installed DevDep):** Only if the project has > 5 pages or islands, run `pnpx jscpd --min-lines 5 --min-tokens 40 --format astro,svelte,typescript,javascript,css --ignore "**/node_modules/**,**/.astro/**,**/dist/**" src/` on demand (do NOT add `jscpd`, `husky`, or `lint-staged` to single-client `package.json`).
- **Strict Astro vs Svelte 5 Boundary:** Extract static repeated markup to `src/components/*.astro` (e.g., `SEOHead.astro`), pure logic to `src/utils/*.ts`, and repeated interactive UI to `src/components/*.svelte` using strictly Svelte 5 Runes (`$props()`, `$derived()`, `{@render}`). Never move static UI into `.svelte` just to lower duplication scores.
- **Zero Styling Runtime Bloat & Craft-Safe Extraction:** Do NOT install `cva`, `clsx`, or `tailwind-merge` for static client sites. When hover patterns or button styles repeat `3+` times, extract them into pure CSS classes/utilities in `src/styles/global.css` while preserving 100% of their visual behavior, `cubic-bezier` timing, and transition physics; consolidate other repeated Tailwind v4 tokens using `@theme` CSS variables and plain TypeScript record maps inside `.astro` components (0 KB client JS). Strictly use explicit transition properties (`transition-colors`), `outline-hidden`, and CSS-first `@theme` (never legacy JS Tailwind configs).

---

# PASS 3.5B: SECURITY HARDENING, UI/VISUAL FIXES & FINAL BUILD (`Gemini 4 Neon high`)

Execute in a **fresh session** after reading `.byddlk/refactor_audit.md`.

## B1. Security Hardening & Cloudflare Pages `public/_headers` (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`)
1. **Code Security:** Enforce `.trim()` + `length >= 2` & schema/allowlist validation on inputs/API/Sheets feeds, digits-only phone sanitization (`.replace(/[^0-9]/g, "")`), URL protocol allowlist (`sanitizeUrl.ts`, block `javascript:`/`data:`), `rel="noopener noreferrer"` on `target="_blank"`, zero `eval`/`new Function`/`document.write`/inline `on*=` attributes in `.astro`/raw `innerHTML`/`set:html`/`{@html}`, XSS-safe JSON-LD serialization (`safeJsonLd.ts` escaping `<` -> `\u003c`), parameterized Cloudflare D1 `.bind()`, Origin/CSRF + `HttpOnly; Secure; SameSite` cookies + raster-only non-SVG uploads for `/admin`/`/api/*`, audit `PUBLIC_*` vars for zero secret/admin leaks, verify `<meta name="generator">` stripped, `public/robots.txt` hardened, and zero anti-UX body locks.
2. **Create/Audit `public/_headers`:**
```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: [Tailored policy with object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self', allowing self, project font origins, zero-cookie analytics, and active Lenis/GSAP without unsafe-eval or inline onclick= handlers]
```

## B2. 3-Gate Contract Proof, Vision QA & Final Build
1. **3-Gate Proof (for Pass 3.5A visual flags):** **(1) Contract Gate** (genuinely violates `DESIGN.md`?) → **(2) Falsification Gate** (not an intentional exception or Flagship `STORYTELLING_GSAP_v4.md` Protected GSAP?) → **(3) Correction Gate** (patch minimally to match `DESIGN.md`).
2. **Synthetic User & Vision QA:** Check 3-second clarity, trust proof before commitment, thumb-friendly mobile CTA. If browser/MCP tools are active (`chrome-mcp-audit`), run `pnpm run dev --background`, inspect desktop + 375px mobile renders with the Squint Test, and fix overflow/contrast defects.
3. **Final Build, Typecheck, Security/Bundle Audit & Google SEO Shield Gate:** Audit `package.json` (run `pnpm audit` if network permits; ask permission before adding/removing packages), run `pnpm exec astro check` (if configured), run **`pnpm run build`** until **0 errors and 0 warnings**, execute `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors; verify JS/image bundle budgets), execute `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch` (0 errors/warnings; omit `--strict-launch` only when domain/socials are explicitly deferred), revert any regressive patch, append full Execution Evidence Sign-Off to `.byddlk/refactor_audit.md` (and key trade-offs to `.byddlk/memory/decisions.jsonl`), and update `.byddlk/memory/context.md` (`STATUS: READY_FOR_DEPLOY`).
