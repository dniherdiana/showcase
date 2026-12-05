# 🛡️ CODE QUALITY, SECURITY-BY-DEFAULT & ASTRO 5 / SVELTE 5 DIRECTIVE (V4.0)

**Status:** Mandatory Shift-Left Engineering SSOT for ALL Code Generation, Stage 3 Builds, Refactoring, Redesigns, Tier Upgrades, and Interactive Add-ons.
*Inherits root stack (`Astro 5 · Svelte 5 Runes · Tailwind CSS v4 · Cloudflare Pages · pnpm`) and Clean Security UX from `GEMINI.md` without repeating them here.*

---

## PILLAR 1: SECURITY-BY-DEFAULT (SAFE FROM HACKING & ATTACK)

Every generated or refactored file MUST defend its trust boundaries at build time—never defer security to post-launch audits.

1. **XSS & Safe Serialization:**
   - **Hard Bans:** ZERO `innerHTML`, `{@html}`, `eval()`, `new Function()`, `document.write()`, or inline HTML event attributes (`onclick=`, `onerror=`, `onload=`, `onsubmit=`) inside `.astro` templates.
   - **XSS-Safe JSON-LD (Mandatory):** `JSON.stringify()` alone does NOT escape `<`, allowing `</script><script>` breakout if any CMS/external text enters JSON-LD. Always serialize `application/ld+json` through a centralized `src/utils/safeJsonLd.ts`:
     ```ts
     export function safeJsonLd(data: unknown): string {
       return JSON.stringify(data)
         .replace(/</g, '\\u003c')
         .replace(/>/g, '\\u003e')
         .replace(/&/g, '\\u0026')
         .replace(/\u2028/g, '\\u2028')
         .replace(/\u2029/g, '\\u2029');
     }
     ```
2. **URL, Redirect & External Link Safety:**
   - Enforce a strict protocol allowlist (`https:`, `http:`, `mailto:`, `tel:`, or root-relative `/`) via a shared `src/utils/sanitizeUrl.ts` for any dynamic `href`, `src`, or redirect target. Block `javascript:`, `data:`, and `vbscript:` URIs. Never redirect to unvalidated query params (`?next=` / `?redirect=`).
     ```ts
     const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);

     export function sanitizeUrl(raw: string | null | undefined, fallback = '/'): string {
       const trimmed = (raw ?? '').trim();
       if (!trimmed) return fallback;
       if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
       try {
         const parsed = new URL(trimmed);
         return ALLOWED_PROTOCOLS.has(parsed.protocol) ? trimmed : fallback;
       } catch {
         return fallback;
       }
     }
     ```
   - Every `target="_blank"` link MUST carry `rel="noopener noreferrer"`.
   - Phone/WhatsApp builders MUST strip non-digits (`.replace(/[^0-9]/g, "")`) and encode message payloads with `encodeURIComponent()`.
3. **Input, API, External Feed & CMS Trust Boundaries (Cloudflare Pages / D1 / R2 / Google Sheets):**
   - **Strict Input Validation & Anti-Mass-Assignment:** Validate all form inputs, API request bodies, and external CSV/JSON feeds (e.g., UMKM T2 Google Sheets) using explicit schema checks (Zod or strict allowlisted field picking + length/type caps + safe `JSON.parse`). NEVER spread raw `await request.json()` directly into DB writes or component state.
   - **SQLi Prevention:** Use parameterized Cloudflare D1 queries via `.bind()` ONLY. Zero template-string interpolation in SQL statements.
   - **Auth, Timing-Safe Secrets, Rate-Limit & CSRF (`/api/*` & `/admin`):**
     - State-changing endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) MUST verify `Origin` / `Referer` against the site's origin (or CSRF token), enforce fail-closed authentication, and store session tokens exclusively in `HttpOnly; Secure; SameSite=Lax` (or `Strict`) cookies—never in `localStorage` or client-readable cookies.
     - Compare passwords/tokens using constant-time verification (`crypto.subtle.timingSafeEqual` / PBKDF2 hash comparison—NEVER raw `===`).
     - Protect `/admin/login` and public form endpoints against brute-force/spam (honeypot + Cloudflare Turnstile or edge rate limit).
     - **Zero Error Leakage:** API `500` responses MUST return generic client messages and NEVER leak raw `err.message`, stack traces, or D1 SQL details.
     - Mark `/admin` routes `noindex, nofollow` and `Disallow: /admin` in `public/robots.txt`.
   - **Safe File Uploads (UMKM T3 Admin Panel):** Allowlist raster image MIME types ONLY (`image/webp`, `image/jpeg`, `image/png`, `image/avif` — **STRICTLY BAN SVG uploads** to prevent Stored XSS). Enforce a strict file-size cap and generate random UUID filenames (zero user-controlled paths or `../` traversal).
