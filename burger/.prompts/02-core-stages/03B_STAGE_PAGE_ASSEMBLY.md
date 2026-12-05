//03B_STAGE_PAGE_ASSEMBLY.md
Stage 3B: Page Assembly & Islands (dniWebCraft)

Position in Workflow:
Continuing the foundation from Stage 3A. MANDATORY to read the DOM skeleton from `.dniwebcraft/stage2_output.md`.

================================================================================
I. DIRECT PAGE ASSEMBLY RULES (Continued)
================================================================================

14. MOTION PHYSICS GATE (COMPLETE):
    - CSS-only animations; only `transform` and `opacity` (60fps, GPU).
    - FORBIDDEN to animate `width`, `height`, `top`, `left`, `margin`.
    - ALL animations wrapped in a `prefers-reduced-motion: reduce` media query.
    - ONE orchestrated page-load sequence (staggered reveal via `animation-delay`) per page;
      scattered micro-interactions must not replace it.
    - Two sequential sections are forbidden from using the same motion signature.

15. IMAGE ART-DIRECTION GATE:
    - LOCAL ASSETS FIRST: You MUST check `/src/assets/images/`. If populated, use those local files.
    - ASTRO IMAGE MANDATE: ALWAYS use the native Astro `<Image />` component (`import { Image } from 'astro:assets';`). The use of standard HTML `<img>` tags is STRICTLY FORBIDDEN.
    - Every media adheres to `IMAGE_BRIEFS` from stage2 (subject, mood, color grading, crop, aspect).
    - ONE consistent color grading across all website photos.
    - Generic stock forbidden (handshakes, boardrooms, teams in front of laptops, abstract renders).
    - Text-over-photo proven AA (>= 4.5:1) against the LIGHTEST area of the image.
    - Photos do not appear twice with the same crop within one site.

16. INTERACTIVE TOOLS UX CONTRACT (CALCULATORS, PRE-QUALIFICATION FORMS, COMPARATORS):
    - Every Svelte 5 island tool MUST define: empty state, loading state, valid state,
      error state + friendly English messages, and success action with Thunk feedback.
    - Minimum 48px touch area for all controls; damped physical feedback (150-200ms).
    - WASTE Calculators MUST run REAL computations and display input assumptions
      honestly (revenue input, waste percentage) with conservative expectations; no "fake dashboards".
    - Pre-qualification forms: every field explicitly labeled, inline validation, concise (annual
      revenue, main bottlenecks, team size), and CTAs aligned with user intent (not "Submit").
    - Before/After Comparators: use clear tabular metric comparisons/tables, with
      honestly stated data sources (real or illustrative) adhering to Trust rules.

17. QUIET-LUXURY RESTRAINT (EXCLUSIVE TO PREMIUM BRANDS):
    - ONE most dominant element per viewport (*The Loudest Element*), the rest subdued.
    - Gold/champagne accents ONLY on focus (primary CTA, metric highlights), not scattered decoration.
    - Metrics utilize tabular numerals with controlled presentation; zero decorative numbers in boxes.
    - Subdue all non-essential chrome so authority is felt from a distance, not through ornamentation.

18. FINAL REVIEW PASS (QA GATE BEFORE DECLARING COMPLETE):
    - GRAYSCALE SILHOUETTE: each page converted to grayscale -> silhouettes remain legible and
      DIFFERENT across pages; if only color differentiates them, FAILED and mutate.
    - CONTRAST COMPUTED: verify `CONTRAST_TABLE` from stage2 with script audits; body >= 4.5:1,
      large/UI/focus >= 3:1, placeholder >= 4.5:1; gray < #595959 over white = FAILED.
    - SINGLE H1 RULE: exactly one `<h1>` per page; headings do not skip levels.
    - UI REVIEW: compare output against Web Interface Guidelines (Top Serverless Platforms) for UX
      and accessibility issues; fix all CRITICAL + SERIOUS issues.
    - PERFORMANCE: Lighthouse baseline >= 90; zero JS in default render, islands only
      `client:visible`; images via Astro `<Image/>` without CLS.

