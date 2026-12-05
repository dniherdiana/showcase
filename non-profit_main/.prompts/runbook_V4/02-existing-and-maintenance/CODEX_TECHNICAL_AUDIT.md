# CODEX TECHNICAL AUDIT (V4.0 | READ-ONLY ENGINEERING CONTROL)

- **Role:** Manual post-build engineering review (**Codex** audits read-only -> User filters approved `P0`/`P1` items -> **`Gemini 4 Neon (medium)`** executes mechanical code cleanup; **`Gemini 4 Neon (high)`** handles any UI/visual refactor; **`Codex / GPT-6`** handles any copywriting edits in 2 separate ID/EN passes).
- **Best Used On:** `Tier 2 Website Bisnis` (0 to 2 Svelte 5 islands), `Tier 3 Brand Storytelling` (`STORYTELLING_GSAP_v4.md` + 0 to 4 Svelte 5 islands), `UMKM T2 Google Sheets`, and `UMKM T3 Admin Panel CMS`. Also works cleanly on 100% static sites (`LP`, `UMKM T1 Polos`) with automatic 1-line `N/A` sections.

---

## 💻 READY-TO-COPY PROMPT FOR CODEX

```text
# COMPREHENSIVE TECHNICAL AUDIT (byDDLK V4.0 ALIGNED)
## Code Quality, Svelte 5 Logic, CMS Architecture, Motion Hygiene & Security

Act as a Senior Software Engineer, Application Security Auditor, and Frontend Architecture Reviewer.

First read `GEMINI.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md` (if present), and `DESIGN.md` (if present in the repository root) to understand the project's intentional architecture, security baseline, and active tier before inspecting the codebase.

**Primary objective:** Identify actual technical weaknesses, logical errors, security vulnerabilities, architectural problems, unnecessary complexity, and potential production risks.

This is a strictly READ-ONLY audit, not a refactoring task.
Do not modify, rewrite, delete, or generate project files during this phase.

---

## 0. byDDLK V4.0 ARCHITECTURE & VISUAL LOCK (AVOID FALSE POSITIVES)

Treat the following studio conventions as INTENTIONAL architecture (do NOT flag them as defects or propose redesigning them):
- **Visual, Copy & Logo-Swap Lock:** Layout geometry, typography scale, spacing rhythm, colors, and component tokens in `DESIGN.md` are locked. Do not recommend visual changes, do not strip concrete client operational details for card symmetry (Logo-Swap protection), and preserve `[HUMAN-LOCKED]` `*.data.js` strings verbatim (route any copy change to `Codex / GPT-6` via 2-pass separate ID/EN).
- **Tier-Aware & Anti-Slop Boundary (`02_STAGE_DESIGN_DNA.md` §04 & `00_MASTER_DIRECTIVE.md` §IV):** Calibrate checks to active Tier (`T1`: proportional H1 `38px to 52px`, zero magnetic/kinetic cursor; `T2`: `48px to 68px` + desktop-only GPU micro-craft; `T3`: expressive display + `TIER_3_MOTION_CONTRACT`). Ban eyebrows, pill badges, ping dots, glow blobs, mobile hamburger menus, and Hero LCP preloader delays while preserving Awwwards quiet craft.
- **1:1 Sibling Data Decoupling:** Section components paired 1:1 with sibling `*.data.js` files inside `src/components/[pageName]Page/`.
- **Mobile Navigation:** Floating Bottom Dynamic Capsule (`#mobile-nav-container`) with `pb-24 md:pb-0` clearance and `375px` native browser scroll (zero top hamburger menus).
- **Motion Stack Lock:**
  - **Tier 1 (`LP`, `UMKM T1/T2/T3`) & Tier 2 (`Website Bisnis`):** Desktop-only Lenis + Pure CSS ringan (`overflow-x-clip`, `scroll-mt-24`, `data-lenis-prevent`, safe below-the-fold `[data-reveal]`) + `375px` Mobile Native Scroll. **FLAG as HIGH if `gsap` is present in `package.json` or `src/` on Tier 1, Tier 2, or UMKM.**
  - **Tier 3 Brand Storytelling & Custom Scope (`STORYTELLING_GSAP_v4.md` active in `DESIGN.md`):** Protected GSAP (`src/scripts/GsapMotion.ts` + Interaction-Deferred Loader + Desktop Lenis sync + `SplitText { aria: "none" }`) is intentional; audit it for leaks, Hero LCP `opacity: 0` traps, mobile native scroll preservation, and cleanup (do NOT recommend deleting it). Also verify Svelte 5 islands do not exceed 4 total per site.