4. **Hardened Edge Headers (`public/_headers` — GSAP & Astro Compatible):**
   - Always emit `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`, and a tailored `Content-Security-Policy` that explicitly includes `object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'` (zero `unsafe-eval`; omit deprecated `X-XSS-Protection`).
   - **GSAP & Astro Style Note:** Keep `style-src 'self' 'unsafe-inline'` (plus font origins if used) so GSAP runtime inline transforms, `SplitText`, and Astro scoped styles execute without CSP errors.
   - **Canonical `public/_headers` Baseline:**
     ```text
     /*
       X-Content-Type-Options: nosniff
       X-Frame-Options: DENY
       Referrer-Policy: strict-origin-when-cross-origin
       Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
       Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https:; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'
     ```
5. **Secrets & Supply-Chain Hygiene:**
   - ZERO secrets, API keys, or admin tokens in `PUBLIC_*` env vars or client-side bundles.
   - Prefer bundled npm packages (`pnpm`) over remote third-party CDN scripts; if an external script is strictly unavoidable, pin exact versions and require SRI (`integrity` + `crossorigin="anonymous"`). Run `pnpm audit` when network permits.

---

## PILLAR 2: ZERO BLOAT & TRUE DRY (NO BLOATED, NO DUPLICATE)

1. **Static-First Zero-JS Default:** Keep static/editorial sections 100% `.astro`. Never wrap static content in `.svelte`. Obey the hard island ceiling (`<= 4` Svelte islands per site) and 3-Tier Motion lock (ZERO GSAP on Tier 1, Tier 2, UMKM).
2. **Rule of Three + Immediate Security Extraction:**
   - Do NOT prematurely abstract UI markup or helpers that appear only twice. Extract repeated logic at `3+` occurrences into focused pure utilities (`src/utils/*.ts`) or `.astro` primitives (`src/components/base/`).
   - **Exception:** Security-critical primitives (`safeJsonLd.ts`, `sanitizeUrl.ts`) MUST be centralized immediately so escaping/sanitization logic is never duplicated inconsistently.
3. **Zero Dead Weight & Ceilings:**
   - Zero unused dependencies in `package.json`, zero dead imports/exports/CSS rules, zero runtime styling helpers (`cva`, `clsx`, `tailwind-merge`).
   - Enforce modularity ceilings: `<= 400` lines/UI component, `<= 100` lines/`src/pages/*.astro`, `<= 50` lines/helper function, `<= 4` nesting levels (flatten with early returns).

---

## PILLAR 3: CLEAN, CLEAR & TYPE-SAFE CODE

1. **Explicit Contracts:** Define `interface Props` in `.astro` components, typed `$props<Props>()` in `.svelte` components, and explicit parameter/return types in `src/utils/*.ts`.
2. **Predictable Control Flow & Error Handling:**
   - Use intent-revealing names and named constants (no magic numbers).
   - Never write empty swallowed `catch {}` blocks; return typed fallback values or surface user-safe error states without leaking stack traces or internal paths.
   - Remove all debug `console.log()` calls and commented-out zombie code before finishing.

---

## PILLAR 4: OPTIMAL FRONTEND ENGINEERING (ASTRO 5 & SVELTE 5 MASTERY)

### Astro 5 Optimizations
1. **Minimal `<astro-island>` Serialization Payload:** Astro serializes every prop passed to a `client:*` island directly into the HTML DOM. Pass ONLY the exact primitive/projected fields the island needs—NEVER pass entire `*.data.js` objects or full `CollectionEntry` records.
2. **Static Slot Pass-Through:** Render static headings, prose, badges, icons (`lucide-astro`), and Astro `<Image />` in `.astro` and pass them into interactive `.svelte` shells via `<slot />` / `{@render children()}` instead of duplicating static markup inside client JS.
3. **Precision Hydration Strategy:**
   - Below-the-fold tools (calculators, catalog filters, drawers): `client:visible`.
   - Non-urgent page-wide enhancements: `client:idle`.
   - **Desktop-only islands (e.g., Contextual Cursor):** `client:media="(hover: hover) and (pointer: fine)"` (or `client:media="(min-width: 768px)"`) so mobile devices download **0 KB** of desktop-only island JS.
   - Ban blanket `client:load`.