19. ANTI-PLAIN PATCH (EVERY FLAT SECTION MUST BE UPGRADED):
    - Every section is assessed for a "plain score". If it feels flat/generic (centered text,
      plain card grid, single color background without events), MANDATORY to apply at least 2
      activators from the list (choose those aligned with the active preset archetype):
      a. Oversized-type moment: one word/phrase 2x larger than the normal hierarchy
      b. Full-bleed photography / cinematic media per IMAGE_BRIEFS
      c. Hairline accent frame (matching preset theme: e.g., gold for luxury, cyan/lime for tech/brutal) or 1px structural border (except on zero-border/shadow-as-border presets)
      d. Texture/grain overlay or subtle transparency layering
      e. Asymmetric break: shift columns, off-grid, overlapping curves
      f. Kinetic element: marquees, tickers, or decisive staggered reveals
    - FORBIDDEN to leave sections plain under the excuse of "generous whitespace already present".
      Whitespace is rhythm, not a replacement for visual content.

20. SCREENSHOT VERIFICATION LOOP (HIGHEST GATE, NOT JUST A CHECKLIST):
    - Run `astro dev --background` (see AGENTS.md) before visual review.
    - After each page is built, open in the browser and take screenshots (desktop + mobile).
      Compare render results with ground truth `.dniwebcraft/references/` and checklist:
      signature moments present, silhouettes differ from other pages in grayscale,
      contrast verified numerically, no flat sections slip through.
    - Iterate until passed. FORBIDDEN to declare a page complete simply because the build succeeds
      or component files are populated; complete = render passes the gate.

21. HARD COMPLIANCE GATE (PER PAGE, MECHANICAL, BEFORE MANIFEST):
    Every page MUST run the following mechanical audit and write the result as
    a `COMPLIANCE_PASS` / `COMPLIANCE_FAIL` block to `.dniwebcraft/page_signature_manifest.md`.
    Pages that have not PASSED are forbidden from building the next page.

    STEP A. SCAN BANNED TOKENS (RUN COMMANDS, DO NOT GUESS):
      - `rg -nP '\x{002F}\x{002F}' src/` -> zero in rendered strings (.astro/.data.js/.json).
      - `rg -nP '[\x{2014}\x{2013}]' src/components/<pageDir> src/pages/*.astro` -> zero.
      - `rg -n "sectionLabel|tagline|telemetryTag" src/components/<pageDir>` -> audit results:
        fields rendered as pills/labels ABOVE headings are declared VIOLATIONS, mandatory
        to delete/repurpose before proceeding.

    STEP B. HEADING-FIRST CHECK:
      - `<h1>`/`<h2>` declarations must not be preceded by pill/badge/label elements in the same
        container. If present, refactor the label below the heading or delete entirely.

    STEP C. HERO MEDIA LAW:
      - Heroes must contain at least ONE dominant visual element: astro:assets photo, proof metric rail,
        composition box (escrow/shared-risk), kinetic marquee, or giant type over
        media. Text-only hero = FAILED unless an exception is documented in the manifest.

    STEP D. MEDIA COUNT (ANTI-VOID):
      - Every page minimum 3 visual anchors: photo/metric rail with icons/interactive islands.
      - Visual ratio >= 50% section real-estate. Pages with only 1 photo in the hero and
        the rest text = FAILED Image Density.

    STEP E. SILHOUETTE-DIFF:
      - Compare this page's 8 axes vs ALL previous pages (read actual `.astro` files,
        not from memory). HERO_TOPOLOGY and SECTION_ORDER MUST be unique; total differing
        axes minimum 4. Less = mutate then re-audit.

    STEP F. ATMOSPHERE AUDIT:
      - Every section must have at least one layer (grain/layering/hairline/material).
      - Flat surface sections enter the violation list and must be layered.

    STEP G. TAILWIND V4 SYNTAX AUDIT:
      - `rg -nP '/\[0\.\d+\]' src/components/<pageDir>` -> ZERO. FORBIDDEN decimal square brackets `/[0.xx]`. Mandatory `/<percentage>` (e.g., `/8`, `/12`) or `@theme` tokens.
      - `rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\])\b' src/components/<pageDir>` -> ZERO.

    Audit results (A-G) are written as COMPLIANCE_PASS/FAIL per page IN THE MANIFEST, then
    used as prerequisites for the next page in rule 12.