- **Static Scope Guard:** If the project has zero `.svelte` islands or zero runtime CMS, write `N/A (100% Static Build)` in Section C and/or Section D in 1 line instead of padding the report.

---

## 1. AUDIT PRINCIPLES

Follow these rules throughout the audit:
- Inspect the actual implementation before drawing conclusions.
- Never assume a feature is broken without verifying its behavior.
- Never invent vulnerabilities, dependencies, APIs, or execution paths.
- Trace relevant logic across files before reporting an issue.
- Distinguish confirmed problems from potential risks.
- Support every finding with an exact file path and relevant line numbers.
- Explain the actual impact rather than making generic recommendations.
- Do not recommend abstractions or additional dependencies without a demonstrated need.
- Avoid speculative refactoring.
- Do not report stylistic preferences as technical defects.
- Never expose secrets or sensitive environment variable values in the report.
- Do not claim that a test, build, or security check passed unless it was actually executed.

If evidence is insufficient, explicitly state that the issue cannot be confirmed.

## 2. CODE QUALITY & ARCHITECTURE

Inspect the entire project for:

### Code integrity
- Duplicate logic and redundant implementations (apply Rule of Three; do not over-abstract).
- Dead code, unreachable code, and unused exports (confirm truly unused before flagging).
- Unnecessary components, wrappers, and abstractions.
- Excessive conditional complexity.
- Unnecessary or duplicated state.
- Incorrect or circular dependency relationships.
- Inconsistent data flow and fragile coupling.
- Unnecessary client-side JavaScript.
- Memory leaks and unmanaged event listeners.

### Astro 5 architecture
- Incorrect use of server-side and client-side rendering.
- Unnecessary hydration directives (flag blanket `client:load` where `client:visible`/`client:idle` suffices).
- Incorrect component boundaries.
- Data-fetching and rendering inconsistencies (including Google Sheets fallback handling if applicable).
- Improper use of Astro APIs and Content Layer (`src/content.config.ts`).
- Build-time versus runtime execution mistakes.
- Incorrect asset handling (flag raw `<img>` tags instead of Astro `<Image />`, missing explicit `sizes` or `aspect-*`).
- Potential static generation failures.

### CSS and Tailwind CSS v4
- Verify against the installed Tailwind CSS v4 `@theme` setup in `package.json` and `src/styles/global.css`.
- Flag legacy v3 regressions (`tailwind.config.*`, `bg-[var(...)]`, `/[0.08]`, `bg-gradient-to-*`, `space-y-*`, `shadow-sm`, `outline-none`, `transition-all`).
- Flag `overflow-hidden` placed on ancestors of `position: sticky` elements (should be `overflow-x-clip`).
- Flag missing `data-lenis-prevent` on `<dialog>` or scrollable inner drawers when Lenis is active.
- Conflicting utility classes, redundant CSS declarations, unused styles, and global CSS side effects.

Do not recommend replacing working implementations merely because another approach is possible.

## 3. SVELTE 5 LOGIC AUDIT *(Write `N/A (100% Static Build)` if no `.svelte` files exist)*

Inspect all Svelte components and their interactions with Astro.