4. **Script Bundling, Performance Budget, CLS=0 & Single-LCP Discipline:**
   - Prefer bundled Astro `<script>` modules over `is:inline` (reserve `is:inline` strictly for tiny pre-paint guards like `reveal-ready` / theme init). If `<ClientRouter />` View Transitions are enabled, bind via `astro:page-load` and tear down listeners/Lenis in `astro:before-swap`.
   - Apply `loading="eager" fetchpriority="high" decoding="sync"` ONLY to the single above-the-fold Hero LCP `<Image />`; keep all below-the-fold images `loading="lazy" decoding="async"` with explicit `aspect-*` and `sizes` (CLS = 0).
   - **Measured `dist/_astro/` Performance Budgets:**
     - **Tier 1 (Static LP / UMKM T1):** Total client JS `<= 25 KB` gzip.
     - **Tier 2 (Website Bisnis · 0–2 Svelte Islands):** Total client JS `<= 55 KB` gzip.
     - **Tier 3 (Brand Storytelling · Deferred GSAP):** Initial above-the-fold non-deferred JS `<= 30 KB` gzip (GSAP loads strictly on interaction / `3500ms` fallback).
     - **Built Images:** Keep optimized `dist/_astro/` images `<= 400 KB` each (`webp`/`avif`).

### Svelte 5 Runes Optimizations
1. **`$derived` / `$derived.by` Over `$effect`:** Never use `$effect()` to synchronize or mirror derived state (prevents double-render cascades and infinite loops). Reserve `$effect()` strictly for external DOM, subscription, or network side effects.
2. **`$state.raw()` for Large Read-Only Lists:** Use `$state.raw()` for wholesale-replaced catalog arrays, search indexes, or external Google Sheets feeds to avoid unnecessary deep `Proxy` overhead.
3. **Mandatory Keyed `{#each}` Blocks:** Always key dynamic lists (`{#each items as item (item.id)}`) to preserve DOM identity, input focus, and minimal reconciliation during filtering/sorting.
4. **Leak-Free Side Effects & Native Events:**
   - Strictly use Svelte 5 native event attributes (`onclick={...}`, `oninput={...}`) and `{@render}` (ZERO legacy `export let`, `$:`, `on:event`, or `<slot>` in `.svelte`).
   - Use `AbortController` for `fetch()` inside `$effect()` and ALWAYS return a teardown function cleaning up event listeners, timers, `IntersectionObserver`, or `matchMedia` listeners on unmount.
5. **SSR Hydration Parity & Lean Client Bundles:**
   - Never read `window`, `document`, or `localStorage` during component top-level initialization; guard browser APIs inside `$effect()` or event handlers so SSR HTML matches client hydration 100%.
   - Avoid importing full icon libraries into `.svelte` client bundles; pass static `lucide-astro` icons via Astro slots or inline minimal `<svg>` paths.

---

## PILLAR 5: VERIFIABLE ACCOUNTABILITY ("BISA DIPERTANGGUNGJAWABKAN")

Every build or refactor delivery MUST be auditable, reproducible, and backed by real command output:

1. **Zero Unverified Claims:** NEVER claim a build, typecheck, or security scan passed without executing it.
2. **Mandatory Execution Evidence Block:** At the end of every Stage 3 Build, Refactor, Redesign, or Tier Upgrade, execute the unified auditor and report:
   ```sh
   node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .
   ```
   - **Files Changed & Rationale:** Exact paths created/modified and *why* each change was necessary.
   - **Commands Executed & Actual Output:** Real results from `audit-code-security.mjs`, `rg` compliance/security scans, `pnpm exec astro check` (if configured in `package.json`), `pnpm run build` (must be `0` errors, `0` warnings), and `git diff --stat` (confirming `0` unintended edits to `[HUMAN-LOCKED]` `*.data.js`).
   - **Known Risks / Trade-offs:** Any deferred items or architectural trade-offs logged to `.byddlk/memory/decisions.jsonl` (and `.byddlk/refactor_audit.md` during Stage 3.5).
