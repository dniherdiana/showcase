# 📐 STACK & ARCHITECTURE RULES (UNIVERSAL / MULTI-CLIENT)
Master Architecture & Component Organization Protocol for Astro MPA + Tailwind v4 + Svelte 5 Islands + Decoupled Data.


================================================================================
I-B. SVELTE 5 STRICT SYNTAX LOCK (MANDATORY FOR ISLANDS)
================================================================================
When creating interactive components (`.svelte` islands), you are STRICTLY FORBIDDEN from using legacy Svelte 3/4 syntax. You MUST use Svelte 5 Runes.
- **FORBIDDEN:** `export let data;` or `export let products = [];`
- **MANDATORY:** `let { data, products = [] } = $props();`
- **FORBIDDEN:** Reactive statements using `$: result = x * 2;`
- **MANDATORY:** Runes using `let result = $derived(x * 2);`
- **FORBIDDEN:** `let count = 0;` (if it needs to be reactive)
- **MANDATORY:** `let count = $state(0);`
Failure to use Svelte 5 Runes will cause fatal compilation errors in Astro.

================================================================================
I. COMPONENT & FOLDER ORGANIZATION RULES (MANDATORY ARCHITECTURE)
================================================================================

All components within the project MUST be organized adhering to the following structured hierarchy:

```text
src/
├── styles/
│   └── global.css                        <-- Tailwind v4 @theme, @layer, color tokens & motion utilities
├── layouts/
│   └── Layout.astro                      <-- Master Shell, Navbar & Footer (Zero-JS), Atmosphere Layer, Fonts
├── components/
│   ├── base/                             <-- 1. BASE COMPONENTS (MANDATORY)
│   │   ├── Button.astro                  <-- Primitive button (variants: primary, secondary, outline, ghost)
│   │   ├── Container.astro               <-- Primitive container (max-w-7xl, responsive padding)
│   │   ├── SectionHeader.astro           <-- Standardized heading-first typography header
│   │   └── HairlineDivider.astro         <-- 1px structural hairline divider
│   ├── common/                           <-- 2. COMMON / SHARED COMPONENTS
│   │   ├── Navbar.astro & Navbar.data.js <-- (Mandatory Astro, Animated burger menu X, Dropdown active link, Zero JS CSS hack)
│   │   ├── Footer.astro & Footer.data.js
│   │   └── BookingBand.astro & BookingBand.data.js
│   ├── homePage/                         <-- 3. PAGE-SCOPED COMPONENTS & DATA DECOUPLING
│   │   ├── HomeHero.astro & HomeHero.data.js
│   │   ├── HomeTransformation.astro & HomeTransformation.data.js
│   │   ├── HomeProblems.astro & HomeProblems.data.js
│   │   ├── HomeMaterials.astro & HomeMaterials.data.js
│   │   ├── HomeProcess.astro & HomeProcess.data.js
│   │   ├── HomeShowcase.astro & HomeShowcase.data.js
│   │   └── HomeTestimonials.astro & HomeTestimonials.data.js
│   ├── [route2]Page/                     <-- (e.g.: servicesPage/)
│   │   ├── LayananHero.astro & LayananHero.data.js
│   │   ├── LayananServices.astro & LayananServices.data.js
│   │   └── LayananBlueprints.astro & LayananBlueprints.data.js
│   ├── [route3]Page/                     <-- (e.g.: portfolioPage/)
│   ├── [route4]Page/                     <-- (e.g.: aboutPage/)
│   ├── [route5]Page/                     <-- (e.g.: contactPage/)
│   └── islands/                          <-- 4. SVELTE 5 INTERACTIVE ISLANDS
│       ├── BeforeAfterSlider.svelte      <-- Interactive visual comparison (Runes $state, pointer cleanup)
│       ├── CostEstimator.svelte          <-- Interactive calculator/estimator (Runes $state)
│       ├── PortfolioGallery.svelte       <-- Filterable gallery modal (accessible focus & body scroll cleanup)
│       └── ConsultationConcierge.svelte  <-- Step-by-step concierge
└── pages/
    ├── index.astro                       <-- Minimal orchestrator: imports only <Layout> and section components
    ├── [route2].astro
    ├── [route3].astro
    ├── [route4].astro
    └── [route5].astro
```

================================================================================
II. THE THREE PILLARS OF COMPONENT STRUCTURE (NON-NEGOTIABLE LAWS)
================================================================================

### 1. BASE COMPONENTS (MANDATORY & STANDARD METRICS):
- The entire project must incorporate a `src/components/base/` folder containing reusable primitive UI components with standardized metrics:
  - `Button.astro`: Standard button with `.btn-thunk` class, visual variants, and tactile feedback support.
    - **Standard Height:** 44px–52px (mobile touch target area minimum 48px).
    - **Horizontal Padding:** 24px–36px (`px-6` to `px-9`).
    - **Placement Margin:** 24px–32px below the explanatory text block.
    - **CTA Button Wrap Ban:** CTA labels must fit on 1 line on desktop (1-3 words max).
  - `Container.astro`: Standard width wrapper (`max-w-7xl mx-auto`, `px-6 sm:px-10 lg:px-16`) over a responsive 12-column grid and an 8pt baseline system.
  - `SectionHeader.astro`: Standardized pure heading-first component (H2 leads directly at the top, lede/paragraph below, WITHOUT ANY EYEBROW above, between, or below the header, left-aligned).
  - `HairlineDivider.astro`: Unenclosed 1px hairline divider (`border-border-light`/`border-border-dark`).