### State management
- Incorrect reactive state handling (verify Svelte 5 Runes: `$props()`, `$state()`, `$derived()`, `$effect()` vs legacy syntax).
- Stale or inconsistent derived values.
- Unnecessary duplicated state.
- Incorrect event handling and state synchronization problems.
- Reactive dependency mistakes and race conditions.
- Incorrect lifecycle management and cleanup on unmount.

### Component behavior & User interaction
- Incorrect props and event contracts.
- Missing or incorrect input validation (`.trim()`, digits-only phone sanitization for WhatsApp links).
- Broken conditional rendering or unexpected UI states (empty, error, out-of-stock).
- Inconsistent calculations (pricing estimators, cart subtotals, filters) and incorrect reset/update behavior.
- Unmanaged subscriptions, timers, and event listeners.

Verify the implementation against the installed Svelte version in `package.json` and its actual APIs.

## 4. CMS & CONTENT MANAGEMENT AUDIT *(Write `N/A (No Runtime CMS)` if purely static)*

Inspect the actual CMS implementation, including any browser-based Admin Panel (UMKM T3), Google Sheets sync (UMKM T2), Git-backed CMS, Astro Content Collections, or Cloudflare D1/R2 integration.

### Content integrity
- Schema validation problems, missing required fields, incorrect data types.
- Missing or inconsistent slugs (`/produk/[slug]`), broken references, content parsing errors.
- Missing error/fallback handling for invalid or unreachable external content (e.g., Google Sheets fetch failure).

### CMS security & architecture
- Authentication and authorization weaknesses, insufficient access restrictions, exposed `/admin` endpoints (verify `noindex, nofollow` & `robots.txt` disallow).
- Unauthorized content modification, unsafe file uploads, path traversal risks.
- Unvalidated user-controlled input, unsafe HTML/Markdown rendering (`{@html}`, `set:html`, `innerHTML`).
- Parameterized database queries (verify Cloudflare D1 `.bind()`).
- Exposed Git credentials, tokens, or API keys; fragile commit/publish workflows; potential data loss.

Distinguish between a static content management workflow and a runtime CMS.

## 5. SECURITY AUDIT

