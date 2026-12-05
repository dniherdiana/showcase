# REFERENCE MODULE 01: BASIC SEO & SHARING HYGIENE CHECKLIST (INCLUDED STANDARD, V4.0)

**Calibrated Models (`gemini-cli`):** `Gemini 4 Neon (medium)` *(Stage 3)* · `Gemini 4 Hydrogen (high)` *(Stage 3.5A verification)*
**Obey `GEMINI.md` first.** *(Growth Partner Standard: Basic indexing, canonical, sitemap, OpenGraph/WhatsApp share preview, branded 404, 1 core entity JSON-LD on Tier 2/3, plus `BreadcrumbList` across subpages on Tier 3 are **included by default** — never paywalled. Use this file as the exact implementation checklist during Stage 3 or when upgrading legacy sites.)*

## Commercial Scope Lock (Layer 1 ONLY — Free Standard Baseline)
- **Included Free:** Technical indexing foundation for Astro 5 + Cloudflare Pages (canonical lock, sitemap, `SEOHead.astro`, OpenGraph/Twitter Cards, single homepage core entity JSON-LD on Tier 2/3 + `BreadcrumbList` on Tier 3, branded 404, safe `html.reveal-ready` CSS reveal, `google-seo-shield` pass).
- **STRICTLY EXCLUDED (Reserved for Paid Strategy `02_ADDON_SEO_FULL.md`):** Keyword intent matrix (`docs/seo_keyword_map.md`), industry-specific multi-schema `FAQPage`/`Service`/`Article` `@graph`, reciprocal `hreflang`, `public/llms.txt` + AEO Q&A formatting, and Google Search Console / Bing Webmaster Tools submission.

## Technical Execution Mandates
1. **Astro 5 + Cloudflare Pages URL Lock & Sitemap (Trailing-Slash Parity):**
   - Configure `astro.config.mjs` with `site: 'https://[PRODUCTION_DOMAIN]'` matching Astro directory build + Cloudflare Pages trailing-slash URLs (`/route/`), keeping `canonical`, `hreflang`, `BreadcrumbList`, internal links, and `dist/sitemap-0.xml` 100% consistent (do NOT force `trailingSlash: 'never'` on directory builds).
   - Install `@astrojs/sitemap` via `pnpm add @astrojs/sitemap` and register `sitemap()` inside `integrations` (excluding `noindex` & redirect stub routes).
   - Append `Sitemap: https://[PRODUCTION_DOMAIN]/sitemap-index.xml` to `public/robots.txt` while keeping Clean Security crawler directives intact (never `Disallow` routes that rely on `<meta name="robots" content="noindex">`).
2. **Build `src/components/common/SEOHead.astro`:**
   - Resolve `<link rel="canonical">` strictly against `Astro.site` (`new URL(Astro.url.pathname, Astro.site).href`).
   - Consume per-page `title` (50 to 60 chars) and `description` (140 to 155 chars) from sibling `*.data.js` (`seoData`), passed through `src/layouts/Layout.astro`.
   - Emit full OpenGraph (`og:title`, `og:description`, `og:image`, `og:type`, `og:url`, `og:site_name`) and Twitter Card (`twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, `twitter:image`).
   - Support optional `import.meta.env.PUBLIC_GSC_VERIFICATION` for `<meta name="google-site-verification">`.
   - Suppress `<meta name="generator">` completely and remove any duplicate legacy title/description tags in `Layout.astro`.
3. **Single Core Entity JSON-LD (Homepage ONLY · Obey `09_CORE_UPDATE_EEAT_DIRECTIVE.md`):**
   - Emit ONE core entity (`Organization`, `ProfessionalService`, or exact `LocalBusiness` subtype) on `src/pages/index.astro` ONLY, honoring `IDENTITY_MODE` (`BUSINESS_ENTITY_FIRST` vs `NAMED_PRACTITIONER_OR_FOUNDER` — zero fake `Person`, zero invented hours/ratings/addresses; include verified `addressLocality`, `addressCountry`, contact details, and active client `sameAs` synced with Footer).
   - Serialize JSON-LD with XSS-safe escaping (`JSON.stringify(schema).replace(/</g, '\\u003c')`) inside `<script type="application/ld+json">`.
4. **Branded `src/pages/404.astro`:**
   - Build a branded 404 recovery page matching `DESIGN.md` tokens with `<meta name="robots" content="noindex, follow">` and a direct return link to `/`.

## Verification Gate & Output Contract
Run `pnpm run build` (0 errors, 0 warnings) and verify `dist/sitemap-index.xml`, `dist/robots.txt`, `dist/404.html`, and valid absolute canonicals across built routes. Confirm these 3 lines in wrap-up:
1. `SEO Component Installed: Yes (src/components/common/SEOHead.astro)`
2. `Primary Schema Type: [Organization / LocalBusiness subtype] (Homepage Only)`
3. `Indexing Artifacts Verified: dist/sitemap-index.xml, dist/robots.txt, dist/404.html`
