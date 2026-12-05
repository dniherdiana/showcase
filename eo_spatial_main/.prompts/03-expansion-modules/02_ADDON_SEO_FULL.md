# ADDON 02: KEYWORD STRATEGY, RICH SCHEMA & AI SEARCH / AEO (LAYER 2, V4.0)

**Calibrated Models (`gemini-cli`):** `Gemini 4 Neon (high)` *(Phase A Strategy & Copy)* · `Gemini 4 Neon (medium)` *(Phase B & C Implementation)* · `Gemini 4 Hydrogen (high)` *(Stage 3.5A verification)*
**Obey `GEMINI.md` first.** *(Note: Basic indexing hygiene from `01_ADDON_SEO_BASIC.md` is already free on every build; this add-on strictly sells active keyword intent research, industry `@graph` schema architecture, AI Search / AEO readiness via `public/llms.txt`, and Search Console + Bing Webmaster activation.)*

## Execution Modes (Select Explicitly)
- **Mode A (New Project):** Run **Phase A** during Stage 1A/1B (`Neon high`) to lock sitemap intent and copy before build; run **Phase B & C** during Stage 3 (`Neon medium`).
- **Mode B (Post-Build Upgrade):** Enforce strict **Zero UI Disruption**. Modify ONLY `<head>`, page frontmatter, sibling `*.data.js`, `src/utils/schema.ts`, and SEO config (`astro.config.mjs`, `public/robots.txt`, `public/llms.txt`). PROHIBITED from altering approved HTML markup, Tailwind styling, or layout structure.

## Phase A: Keyword Strategy, Intent & E-E-A-T (`Neon high`)
1. **Keyword & Intent Matrix (`docs/seo_keyword_map.md`):**
   - Lock 1-page-1-primary-intent across every MPA route (zero cannibalization), 3 to 5 supporting semantic entities per page, long-tail buyer FAQs, and clean lowercase hyphenated slugs.
2. **Natural Copy Alignment:**
   - Align titles, headings, and body copy with `copywriting-id` or `copywriting-en` (Spoken Test, zero em/en-dashes, zero keyword stuffing, zero slop buzzwords).
3. **Concrete E-E-A-T Signals (`09_CORE_UPDATE_EEAT_DIRECTIVE.md`):**
   - Honor `IDENTITY_MODE` & `YMYL_SENSITIVITY`: for `BUSINESS_ENTITY_FIRST`, anchor trust in verified business N.A.P. (`addressLocality`, public address if any), active client `sameAs` profiles, real operational proof, and authentic work photos (zero fake `Person`); for `NAMED_PRACTITIONER_OR_FOUNDER` / `HIGH_YMYL` (clinics, legal, finance), surface real verified practitioner names, licenses/credentials, real headshots, and client factual review sign-off (mark unverified items `[NEEDS CLIENT INPUT]`).
4. **Hub-and-Spoke Internal Linking:**
   - Link service/pillar hubs and supporting spokes with descriptive keyword-aligned anchors; strictly forbid generic anchors (`"klik di sini"`, `"read more"`, `"selengkapnya"`).

## Phase B: Advanced Technical SEO & Multi-Schema `@graph` (`Neon medium`)
1. **Verify Layer 1 Foundation Is Intact:**
   - Confirm all free baseline deliverables from `01_ADDON_SEO_BASIC.md` are active (`site` + trailing-slash parity across canonical/hreflang/breadcrumbs/sitemap on Cloudflare Pages directory builds, `@astrojs/sitemap`, `public/robots.txt` sitemap pointer allowing Googlebot & AI search bots without blocking `noindex` routes, `SEOHead.astro`, OpenGraph + `summary_large_image` Twitter Cards with non-404 `og:image`, optional `PUBLIC_GSC_VERIFICATION`, branded `noindex, follow` `404.astro`, zero `<meta name="generator">`).
2. **Multi-Schema Builder (`src/utils/schema.ts`):**
   - Emit XSS-safe JSON-LD `@graph` payloads (`JSON.stringify(graph).replace(/</g, '\\u003c')`). NEVER default to generic `WebPage` or `Organization` when an exact industry subtype applies:
     - Architecture / Interior / Construction: `HomeAndConstructionBusiness` or `ProfessionalService`
     - Medical / Health Clinic: `MedicalClinic`
     - Legal / Accounting / Consulting: `LegalService`, `AccountingService`, or `ProfessionalService`
     - B2B Tech / SaaS: `SoftwareApplication` or `ProfessionalService`
     - F&B / Restaurant / Cafe: `Restaurant` or `CafeOrCoffeeShop` (with `hasMenu` URL)
   - Inject contextual per-route nodes obeying `09_CORE_UPDATE_EEAT_DIRECTIVE.md`: `Service` + `hasOfferCatalog`/`Offer` for service/pricing routes (NEVER `@type: "Product"` for intangible services), `Product` ONLY for physical catalog items with real local images & prices, `FAQPage` (matching visible FAQs), `Article` (with mandatory `headline`, `image`, `datePublished`, `dateModified`, `mainEntityOfPage`, `author` matching `IDENTITY_MODE`, and `publisher`), `sameAs` synced with active Footer social URLs, and `BreadcrumbList` (all subpages).
   - STRICTLY ZERO fabricated `AggregateRating`, `Review`, `Person` entities, or unverified claims.