Perform a practical security review tailored to the actual deployment model (Cloudflare Pages static/edge):
- **Input & Output Security:** XSS, HTML injection, unsafe `{@html}`/`set:html`/`innerHTML`, unescaped `JSON.stringify` in JSON-LD (require `safeJsonLd` escaping `<` -> `\u003c`), `eval`/`new Function`/`document.write`, inline HTML `on*=` attributes in `.astro`, improper input validation/mass assignment, unsafe `javascript:`/`data:` dynamic `href`, missing `rel="noopener noreferrer"` on `target="_blank"`.
- **Auth & Access Control:** Broken access control, non-timing-safe secret/token comparisons (`===` instead of `crypto.subtle.timingSafeEqual`), missing rate limiting/brute-force guard on `/admin/login`, weak session handling (non-`HttpOnly`/`SameSite` cookies), raw error/SQL leakage in `500` responses, exposed admin routes, or SVG uploads permitted (where applicable).
- **Secrets & Config:** Hardcoded credentials, secrets exposed via `PUBLIC_*` env vars, secrets committed to repo (NEVER print actual secret values).
- **API & Network Security (where applicable):** Missing request validation, insecure CORS/CSRF/SSRF, missing rate limiting or auth on write endpoints.
- **Browser & Deployment Security:** Verify `public/_headers` (4 modern headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` + tailored CSP; strictly omit deprecated `X-XSS-Protection`), `<meta name="generator">` stripped, clean `public/robots.txt`, and zero anti-UX blockers (no `user-select: none` body lock or right-click/Ctrl+U hijacking).

Only report security controls relevant to the actual deployment model. Do not apply generic backend recommendations to static pages without an attack surface.

## 6. PERFORMANCE & RELIABILITY

Inspect:
- Excessive JS bundles, unnecessary hydration, heavy dependencies.
- Hero LCP risks (any `opacity: 0` initial state, missing `loading="eager" fetchpriority="high" decoding="sync"` on Hero `<Image />`).
- Layout shift (CLS) risks (missing `aspect-*` or dimensions).
- Duplicate network requests, rendering bottlenecks, expensive reactive calculations, unhandled promise rejections, and build reliability.

Distinguish measurable problems from theoretical optimization opportunities.

## 7. VERIFICATION REQUIREMENTS (`pnpm` ONLY)

Inspect `package.json`, `pnpm-lock.yaml`, `astro.config.*`, and existing scripts.
Run appropriate non-destructive checks using **`pnpm` ONLY** (never `npm` or `yarn`):
- `pnpm run build`
- Type check / astro check (if configured in `package.json`)
- Lint / automated tests (if configured)
- `pnpm audit` (if network permits; otherwise report why it could not run)

Do not install, upgrade, remove, or modify dependencies during this audit.

## 8. FINDING CLASSIFICATION

Classify every confirmed finding as **CRITICAL**, **HIGH**, **MEDIUM**, **LOW**, or **INFO**.
For each finding provide:
1. Finding ID · 2. Severity · 3. Category · 4. Affected file & line numbers · 5. Technical evidence · 6. Root cause · 7. Actual/potential impact · 8. Reproduction steps (if applicable) · 9. Minimal surgical remediation · 10. Verification method.

Avoid duplicate findings describing the same root cause.

## 9. FINAL REPORT FORMAT

Produce the report in this structure:
- **A. Executive Summary** (overall condition, top risks, production readiness, main concerns)
- **B. Critical & High Priority Findings**
- **C. Svelte Logic Review** *(or `N/A (100% Static Build)`)*
- **D. CMS Architecture & Security** *(or `N/A (No Runtime CMS)`)*
- **E. Application Security Review**
- **F. Code Quality & Architecture**
- **G. Performance & Reliability**
- **H. Verification Results** (commands run, actual output, skipped checks + reason)
- **I. Prioritized Remediation Roadmap (`P0` / `P1` / `P2` / `P3`) + Neon Handoff Checklist**
  - End Section I with a compact **Neon Execution Checklist (`P0` & `P1` ONLY)**: exact `file:line`, minimal surgical fix, and verification command so approved items can be pasted directly to `Gemini 4 Neon (medium)` without altering visual design.
- **J. Final Assessment** (explicitly answer: 1. Technically sound? 2. Svelte logic correct or N/A? 3. CMS safe or N/A? 4. Confirmed security vulnerabilities? 5. Ready for production? 6. What to fix first?)

## 10. STRICT EXECUTION RULE

This phase is strictly **READ-ONLY**. Do not edit, fix, delete, or generate any project files.
Present the complete evidence-based report and wait for explicit approval.

**Final principle: Evidence over assumptions. Actual defects over hypothetical problems. Minimal necessary changes over unnecessary engineering.**
```

---

## HANDOFF TO GEMINI 4 NEON (`medium` Mechanical / `high` Visual) AFTER REVIEW
Setelah Anda memilih temuan `P0`/`P1` yang disetujui dari laporan Codex, tempel ke sesi `Gemini 4 Neon (medium)` (mechanical code cleanup) atau `Gemini 4 Neon (high)` (UI/visual fixes), dan arahkan perubahan copy ke `Codex / GPT-6`:

```text
Read `GEMINI.md`, `DESIGN.md`, and `.prompts/02-core-stages/04_STAGE_REFACTOR_AUDIT.md` (Code Quality & Refactoring Rules).

Apply ONLY the approved P0/P1 surgical fixes from the Codex audit below without altering visual layout, typography, colors, or spacing in `DESIGN.md`, without paraphrasing `[HUMAN-LOCKED]` `*.data.js` copy or removing client operational details for card symmetry (Logo-Swap protection), and without adding dependencies:

[TEMPEL DAFTAR P0/P1 YANG ANDA SETUJUI DI SINI]

After applying the minimal fixes, run `pnpm run build` (and any relevant `rg` checks) and report changed files, why each change was necessary, and actual command output.
```