22. TYPOGRAPHIC & LAYOUT MICRO-CALIBRATIONS (OPTICAL TWEAKS):
    - **Dark Mode Text Tuning:** Light text on dark backgrounds (*dark mode*) MUST be compensated: add slight extra *line-height* (leading), slight extra *letter-spacing* (tracking), and font-weight one step heavier if the font family requires it.
    - **Proximity over Containers:** Use spatial proximity (*proximity*) and `gap` to group related elements. FORBIDDEN to enclose every small group into new boxes/borders/cards.
    - **Spacing Rhythm:** Create visual rhythm through the contrast between tight spacing (close relationships) and loose spacing (separators between major groups). Forbidden to repeat the same spacing values (e.g., `gap-4` everywhere) without rhythmic meaning.
    - **Text Measure:** Maintain paragraph lengths in the 45–75 character span (`max-w-[65ch]`). Do not let text stretch 100% following giant containers.

23. 🚫 ZERO "DIV SOUP" (FULL SEMANTIC HTML MANDATORY):
    - Every `.astro` component MUST use HTML5 semantic tags correctly.
    - Use `<main>` to wrap the page's primary content.
    - Use `<header>` and `<footer>` at the layout or component level.
    - Use `<section>` ONLY if it contains a heading within it (and use `aria-labelledby` if necessary). FORBIDDEN to use `<div>` as the primary wrapper for a section.
    - Use `<article>` for blog cards, case studies, or independent items.
    - Use `<aside>` for supporting content.
    - Use `<figure>` and `<figcaption>` for media with context.
    - Use `<time>` for dates.

24. ✅ MINIMALIST SEO INJECTION (BASIC ONLY, DO NOT DO FULL SEO):
    - On-Page Optimization: Optimize Titles, Meta Descriptions, and Headings structure properly.
    - Every `src/pages/*.astro` page MUST define optimized `title` and `description` variables within the frontmatter, and pass them to `<Layout title={title} description={description}>`.
    - The Layout component MUST render basic `<title>` and `<meta name="description">` tags within the `<head>`.
    - DO NOT generate complex schema.org or OpenGraph tags (Full SEO is reserved for Add-ons).
    - Ensure `robots.txt` and a default sitemap setup are included.

===============================================================================
II. DIRECT CODE GENERATION DIRECTIVE (STAGE 3B)
================================================================================
The AI directly assembles interactive Svelte 5 Islands components and builds pages ONE BY ONE (`src/pages/*.astro`). Ensure the silhouette of each page differs and passes the Compliance Gate.


> **🔴 THE ENGINEERED PEAK RULE:**
> A professional page has ONE engineered visual/emotional peak (usually the Hero or a massive interactive product showcase). 
> **Do not over-design every section.** Sections adjacent to the Peak MUST utilize heavy "silence" (massive whitespace, minimal text) to allow the Peak to stand out. If you make every section loud, the page has no Peak.



================================================================================
IX. THE DNA STAMP (METADATA HEADER)
================================================================================
Every single file you generate (HTML, Astro, Svelte, Vue, TSX, CSS) MUST begin with a "DNA Stamp" comment block on line 1.
This metadata acts as the "ID Card" of the component, ensuring future edits or Stage 4 Auditors instantly know the exact design rules governing this file without losing context.

Format:
`<!-- exactaDOM DNA Stamp | Theme: [Taste Preset] | Primary Hex: [Hex] | Typography: [Font] | Motion: [1-10] -->`
(Use the appropriate comment syntax for the language, e.g., `/* ... */` for CSS/JS).
