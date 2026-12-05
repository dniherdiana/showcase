//01_ADDON_FULL_SEO.md
Stage 4: Advanced SEO & Semantic Schema Injection (Add-on)

Lifecycle Position:
This stage is executed ONLY if the client purchased the "Full SEO Add-on". It is dispatched after Stage 3 is completed and the client has approved the website UI design.
The primary objective of this stage is to inject OpenGraph, Twitter Cards, and deep JSON-LD Schema.org structured metadata aligned with the client's specific industry, without disrupting the approved UI design.

================================================================================
I. CORE OBJECTIVES & RULES
================================================================================

1. ZERO UI DISRUPTION:
   - PROHIBITED from modifying HTML markup, Tailwind styling, or approved UI visual structures.
   - All SEO engineering occurs purely within the `<head>` tag, Frontmatter (---), and data files (`.data.js`).

2. DYNAMIC SCHEMA.ORG (JSON-LD) MATCHING:
   - Read the client brief and Stage 1 research to determine the exact, most accurate Schema entity.
   - PROHIBITED from using generic `WebPage` or `Organization` schemas when more specific domain entities exist.
   - Domain Mapping Examples:
     * Architecture / Interior Design: `HomeAndConstructionBusiness` or `ProfessionalService`
     * Medical / Health Clinic: `MedicalClinic`
     * B2B Tech / SaaS: `SoftwareApplication` or `B2BBusiness`
     * F&B / Restaurant / Cafe: `Restaurant` or `CafeOrCoffeeShop` with `hasMenu` URL.
   - Every specific route must receive its contextual schema (e.g., FAQ route must have `FAQPage`, article route must have `Article`, service detail route must have `Service`).

================================================================================
II. EXECUTION STEPS
================================================================================

Execute these steps in strict sequence:

STEP 1: BUILD THE ADVANCED `<SEO.*>` COMPONENT
Create `src/components/common/SEO.*` accepting props: `title`, `description`, `canonicalURL`, `image` (OG image), and `schemaData` (JSON-LD).
- Mandatory: `<title>`, `<meta name="description">`, and `<link rel="canonical">`.
- Mandatory OpenGraph: `og:title`, `og:description`, `og:image`, `og:type`, `og:url`.
- Mandatory Twitter Cards: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- Mandatory JSON-LD: render `<script type="application/ld+json">` dynamically serializing `schemaData` into XSS-safe JSON.

STEP 2: UPDATE MASTER SHELL LAYOUT
Modify the root layout to import and render the new `<SEO />` component inside `<head>`, removing any legacy minimal SEO tags to eliminate duplication.

STEP 3: INJECT SEO & SCHEMA OBJECTS INTO `*.data.js`
Open each respective route data file (e.g., `[Route]Hero.data.js` or `[Route]Page.data.js`) and export a new `seoData` object:
- Must contain: `title` (optimized, length < 60 chars), `description` (keyword-rich and conversion-focused, < 160 chars), and `schema`.
- `schema` must be a pure JSON-LD object representing that route's entity.
- PROHIBITED from keyword stuffing; maintain natural, authoritative prose.

STEP 4: UPDATE ROUTE FRONTMATTER
- Import `seoData` from the sibling data file.
- Pass `seoData` into the layout via props (e.g. `<Layout seo={seoData}>`).

STEP 5: SITEMAP & ROBOTS.TXT
Instruct the user in the CLI wrap-up to generate the sitemap:
```bash
pnpm add @astrojs/sitemap # or framework equivalent
```
Ensure `public/robots.txt` exists:
```text
User-agent: *
Allow: /
Sitemap: https://clientdomain.com/sitemap-index.xml
```

================================================================================
III. OUTPUT CONTRACT
================================================================================
Confirm the following 3 items in the wrap-up:
1. "SEO Component Installed: Yes"
2. "Total JSON-LD Schemas Injected: [Count]"
3. "Primary Schema Type: [e.g. ProfessionalService / MedicalClinic]"