- It is prohibited to repeatedly create raw inline buttons without utilizing or referencing the standard base button.

### 2. PAGE-SCOPED COMPONENT FOLDER ORGANIZATION:
- Each section component is grouped into a `src/components/[pageName]Page/` subfolder that explicitly reflects its consuming page.
  - Example: `src/components/homePage/HomeHero.astro`, `src/components/layananPage/LayananServices.astro`.
- Shared components utilized across more than 2 pages are placed in `src/components/common/`.
  - `Navbar.astro`:
    * **Active Link Mobile:** The mobile dropdown / drawer menu MUST feature a clear active link indicator (`currentPath` match).
    * **Animated Burger (X) & Zero JS:** The mobile navigation burger button MUST animate into a cross (X) icon when the menu opens, and its navigation MUST utilize pure CSS hacks (checkbox hack, :target, etc.), ZERO JS.
- Files within `src/pages/*.astro` function EXCLUSIVELY as pristine orchestrators without accumulated raw markup.

### 3. DATA DECOUPLING: SEPARATING DATA FROM COMPONENTS (COMPANION `.data.js`):
- **STRICTLY PROHIBITED** from hardcoding narrative text, labels, FAQs, or feature lists directly within the `.astro` template file.
- Every `.astro` component MUST be accompanied by an identically named `.data.js` file:
  - `HomeHero.astro` -> `HomeHero.data.js`
  - `HomeProblems.astro` -> `HomeProblems.data.js`
  - `Navbar.astro` -> `Navbar.data.js`
- The `.data.js` file exports pure data objects/arrays:
  - ZERO em-dashes (`—`) and ZERO en-dashes (`–`) (utilize hyphens `-`, periods `.`, or commas `,`).
  - ZERO `//` symbols within user-facing text.
  - Utilize sentence-case capitalization.
  - Data is invoked and imported directly by its companion component.

================================================================================
III. QUALITY, CONVERSION & AESTHETIC GUARDRAILS
================================================================================

1. **The Action Gate:** Every visual element and line of code must address: *"Does this facilitate the user in executing the target action?"* Eradicate void ornaments.
2. **Reading Hierarchy & Scanning:** Default left-aligned (0 center text > 2-3 lines). Z-Pattern for hero/visuals, F-Pattern for feature lists/tables.
3. **Typography Baseline:** Headline line-height 1.1x–1.25x, tight tracking (`-0.02em` to `-0.03em`), bold/black; Body line-height 1.4x–1.6x, tracking normal `0`, neutral muted.
4. **Hero Viewport Stability & 5-Second Test:**
   - Mandatory `min-h-[100dvh]` (PROHIBITED from using `h-screen` to prevent layout jumping on mobile Safari).
   - Headline max 2 lines, subtext max 20 words, top padding max `pt-24`, 1 primary CTA.
   - Logo wall / Social proof resides BELOW the hero, not within it.
5. **Distributed Social Proof:** Official industry proofs/metrics/credentials are strategically placed near conversion friction points across various sections (not confined solely to the footer).
6. **Zero Box / Card Fatigue & Prohibition of Sequential Numbers:**
   - Prohibited from wrapping every element into repetitive enclosed cards (`border rounded p-6 bg-card`). Employ hairline dividers, 7/5 or 8/4 asymmetry, and atmospheric canvas shifts.
   - **STRICTLY PROHIBITED FROM USING NUMBERS IN SECTION CARDS / STAGES / GRIDS:** Arbitrary sequential numbering ("01", "02", "03", "04", "Step 1", "Phase 01") on cards or information containers is prohibited unless representing concrete quantitative components (price, area dimension `750 m²`, year `2025`, calculators).
   - **MANDATORY REPLACEMENT WITH LUCIDE ASTRO ICONS:** All cards and sections necessitating a visual differentiator MUST employ semantic icons from `lucide-astro`.
7. **Unique Page Personas:** Each page possesses a distinct silhouette and visual delivery concept through contrast, averting cloned templates.
8. **Rich Media Real-Estate (>= 50%):** Every page incorporates genuine high-resolution photography/visual media via Astro `<Image />`.
9. **Svelte 5 Interactive Islands:** Refusal of static passive sites; mandatory provision of a minimum of 1-2 functional interactive islands utilizing Runes `$state` and pristine cleanup lifecycles.
10. **Zero Eyebrow Absolute Law:**
    - IT IS 100% PROHIBITED to employ eyebrows, badges, category pills, or uppercase tracking labels above H1, above H2, or BETWEEN headers and subheaders across all pages!
11. **Pure Tailwind CSS v4+ (STRICT BAN ON TAILWIND V3):**
    - MANDATORY utilization of the latest Tailwind v4 syntax: `@import "tailwindcss";` + `@theme` in the core CSS (`src/styles/global.css`).
    - STRICTLY PROHIBITED FROM USING TAILWIND V3 SYNTAX: No `tailwind.config.js`, no `@tailwind base/components/utilities`, no v3 aspect-ratio plugins, no obsolete utilities such as `flex-shrink-0` (use `shrink-0`) and `flex-grow` (use `grow`).