3. **Bilingual Reciprocal `hreflang` (Conditional · Exact BCP-47 Parity):**
   - Emit reciprocal `<link rel="alternate" hreflang="...">` + `x-default` ONLY between true paired locale routes, honoring Intentional Bilingual Asymmetry (omit `hreflang` on single-locale exclusive pages). Ensure `@astrojs/sitemap` `i18n.locales` emits the **exact same BCP-47 codes** as HTML `<link>` tags (`en`/`id` for global language reach, or `en-US`/`id-ID` ONLY when strictly country-locked).
4. **Media & AI Search Readiness (AEO):**
   - Use descriptive hyphenated asset filenames and accurate `alt` attributes on Astro `<Image />` components.
   - Author `public/llms.txt` in clean Markdown summarizing verified brand identity, core offerings, canonical route URLs, and official contact channels, plus structured factual Q&A blocks ready for AI answer citation (`ChatGPT Search`, `Perplexity`, `Google AI Overviews`).

## Phase C: Verification Gate & Handover (`Neon medium` + `Hydrogen high`)
1. Run `pnpm run build` (0 errors, 0 warnings) and audit `dist/` with `google-seo-shield` (`audit-dist.mjs`): confirm zero duplicate `<title>` or `<meta name="description">`, valid absolute canonicals, valid JSON-LD syntax on every route, `dist/sitemap-index.xml`, `dist/robots.txt`, `dist/llms.txt`, and `dist/404.html`.
2. Write concise `docs/SEO_HANDOVER.md` covering Google Search Console and Bing Webmaster Tools submission (required for ChatGPT Search indexing), Google Business Profile N.A.P. sync, Cloudflare Web Analytics (`PUBLIC_CF_BEACON_TOKEN`), and a real customer review playbook.
3. Confirm these 3 lines verbatim in the wrap-up:
   - `SEO Component Installed: Yes (src/components/common/SEOHead.astro + src/utils/schema.ts)`
   - `Total JSON-LD Schemas Injected: [Count]`
   - `Primary Schema Type: [e.g. ProfessionalService / MedicalClinic / HomeAndConstructionBusiness]`

---

## Copy-Paste Execution Prompt (Standalone / Mode B Post-Build Upgrade)

```text
Load global skills: `google-seo-shield`, `copywriting-en` (or `copywriting-id` matching site locale).
Read ONLY: `GEMINI.md`, `.prompts/03-expansion-modules/02_ADDON_SEO_FULL.md`, `astro.config.mjs`, `public/robots.txt`, `src/layouts/Layout.astro`, `src/components/common/SEOHead.astro`, and active `src/pages/` + `*.data.js` files.

EXECUTE ADD-ON 02 (MODE B — KEYWORD STRATEGY, MULTI-SCHEMA @GRAPH & AI SEARCH / AEO):
1. ZERO UI DISRUPTION LOCK: Preserve all approved HTML layouts, Tailwind v4 styling, Svelte 5 islands, and Lenis/GSAP motion intact. Modify ONLY `<head>`, `SEOHead.astro`, `src/utils/schema.ts`, page frontmatter/metadata, sibling `*.data.js` text/anchors where needed for intent clarity, `public/robots.txt`, and `public/llms.txt`.
2. KEYWORD & INFORMATION GAIN CHECK (PHASE A): Produce `docs/seo_keyword_map.md` enforcing 1-page-1-primary-intent (zero cannibalization) grounded in verified client `FACT_ANCHORS`. Replace any generic `"read more"` / `"selengkapnya"` anchors with descriptive internal links.
3. MULTI-SCHEMA @GRAPH & AEO (PHASE B): Upgrade existing homepage schema cleanly into a single consolidated `src/utils/schema.ts` `@graph` builder per route (`Service`, `FAQPage`, `Article`, `BreadcrumbList`, plus exact industry subtype) — ZERO duplicate `<script type="application/ld+json">` tags, ZERO fabricated ratings. Author `public/llms.txt` summarizing verified brand identity, offerings, canonical URLs, and contact channels, plus clean factual Q&A blocks. Configure reciprocal `hreflang` ONLY on true paired bilingual routes.
4. VERIFICATION & HANDOVER (PHASE C): Run `pnpm run build` (0 errors, 0 warnings), execute `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch` (use default mode if pre-launch domain/socials are pending), write `docs/SEO_HANDOVER.md` (covering GSC + Bing Webmaster Tools submission), and output the 3 verification wrap-up lines.
```
