# STANDALONE PROMPT: V4.0 FINAL PRE-LAUNCH QA, SEO & CWV GATE

**Model Routing:** `Gemini 4 Neon (high)` *(with global skills `google-seo-shield` and `chrome-mcp-audit`)*
**Scope:** Satu checklist final wajib sebelum domain klien ditayangkan ke produksi (atau setelah migrasi staging → domain resmi). Memastikan zero placeholder URL, SEO math bersih, CWV LCP aman, security headers valid, dan tampilan `1440px` + `375px` bebas cacat.

---

## 1. Ready-to-Copy Prompt (`Gemini 4 Neon high`)

```text
Load global skills: `google-seo-shield` and `chrome-mcp-audit`.
Read ONLY: `GEMINI.md`, `.prompts/04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, `DESIGN.md` (if present), `astro.config.mjs`, `package.json`, `public/_headers`, `public/robots.txt`, and `src/layouts/Layout.astro`.

PRODUCTION TARGET DOMAIN: [https://domainklien.com]
EXPECTED ANALYTICS / SEO SCOPE: [Standard SEO Bawaan | 02_SEO_FULL (+llms.txt) | 06_LOCAL_MAPS]

EXECUTE FINAL PRE-LAUNCH QA GATE:
1. DOMAIN, PLACEHOLDER, E-E-A-T & LINK HYGIENE (`09_CORE_UPDATE_EEAT_DIRECTIVE.md`):
   - Scan `src/` and `public/` for leftover `example.com`, staging `*.pages.dev` URLs (unless intended), root placeholder social links (`https://github.com`, `https://linkedin.com`, `https://instagram.com`, etc.), external stock URLs (`images.unsplash.com`, `images.pexels.com`), `TODO`, `[NEEDS CLIENT INPUT]`, or `[NEEDS CLIENT CLINICAL/LEGAL REVIEW]`.
   - Confirm `IDENTITY_MODE` & `YMYL_SENSITIVITY` compliance: active Footer social URLs match `organizationSchema.sameAs` 1:1 (zero fake `Person` or fabricated `AggregateRating`), `Service` + `OfferCatalog` is used for intangible services (never `@type: "Product"`), and `Article` routes emit `datePublished`, `dateModified`, `image`, `author`, and `publisher`.
   - Confirm `astro.config.mjs` `site`, `<link rel="canonical">`, `hreflang` (exact BCP-47 match between HTML `<link>` and `dist/sitemap-0.xml`), `og:url`, `og:image` (non-404), `robots.txt` `Sitemap:`, and JSON-LD `@id` / `BreadcrumbList` URLs match the exact production domain and trailing-slash style.
   - Confirm `<meta name="generator">` is stripped, `404.astro` exists (`noindex, follow`), primary routes render `>= 200` SSR words in `<main>` (no modal-only content traps), and ZERO above-the-fold `<header>` elements carry `data-reveal` across ALL routes (including `/privacy`, `/terms`, `/about`, `/pricing`).
2. SECURITY & EDGE HEADERS CHECK (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`):
   - Verify `public/_headers` includes the 4 modern security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), tailored CSP (`object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`, compatible with fonts/analytics/Lenis/GSAP without `unsafe-eval`), and omits deprecated `X-XSS-Protection`.
   - Verify zero secrets in `PUBLIC_*` env vars, zero `eval`/`new Function`/`javascript:`/inline `on*=` in `.astro`/raw `innerHTML`/`set:html`/`{@html}`, XSS-safe JSON-LD (`safeJsonLd`), `rel="noopener noreferrer"` on `target="_blank"`, and zero `user-select: none` body locks.
3. BUILD, CODE/BUNDLE AUDIT & GOOGLE SEO SHIELD:
   - Run `pnpm exec astro check` (if configured) and `pnpm run build` (MUST exit with 0 errors and 0 warnings).
   - Run `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors; check JS/image bundle budgets).
   - Run `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch` and resolve any errors or launch warnings.
4. LIVE BROWSER, `axe-core` WCAG 2.2 AA & CWV VERIFICATION (`chrome-mcp-audit` if preview server is running):
   - Inspect desktop (`1440px`) and mobile (`375px`): zero horizontal overflow, solid Bottom Dynamic Capsule (`pb-24 md:pb-0`), native scroll on mobile, Hero `<h1>` + Hero `<Image />` painted immediately (`opacity: 1`, `loading="eager"`, `fetchpriority="high"`, `decoding="sync"`).
   - Run automated `axe-core` WCAG 2.2 AA scan (via `chrome-mcp-audit` Snippet 5 or `pnpx @axe-core/cli <local-url> --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa --exit`) + Snippet 6 (Mobile Capsule, `<dialog data-lenis-prevent>`, keyboard focus & above-the-fold reveal traps). Confirm 0 serious/critical WCAG 2.2 AA violations.
5. FINAL REPORT:
   - Report exact command outputs (`pnpm run build`, `audit-dist.mjs`), fixed items, and `READY_FOR_PRODUCTION_DEPLOY` status (or exact blockers).
```