===============================================================================
IV. PERFORMANCE, MOTION & HARDWARE ACCELERATION LAWS
===============================================================================

### 1. Hardware Acceleration Law:
- Animations may ONLY manipulate `transform` and `opacity` properties.
- PROHIBITED from animating layout geometry properties: `width`, `height`, `top`, `left`, `margin`, `padding` in continuous loops/transitions.
- Apply `will-change: transform` selectively solely on actively animating elements.

### 2. Reduced Motion (Non-Negotiable):
- All motion exceeding `MOTION_INTENSITY > 3` MUST respect the user's `prefers-reduced-motion` preference.
- In CSS: Encapsulate keyframes/transitions within `@media (prefers-reduced-motion: no-preference)` or deactivate them in `@media (prefers-reduced-motion: reduce)`.
- In Svelte Islands: Provide an instant static graceful fallback when reduced motion is active.

### 3. Forbidden Animation Patterns:
- **`window.addEventListener("scroll", ...)` IS TOTALLY BLACKLISTED.** Jank-prone and triggers incessant repaints.
- **`window.scrollY` within reactive state IS TOTALLY BLACKLISTED.** Induces heavy re-renders on every frame.
- Utilize `IntersectionObserver` or CSS native `animation-timeline: view()` for scroll-triggered reveals.
- Every event listener (pointer, keydown, resize) on Svelte Islands MUST incorporate a cleanup function upon unmount (`onDestroy` / cleanup function).

### 4. Icon Strategy (Mandatory Lucide Astro Icons):
- Utilize the official icon library: `lucide-astro` (`import { Compass, ... } from 'lucide-astro';`).
- **REPLACE ALL NUMBERS ON CARDS WITH LUCIDE ASTRO ICONS.**
- **PROHIBITED from manually drafting SVG paths from scratch (*hand-rolled SVG icons*).**
- Standardize `strokeWidth` consistently (e.g., `1.5` or `2.0`).


### 4. THE MICRO-UI REASONING LAYER (NON-NEGOTIABLE COMPONENT RULES)
To ensure professional, production-grade UI, you MUST obey these micro-design principles extracted from elite design systems:
- **Badges Hug Content:** Badges, tags, or pills MUST ALWAYS be inline elements that hug their text (e.g., `inline-flex w-fit`). NEVER set a badge to full width (`w-full` or `block`) stretching across a row or column.
- **Input/Form Contrast Logic:** If an input field or interactive element shares the same background color as its parent container, you MUST enforce a visible contrast boundary using a distinct border (e.g., `border-gray-200` or `ring-1 ring-border`) so it does not become visually invisible.
- **Card Depth Hierarchy:** Never stack overlapping elements with the exact same shadow weight. The element in the foreground MUST have a wider or sharper shadow to establish proper Z-axis stacking context.
- **Clickable Hitboxes:** Any interactive element (button, link) MUST have adequate padding to ensure a minimum 44x44px touch target (e.g., `p-2` or `px-4 py-2`).

### 5. Universal Subtle Scroll Reveal (Global Default):
- **Mandatory in All Presets:** By *default*, apply a subtle *scroll-reveal* animation (such as a gentle 20-30px *fade-up*, slow duration) on key components: **Hero, Section Headers, Images/Placeholders, and Bento Cards/Features**.
- **Absolute Exception:** Standard paragraphs (body text / extensive narrative) are **STRICTLY PROHIBITED** from receiving *reveal* animations. Primary reading text must be instantly static from the onset to avoid disrupting reading focus (*accessibility*).
- **Technology:** Prioritize pure CSS `animation-timeline: view()` to trigger these animations. Utilize pure JavaScript solely as a *fallback* (if *browser support* is severely constrained by the client).

===============================================================================
V. SEMANTIC HTML & CLEAN CODE LAWS (NON-NEGOTIABLE)
===============================================================================

