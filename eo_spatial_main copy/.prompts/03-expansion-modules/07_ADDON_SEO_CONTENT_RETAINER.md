# ADDON 07: SEO CONTENT & BLOGGING RETAINER (V4.0)

**Calibrated Models:** `Gemini 4 Neon (medium)` *(Astro/Tailwind UI components)* · `Codex / GPT-6` *(Primary for long-tail articles & editorial content; fallback `Gemini 4 Neon (high)`)*
**Obey `GEMINI.md` first.**

## Positioning Principle
Static Astro 5 sites scoring 95 to 100 on Lighthouse index cleanly and load instantly on mobile. Pair that foundation with primary-source articles built around real customer questions and real client expertise, never automated AI blog cadences.

## Editorial Information Gain & Anti-Scaled Content Rules
1. **Primary Client Input Mandatory (No 100% AI Auto-Blogging):** Before drafting any retainer article, require a short **Client SME Brief** (e.g., 5-minute voice/WhatsApp note from the owner, real cost breakdown, field photo, or anonymized customer case handled recently). NEVER batch-generate generic keyword articles solely from search summaries.
2. **Verified `author` & YMYL E-E-A-T (`09_CORE_UPDATE_EEAT_DIRECTIVE.md`):** Match `IDENTITY_MODE`: attribute either the verified official business entity (`BUSINESS_ENTITY_FIRST`) or a real named practitioner with verified credentials (`NAMED_PRACTITIONER_OR_FOUNDER`, mandatory for `HIGH_YMYL` health/legal/finance topics with client factual sign-off before publish). NEVER use `"Admin"`, `"AI Team"`, or fabricated persona names.
3. **Zero Keyword & Intent Cannibalization:** Map each `targetKeyword` to an informational/comparison intent clearly separated from transactional main service pages (`docs/seo_keyword_map.md` when Add-on 02 is active) so blog posts support service pages rather than competing with them.

## Technical Execution Mandates
1. **Astro 5 Content Layer (`src/content.config.ts`):** Extend `03_ADDON_CMS_BLOG.md` with `glob()` loader and Zod fields: `title`, `description`, `targetKeyword`, `author`, `publishDate`, `updatedDate`, `relatedServices`. Wire `author`, `publishDate` -> `datePublished`, `updatedDate` -> `dateModified`, and verified `image` directly into the route's `Article`/`BlogPosting` JSON-LD in `src/utils/schema.ts`.
2. **Silo Internal Linking Component (`RelatedServices.astro`):** Automatically link every article's sidebar or end-block to the client's relevant service pages to pass internal link equity cleanly.
3. **Zero-JS Table of Contents (`ArticleTOC.astro`):** Build the TOC directly at build time from Astro 5's `const { Content, headings } = await render(entry)` (`depth === 2 || depth === 3`) with zero client JS required.