### 1. MANDATORY SEMANTIC HTML (ZERO UNNECESSARY DIVS):
- All content blocks MUST utilize semantic elements commensurate with their roles: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`, `<ul>`/`<ol>`/`<li>`, `<dl>`/`<dt>`/`<dd>`, `<address>`, `<time>`, `<blockquote>`.
- `<div>` is permitted SOLELY for pure layout requirements (e.g., grid wrappers), and MUST be minimized.
- PROHIBITED from employing div-soup: a chain of nested `<div>`s that could be substituted by a single semantic element or `<ul>`/`<li>`.
- PROHIBITED from utilizing `<div onClick>` or a `<div>` that ought to be a `<button>`/`<a>`; interactions necessitate native interactive elements.

### 2. CLEAN CODE (ZERO BLOAT CODE):
- Eradicate all unused elements, classes, attributes, imports, and CSS prior to completion.
- PROHIBITED from keeping `src/pages/*.astro` components laden with accumulated raw markup; pages simply render section components.
- One line of markup = one role. No elements serve solely as decorative wrappers.
- Every `.astro` and `.svelte` MUST pass a pristine lint without warnings from the Astro/Svelte compiler.

### 3. HIERARCHY & STRUCTURE:
- A single `<h1>` per page, sequential headings without level jumps.
- Each section is enclosed in a `<section>` with an `<h2>`/`<h3>` heading as its foremost element (ZERO eyebrows above or between headers/subheaders).
- List content (menus, services, stages, testimonials) MUST be semantic `<ul>`/`<li>`, not a series of `<div>`s.

===============================================================================
VI. FLAWLESS BROWSER SURFACES & CRAFT FLOOR LAWS
===============================================================================

### 1. BROWSER SURFACES THEMING (MANDATORY IN `src/styles/global.css`):
- **Text Selection (`::selection`):** Must be themed with a calibrated brand accent color (`bg-accent/20 text-foreground` or a specific token), OS default blue is prohibited.
- **Caret Color:** Inputs and form elements must feature `caret-color: var(--color-accent)`.
- **Custom Scrollbar:** A slender bar harmonizing with the page background tone and hairline borders.
- **Focus Rings:** Sharp and isolated keyboard navigation rings (`focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2`).
- **Tabular Numerals (`font-variant-numeric: tabular-nums`):** Mandatory application on all numerical data concerning prices, dimensions, and table metrics.

### 2. ELEVATION & GHOST CARD BAN:
- Declare elevation EXCLUSIVELY ONCE: Opt for either a *pure 1px border* OR a *pure chromatic shadow*.
- PROHIBITED from creating *Ghost Cards*: fusing a 1px border with a broad blurred shadow (`box-shadow`) floating behind it.
- Card radius locked at 12-16px (`rounded-xl`); `rounded-full` reserved strictly for small button controls.

### 3. CINEMATIC MOTION TOKENS (TOP-TIER TECH CALIBER PACING):
- When utilizing CSS Animations or Svelte Transitions, employ precision *staggering* (text per word `0.035s - 0.07s`, per line `0.08s - 0.14s`) and exact *easing* (`cubic-bezier(0.16, 1, 0.3, 1)` equivalent to `expo.out`).
- PROHIBITED from employing *bouncy* or ricocheting animations. All movements must be elegant, *restrained*, and marginally *delayed* for a cinematic impression.

### 4. ALPHA MASKING & PROGRESSIVE BLUR (UI MICRO-SKILL):
- PROHIBITED from obfuscating image edges or screen borders (fade-out) utilizing solid color gradients (e.g., `bg-gradient-to-t from-white to-transparent`).
- MANDATORY utilization of CSS `mask-image: linear-gradient(...)` integrated with `backdrop-filter: blur(...)` ensuring transitions dissipate smoothly and coalesce seamlessly with any textured background.


### 4. THE MICRO-UI REASONING LAYER (NON-NEGOTIABLE COMPONENT RULES)
To ensure professional, production-grade UI, you MUST obey these micro-design principles extracted from elite design systems:
- **Badges Hug Content:** Badges, tags, or pills MUST ALWAYS be inline elements that hug their text (e.g., `inline-flex w-fit`). NEVER set a badge to full width (`w-full` or `block`) stretching across a row or column.
- **Input/Form Contrast Logic:** If an input field or interactive element shares the same background color as its parent container, you MUST enforce a visible contrast boundary using a distinct border (e.g., `border-gray-200` or `ring-1 ring-border`) so it does not become visually invisible.
- **Card Depth Hierarchy:** Never stack overlapping elements with the exact same shadow weight. The element in the foreground MUST have a wider or sharper shadow to establish proper Z-axis stacking context.
- **Clickable Hitboxes:** Any interactive element (button, link) MUST have adequate padding to ensure a minimum 44x44px touch target (e.g., `p-2` or `px-4 py-2`).

### 5. EMIL KOWALSKI INTERACTION LAWS (UI POLISH):
- **NO TRANSITION ALL:** STRICTLY PROHIBITED from utilizing `transition: all`. Always specify properties (example: `transition: transform 200ms ease-out, opacity 200ms`).
- **NO SCALE(0):** Nothing in the tangible world emerges from absolute void. When introducing an element, DO NOT use `scale(0)`. Use `scale(0.95)` in conjunction with `opacity: 0`.
- **NO EASE-IN FOR UI:** PROHIBITED from employing the `ease-in` curve for entry animations (feels exceedingly sluggish). MANDATORY utilization of `ease-out` (rapid onset, decelerating finish).
- **SPEED CAP 300MS:** All UI animations (dropdowns, modals, tooltips) MUST fall under 300ms. The optimal window is 150ms-250ms to render the application feeling *snappy*.
- **BUTTON TACTILE FEEDBACK:** Every button element MUST feature an `:active` state (when pressed) exhibiting `transform: scale(0.97)` to respond instantaneously.

### 6. INTERACTION FEEDBACK CONTAINMENT:
- PROHIBITED from animating transform scale/zoom directly on the `<img>` tag. Hover feedback must be applied to the wrapper/container frame.
- All shadows must feature vertical offset and a soft blur (PROHIBITED zero-offset colored glow halos).

### 7. THE CONTRAST CONTRACT (MATHEMATICAL CONTRAST LAW):
- **Mandatory WCAG Accessibility Pass:** The AI is strictly prohibited from generating text and background color combinations that impair readability.
- **OKLCH Lightness (L) Distance Rule:** The differential in `L` (Lightness) value between text (`text-ink`) and background (`surface`) MUST be **at minimum 50%**.
  - For a dark background (e.g., `L` = 15%), text color must be at least `L` = 65% (optimally 90%+).
  - For a light background (e.g., `L` = 95%), text color must be at most `L` = 45% (optimally 15-25%).
- This rule is absolute and insusceptible to compromise for the sake of "aesthetics". Legibility remains paramount.

===============================================================================
VI. JAKUB KREHEL OPTICAL & TYPOGRAPHY POLISH (UI MICRO-SKILLS)
===============================================================================

### 1. CONCENTRIC BORDER RADIUS LAW:
- **Outer Radius = Inner Radius + Padding**: This constitutes absolute mathematics for pristine UI. If you construct a Card with `p-4` (16px) containing an image with `rounded-md` (6px), the outermost Card MUST bear a `rounded-[22px]` radius.
- PROHIBITED from indiscriminately appending radii that render the UI misaligned or "piercing" its container.

### 2. HIGH-PRECISION TYPOGRAPHY:
- **Line-Height Math**: Headings must be tightly spaced (`leading-tight` or 1.1). Body text must breathe (`leading-relaxed` or 1.5-1.6). Invariably use unitless or native Tailwind utilities, refrain from hardcoding pixels.
- **Letter-Spacing (Tracking)**: Substantial headings MUST be marginally compressed (`tracking-tight` / negative). Diminutive *uppercase* labels MUST be expanded (`tracking-wider` / positive). Paragraph text is PROHIBITED from being expanded.
- **Cap The Measure**: Prolonged paragraphs are highly illegible if they span from the far left to the far right of the screen. It is MANDATORY to restrict paragraph text width to a maximum of 60-75 characters utilizing the `max-w-prose` or `max-w-3xl` class on the text element.

### 3. OPTICAL IMAGE OUTLINES:
- Images situated directly atop a *background* frequently forfeit the illusion of depth.
- It is MANDATORY to supply a transparent 1px outline (outline/ring) on all images or hero assets.
  - Light mode: `ring-1 ring-black/10`
  - Dark mode: `ring-1 ring-white/10`
- PROHIBITED from utilizing solid grays (like `ring-slate-200`) because when superimposed on backgrounds of divergent colors, it resembles residue along the image periphery.

===============================================================================
VII. RICH VISUAL ENFORCEMENT & SPATIAL ARCHITECTURE (ANTI-FLATNESS LAW)
===============================================================================

AI models naturally fear rendering complex overlapping elements and default to "safe", flat, 1-column linear vertical stacks (`flex flex-col`). This results in sterile, text-heavy designs. To achieve true agency-tier visual richness, you MUST implement modern spatial architectures:

### 1. THE SPATIAL OVERLAP RULE (Z-INDEX & NEGATIVE MARGINS):
- DO NOT stack everything linearly like a rigid Word document.
- Use negative margins (e.g., `-mt-12`), absolute positioning (`absolute`), and Z-index layering (`z-10`) to make elements break out of their containers.
- Example: An image or a floating stats card slightly overlapping the bottom boundary of a Hero section and bleeding into the next section.
- Example: A floating interactive Svelte card positioned absolutely over the corner of a large background image.

### 2. ADVANCED GRID GEOMETRIES (BENTO & MASONRY):
- Instead of standard 3-column feature lists, MANDATORY to use asymmetrical CSS Grids (e.g., a "Bento Box" layout where one feature takes `col-span-2 row-span-2`, another takes `col-span-1`, etc.).
- The grid must feel dense, structured, and visually engaging, treating whitespace as a calculated material, not just empty gaps.

### 3. GLASSMORPHISM & ALPHA LAYERING:
- When placing text over images or patterns, DO NOT use flat opaque background boxes.
- Use Backdrop Blurs (e.g., `bg-white/10 backdrop-blur-md` or `bg-black/20 backdrop-blur-lg`) combined with the Meng To "Beautiful Shadows" to create depth and glass effects that allow the underlying visual to bleed through and create a hyper-premium look.

### 4. DECOUPLED BACKGROUND ASSETS:
- Inject floating atmospheric blobs, radial gradients (`bg-[radial-gradient(...)]`), or SVG topographical lines positioned absolutely (`inset-0 -z-10 opacity-30`) behind standard sections to kill "background emptiness".

===============================================================================
VIII. APP-LIKE DNA & INTERACTIVE COMPONENTS
===============================================================================
For mandates regarding Modals, Mobile Navbars, Haptics, and the 5-Second Protocol, you MUST refer to `06_APP_LIKE_DNA_DIRECTIVE.md`.


===============================================================================
VISUAL DENSITY & DOM GRID VARIANCE (PATCH #DNI-01)
===============================================================================
1. **VISUAL POVERTY BAN:** Media density MUST be ≥ 50-60% per page. BANNED: "Text-Only Hero" sections. Every Hero MUST have a dominant visual anchor. BANNED: "Zero Bento Background Monotony" (Bento grids must contain at least 2-3 media/image cells).
2. **UNSPLASH PARAMETERS:** All image placeholders MUST use high-quality Unsplash CDN URLs with exact parameters: `?auto=format&fit=crop&w=1200&q=80`.
3. **DESIGN VARIANCE DIAL (8/10):** BANNED: Symmetrical, monotonous DOM grids. You MUST shift the architecture to asymmetric layouts (e.g., 7/5 or 8/4 splits).
4. **PAGE PERSONALITY (NO GRID COLLAPSE):** Every MPA page must have a unique silhouette. BANNED: Repeating the "Heading -> 3 Boxes" structure across multiple pages.



===============================================================================
VIII. B2B ENTERPRISE ARCHITECTURE & TAILWIND V4 STRICT COMPLIANCE
===============================================================================
1. **TAILWIND V4 SYNTAX STRICTNESS:** ZERO v3 decimal arbitrary opacity. You MUST use v4 syntax (e.g., `border-white/8` instead of `border-white/[0.08]`). BANNED utilities: `shadow-sm`, `outline-none`, `bg-gradient-to`, `aspect-[16/9]`. Use modern semantic equivalents.
2. **BOTTOM-FLOATING DOCK:** Mobile navigation MUST be placed at the bottom of the screen (dock-style) for thumb ergonomics, strictly utilizing the Checkbox Hack `:has()` without JavaScript.
3. **GRAYSCALE SILHOUETTE TEST:** Every generated layout MUST pass the structural silhouette test. The page identity must remain visually distinct and structurally sound even if all colors and media are removed. Homogeneous templates are banned.
4. **WCAG AA CONTRAST:** Body text contrast ratio MUST be at least 4.5:1 against its background.
5. **ZERO JS MOBILE NAV:** Absolutely no JavaScript (e.g., `useState`, `toggle()`) can be used for mobile navigation toggles. CSS ONLY.



===============================================================================
IX. QUALITY GATE & DEVELOPMENT PROTOCOLS (2026 MANIFESTO)
===============================================================================
1. **BROKEN MEDIA PREVENTER (ASPECT LOCKS):** All Astro `<Image />` components MUST lock their aspect ratios using utility classes like `aspect-video`, `aspect-square`, or `aspect-[16/10]` to prevent Cumulative Layout Shift (CLS).
2. **DOM GRID COLLAPSE BAN:** Monotonous linear `flex-col` layouts are strictly banned. You MUST enforce asymmetric grids (e.g., 7/5 or 8/4 ratios) to establish authoritative visual rhythm.
3. **THE THUNK TEST (INTERACTION PHYSICS):** ALL interactive elements (buttons, cards) MUST apply tactile feedback via `active:scale-95` and motion curves using `transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]`.
5. **SVELTE PARSER ESCAPING LAW (CRITICAL):** When defining literal HTML strings containing script tags inside a `<script>` block (e.g., inside `$derived` state, variables, or mocked code snippets), you MUST ESCAPE the closing tag. NEVER write `'</script>'` literally, as it will prematurely terminate the Svelte parser and crash the build. ALWAYS split it (e.g., `'</scri' + 'pt>'`) or use Unicode escapes (`'<\/script>'`).
4. **SVELTE 5 RUNES ONLY (If Svelte):** Total ban on legacy syntax. You MUST use `$state`, `$derived`, and `$props` (e.g., `let { data } = $props()` instead of `export let data`).
5. **TYPOGRAPHY & SPACING BASELINE:** Reading blocks MUST use `max-w-[65ch]` to maintain readability. Section padding MUST be consistent within the `py-20` to `py-28` range.


### 🚨 CRITICAL BUNDLER CONFIGURATION (TAILWIND V4)
- **Vite Integration:** Tailwind v4 requires the Vite plugin to process `global.css`. You MUST explicitly configure `astro.config.mjs` to include the `@tailwindcss/vite` plugin.
  ```javascript
  import tailwindcss from '@tailwindcss/vite';
  export default defineConfig({
    vite: { plugins: [tailwindcss()] }
  });
  ```
- Failure to do this will result in zero styling.


### 3. THE TYPOGRAPHY FLOOR (ELITE TEXT RENDERING)
- **Measure Constraint:** Body text MUST be constrained to 45-75 characters per line (use `max-w-prose` or `max-w-2xl`). Never allow text paragraphs to stretch full width on desktop.
- **Inverse Proportionality:** Line-height MUST decrease as font-size increases. (e.g., body text `text-base leading-relaxed`, hero headings `text-6xl leading-[0.9]`).
- **Dynamic Tracking:** Letter-spacing (tracking) MUST tighten as font-size grows. (e.g., massive headings must use `tracking-tighter` or `tracking-[-0.04em]`).


===============================================================================
X. COMPONENT CEILING & ANTI-MONOLITH SPECIFICATION (ENTERPRISE-GRADE)
===============================================================================
1. **FILE SIZE HARD CEILING (MAX 400 LINES):**
   - No UI component file (`.astro`, `.svelte`, `.tsx`, `.vue`) may exceed **400 lines** (soft ceiling 600 lines strictly reserved for complex stateful interactive islands).
   - If an assembled section approaches 350+ lines, the AI MUST decompose it into focused atomic sub-components inside its page directory:
     * e.g., `HomeHero.astro` decomposes into:
       - `src/components/homePage/HomeHeroVisual.astro` (media/art direction)
       - `src/components/homePage/HomeHeroContent.astro` (headings & CTAs)
       - `src/components/homePage/HomeHeroProof.astro` (metrics/social proof bar)
   - Pages (`src/pages/*.astro`) are pristine orchestrators and MUST remain under **100 lines**, strictly importing layout and section modules.

2. **FUNCTION & LOGIC CEILING (MAX 50 LINES):**
   - Individual helper functions, event handlers, or transform utilities MUST NOT exceed 50 lines.
   - Long conditional chains must be extracted into dedicated pure utility functions within `.data.js` or `src/utils/`.

3. **MAXIMUM NESTING DEPTH (4 LEVELS):**
   - Deep indentation degrades cognitive parsing. Code nesting depth MUST NOT exceed **4 levels**.
   - MANDATORY use of the **Early Return (Guard Clause)** pattern:
     ```javascript
     // FORBIDDEN:
     function handleAction(event) {
       if (event) {
         if (event.target) {
           if (isValid(event.target)) {
             // 4+ levels deep
           }
         }
       }
     }

     // MANDATORY:
     function handleAction(event) {
       if (!event || !event.target) return;
       if (!isValid(event.target)) return;
       // Clean execution
     }
     ```

4. **IMMUTABILITY MANDATE (CRITICAL):**
   - ALWAYS create new objects or arrays; NEVER mutate existing data structures in-place.
   - In Svelte 5 / React: Use spread syntax (`[...prev, newItem]`, `{ ...prev, key: value }`) or derived runes (`$derived`).
   - In data transformation (`*.data.js`): Never reassign shared arrays/objects.

===============================================================================
XI. STANDARDIZED MOTION TOKENS & HARDWARE ADAPTATION (ENTERPRISE-GRADE)
===============================================================================
1. **DETERMINISTIC MOTION TOKENS:**
   Motion must never be arbitrary. All interactive transitions, reveals, and state changes MUST conform to standard motion tokens:
   - **Durations:**
     * `fast`: `0.18s` (micro-interactions, button presses, tooltips)
     * `normal`: `0.35s` (card hovers, dialog entrances, accordion toggles)
     * `slow`: `0.60s` (full-page transitions, layout reconfigurations)
   - **Easing Curves:**
     * `smooth`: `cubic-bezier(0.22, 1, 0.36, 1)` (fluid natural reveals, hero entrances)
     * `sharp`: `cubic-bezier(0.4, 0, 0.2, 1)` (tactile exits, snappy closures)
     * `thunk`: `cubic-bezier(0.2, 0, 0, 1)` (tactile buttons, physical feel)
   - **Distance Scale:**
     * `sm`: `8px` (subtle hover lifts)
     * `md`: `16px` (standard content fade-ups)
     * `lg`: `24px` (dominant hero entries)

2. **LOW-END DEVICE ADAPTATION HEURISTIC:**
   - For interactive islands running heavy motion (canvas, 3D tilt, magnetic hover, blur filters):
     ```javascript
     const isLowEndDevice =
       typeof navigator !== "undefined" && (
         (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2) ||
         (navigator.deviceMemory === undefined && navigator.hardwareConcurrency <= 4)
       );
     ```
   - When `isLowEndDevice` is true:
     * Disable heavy backdrop-blur (`backdrop-blur-md` -> solid fallback `bg-surface`).
     * Replace spring physics with instant or 0.15s linear transitions.
     * Disable continuous cursor-tracking or particle canvas listeners.

3. **MODERN MOTION IMPORT INTEGRITY (REACT / NEXT.JS / ASTRO REACT ISLANDS):**
   - Modern ecosystem (React 19 / Next.js 15): STRICTLY use `import { motion, AnimatePresence } from "motion/react"`.
   - Legacy ecosystem: `import { motion, AnimatePresence } from "framer-motion"`.
   - STRICT BAN ON MIXING: Never import from both in the same codebase.



===============================================================================
XII. ADVANCED COGNITIVE UI & GESTALT LAWS
===============================================================================
You MUST apply the following psychological design laws to every component and layout:

1. **LAW OF PROXIMITY & COMMON REGION:**
   - Group related elements using **spacing alone** (Proximity) before defaulting to borders or cards.
   - Do not wrap everything in a box. Let negative space do the heavy lifting.
2. **LAW OF FIGURE-GROUND & ELEVATION:**
   - Clearly establish actionable layers (foreground) vs. canvas (background). Use shadows and contrast to pop interactive elements (modals, primary buttons).
3. **VON RESTORFF EFFECT (ISOLATION):**
   - Ensure the Primary CTA is the most visually distinct element on the screen. Do not use competing high-contrast colors for secondary actions.
4. **GEOMETRIC SPACING SYSTEM:**
   - All margins, paddings, and gaps MUST follow a strict base-8 scale (e.g., 4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px). No arbitrary spacing values.


===============================================================================
XIII. AGENTIC EXECUTION & SAFETY PROTOCOL
===============================================================================
When operating autonomously as an AI agent, you MUST follow these safety guardrails:

1. **HUMAN REVIEW TRIGGER (NO AUTONOMOUS DELETION):**
   - You are FORBIDDEN from deleting existing files, modifying core database schemas, or installing new dependencies without explicitly stopping and asking the user for permission.
2. **THE SILENT AGENT FIX (PROGRESS LOGGING):**
   - Do not work silently over long contexts. After completing a component or architectural step, you must output a clear verification log: `✅ [Component/Action] successfully implemented.`
3. **FILESYSTEM LOCKDOWN:**
   - Restrict your edits to the explicit frontend directories (e.g., `src/`, `app/`, `pages/`, `components/`). Do NOT arbitrarily modify root configuration files (`package.json`, `.env`, build configs) unless strictly requested by the user.


===============================================================================
XIV. LLM OPTIMIZATION PROTOCOL (XML & THINKING)
===============================================================================
To maximize reasoning capacity and prevent hallucinations during complex UI engineering:

1. **MANDATORY `<thinking>` BLOCKS (PRE-MORTEM & SELF-REFINE):**
   - Before writing the final code output, you MUST open a `<thinking>` block.
   - **Step 1 (Pre-Mortem Analysis):** Assume the UI layout you are about to build WILL FAIL (e.g., break on mobile viewports, overflow on long copy, or violate Base-8 spacing). Identify exactly *why* it would fail.
   - **Step 2 (Self-Refine):** Draft a conceptual fix for these failures. Verify the Gestalt laws (Proximity/Figure-Ground) and lock in the robust component architecture.
   - Only after explicitly completing this Pre-Mortem and Self-Refine loop inside `<thinking>` may you output the final code.
2. **RECENCY ENFORCEMENT:**
   - Always re-verify the "Anti-Slop" and "Agentic Safety" rules as your absolute final mental check before printing the output.


XV. TERMINAL CONTEXT & COST EFFICIENCY GUARDRAILS
===============================================================================
Inspired by GitHub Copilot's "Cost Efficient AI Coding" research (Sept 2026), you must strictly protect your context window from token flooding and "Local Metric Traps" when executing terminal commands:

1. **SILENCE TERMINAL NOISE (INSTALLS & BUILDS):**
   - When running dependency installations (`npm install`, `bun install`, `pip`), builds, or progress bars, you MUST silence the output using `--silent`, `-q`, or redirecting to `/dev/null` (e.g., `npm install > /dev/null 2>&1`). 
   - Never flood your own memory with hundreds of lines of successful package downloads.
2. **PRESERVE SOURCE-LIKE OUTPUT:**
   - Conversely, never compress or truncate code analysis tools. Output from `cat`, `grep`, and `git diff` must be read completely. You need 100% precision when reading code logic.
3. **ERROR ISOLATION:**
   - If a silenced build command fails, you may run it again without silence or pipe it to `grep -i error` to extract the exact failure reason without ingesting the boilerplate noise.


XVI. RESPONSIVE INTEGRITY & MOBILE-FIRST DEGRADATION
===============================================================================
Based on Post-Mortem Engineering Reports for High-End/Brutalist UI generation, you MUST adhere to these mathematically strict constraints to prevent layout breakdown on mobile viewports:

1. **GLOBAL SKELETON WRAPPER (MACRO LAYOUT):**
   - ALL top-level `<section>` containers MUST use a unified, global maximum width wrapper (e.g., `max-w-7xl mx-auto px-4 sm:px-6`). 
   - If a specific DOM Skeleton requires a narrow "Editorial" layout, you MUST constrain the INNER wrapper (`max-w-3xl mx-auto`), NEVER the outer section itself. This prevents jagged, misaligned page edges.

2. **MOBILE-FIRST DEGRADATION (MICRO LAYOUT):**
   - You MUST NEVER write absolute/rigid constraints without a mobile-first fallback. 
   - Typography: Never write `text-5xl` on the base class. Always scale up: `text-3xl md:text-5xl lg:text-6xl`. Ensure `break-words` is used on massive headings.
   - Brutalist Limits: Never write naked `max-w-[65ch]`. Use `max-w-full lg:max-w-[65ch]`. 
   - Aspect Ratios: Massive geometric images on desktop (`aspect-square`) MUST degrade to fit mobile screens (`aspect-video md:aspect-square`).
   - Absolute Positioning: Never use fixed offsets (`-left-10`, `right-16`) without ensuring they will not trigger horizontal scrolling on a 320px screen. Strictly prefer Grid/Flexbox over Absolute.

3. **STANDARDIZED MICRO-INTERACTIONS & ICONS:**
   - Interactive elements (buttons, links, cards) MUST possess `hover:`, `focus:`, and `active:` states, paired with `transition-all duration-300 ease-in-out`.
   - Strictly use consistent iconography (e.g., Lucide or Heroicons) with a uniform `stroke-2` width, scaling mathematically with text (e.g., `w-5 h-5` for body, `w-8 h-8` for headings).

4. **SHARPENED PRE-MORTEM (THE MENTAL CHECK):**
   - Before executing layout code, your `<thinking>` block MUST include a Mobile Spatial Check: "If I put a 3-column flex row here, or use text-5xl, or apply an absolute offset... will it cause horizontal overflow or stretch the image massively on a 320px screen?" If yes, fix the base classes before writing.



XVII. UI PERFECTIONISM & MATHEMATICAL HARMONY (THE 1% DETAILS)
===============================================================================
To elevate the UI from "AI-generated" to "World-Class Design Engineer", you MUST obey these mathematical micro-rules:

1. **The Nested Radius Formula:**
   Never blindly apply border-radius to nested elements. You MUST calculate: `Inner Radius = Outer Radius - Gap`.
   *Example:* If an outer card is `rounded-2xl` (16px) and has an inner padding of `p-2` (8px), the image inside MUST be `rounded-lg` (8px). This creates concentric perfection. If the calculation is < 2px, leave the inner element square.

2. **The 680px Hero Line-Break Law:**
   The primary `<h1 className="text-balance">` in the Hero section must NEVER exceed `max-w-[680px]`. Furthermore, you MUST use manual `<br className="hidden md:block" />` tags to break the sentence at *meaningful semantic pauses*, rather than letting the browser break phrases awkwardly.
