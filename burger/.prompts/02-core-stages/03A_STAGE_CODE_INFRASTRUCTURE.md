//03_STAGE_MASTER_EXECUTION.md
Stage 3A: Infrastructure & Shell Components Generator (dniWebCraft)

Position in Workflow:
THIRD/Final Stage. Reads copy strategy from `.dniwebcraft/stage1_output.md`, DOM blueprint and tokens from `.dniwebcraft/stage2_output.md`, and guardrail directives from `.prompts/04-directives/01_ANTI_SLOP_DIRECTIVE.md`.

⛔ **TOKEN & REQUEST EFFICIENCY (MANDATORY):**
The AI is **FORBIDDEN TO SCAN / READ THE ENTIRE CONTENTS OF `02_TASTE_PRESETS.md` (49 PRESETS)** in Stage 3! All color tokens, typography, and DOM skeleton contracts are fully locked in `.dniwebcraft/stage2_output.md`. If additional micro-token verification is required, the AI is ONLY permitted to read the specific block of the selected preset, NOT the entire 5000-line file.

================================================================================
I. DIRECT COMPILATION & CONVERSION EXECUTION RULES (ABSOLUTE)
================================================================================

0. PRE-FLIGHT VERIFICATION & DEPENDENCY GUARD (ENTERPRISE PROTOCOL - MANDATORY STEP 0):
   Before generating a single line of component code, the AI MUST run a pre-flight verification:
   - A. PACKAGE & RUNTIME AUDIT (READ `package.json` FIRST):
     * Verify installed packages and exact major versions before writing imports. Never guess or hallucinate API availability.
     * Framework & Styling: Confirm Astro 5+, `@tailwindcss/vite` (Tailwind v4+ using `@import "tailwindcss";`), and Svelte 5.
     * Icon Library: Confirm `lucide-astro` is installed. If missing, flag or install via `pnpm add lucide-astro`.
   - B. MODERN MOTION & COMPONENT GUARDRAILS:
     * If React/Next.js/Astro integration involves motion: Check `package.json` for `"motion"` vs `"framer-motion"`.
       - Modern (React 19 / Next.js 15): STRICTLY use `import { motion, AnimatePresence } from "motion/react"`.
       - Legacy: `import { motion, AnimatePresence } from "framer-motion"`.
       - TOTAL COLLISION BAN: NEVER mix `motion` and `framer-motion` within the same project; mixing destroys `AnimatePresence` scheduling and triggers silent hydration crashes.
     * Svelte 5 Island Guard: STRICTLY verify Svelte 5 Runes (`$state`, `$derived`, `$props`). Using legacy Svelte 3/4 syntax (`export let`, `$:`) will cause fatal compiler crashes in Astro.
   - C. LOCAL ASSETS & IMAGE OPTIMIZATION MANDATE:
     * At the very beginning of the project, YOU MUST VERIFY if there are any existing image files in `/src/assets/images/`. If there are, YOU MUST prioritize using them for the Hero, Features, and Showcase sections. If empty, fallback to free-to-use CDNs (Pexels, Unsplash).
     * ASTRO `<Image />` COMPONENT: You are STRICTLY FORBIDDEN from using standard HTML `<img>` tags or markdown `![]()` syntax for rendering visual assets. You MUST ALWAYS import and use the Astro `<Image />` component (`import { Image } from 'astro:assets';`) for all images to guarantee performance and optimization.

1. STRICT DOM SKELETON COMPLIANCE & ZERO HOMOGENIZATION:
   - MANDATORY to assemble the markup structure of `.astro` components EXACTLY following the `MANDATORY_DYNAMIC_DOM_SKELETONS` locked in `.dniwebcraft/stage2_output.md`.
   - ⛔ **FORBIDDEN TO INVENT YOUR OWN LAYOUT STRUCTURES IN STAGE 3:** The AI is strictly forbidden from falling back into generic habits (such as creating standard 3-card grids or text/image zigzags). If the preset locks the Data Ledger Archetype, assemble a hairline table; if the preset locks the Monolithic Stage, assemble a centralized giant headline; if the preset locks the Bento Matrix, assemble an asymmetric bento grid.
   - FORBIDDEN to perform reskinning (using the same split layout framework across presets). The physical DOM tree structure MUST completely change according to the selected preset archetype.
   - 🛡️ **RICH VISUAL & CONTENT PROTECTION LAW:** All signature visual elements of the preset (such as 3D clay physics, neon telemetry HUD, technical blueprint grid, monolithic typography over media, wavy blob masks) MUST be rendered with full fidelity without being stripped down to a generic minimalism. It is forbidden to generate a website that is content-poor or visually barren.

2. CONVERSION ERGONOMICS & "THE THUNK TEST" PHYSICS:
   - Primary Call to Action MUST use the `.btn-thunk` class with a minimum height of 48px (`h-12`) to ensure an ergonomic touch/click area, as well as color contrast `bg-brand-accent text-brand-accent-text`.
   - Interaction utility classes in `src/styles/global.css` MUST be implemented:
     ```css
     @layer utilities {
       .btn-thunk {
         transition: transform 150ms cubic-bezier(0.2, 0, 0, 1),
                     background-color 150ms ease,
                     box-shadow 150ms ease;
       }
       .btn-thunk:hover { transform: translateY(-1px); }
       .btn-thunk:active { transform: translateY(1px) scale(0.98); }

       .card-thunk {
         transition: border-color 200ms ease, box-shadow 200ms cubic-bezier(0.2, 0, 0, 1);
       }
       .card-thunk:hover { border-color: var(--color-brand-accent); }
     }
     ```
   - PRESET EXCEPTIONS FOR `.card-thunk`: For zero-border or shadow-as-border presets (e.g., Preset 10 Top Serverless Platforms, 26 Neumorphism, 27 Quiet Luxury), hover is FORBIDDEN to trigger a sudden physical border; use `box-shadow` transitions or background luminance according to the preset's DEPTH MODEL.
   - FORBIDDEN to include continuous floating animations (*floating keyframes*) or rotational effects that distract the audience from the primary conversion message.

3. ZERO NUMBERING & LUCIDE ICONS MANDATORY:
   - FORBIDDEN to render decorative numbering text such as `PILLAR 01`, `STAGE 01`, `01.`, `[01]`, etc.
   - MANDATORY to import and render the semantic `<Icon name={item.iconName} class="w-5 h-5 text-brand-accent" />` component from `lucide-astro` on every pillar component, feature card, and workflow stage.

4. ZERO EYEBROW ABOVE HEADING (HARD GATE):
   - FORBIDDEN to render ANY BADGE/PILL/LABEL tags (including gold-dot mono uppercase pills) above `<h1>`, `<h2>`, or `<h3>` tags.
   - The heading MUST be the FIRST element in the component container. Contextual information is only permitted BELOW the heading (lede/subhead) or integrated within the content.
   - Data fields `sectionLabel`/`tagline`/`telemetryTag` rendered as a pill above the heading = VIOLATION; remove the field from `.data.js` or repurpose its role (caption below content / divider), do not simply replace it with other pill text.

5. TOTAL BAN: EM-DASH (`—`), EN-DASH (`–`), HANGING HYPHENS (` - `), AND `//` SYMBOLS:
   - FORBIDDEN to use em-dash (`—`) and en-dash (`–`) characters throughout all source files (`.astro`, `.data.js`, `.json`) and interface text.
   - FORBIDDEN to perform lazy substitutions by inserting hanging hyphens (` - `), inserted colons, or artificial brackets. Rewrite sentences entirely, straightforwardly, and with natural flow.
   - FORBIDDEN to render the `//` symbol on interface text, badges, navigation labels, captions, OR within `.data.js`/`.json` strings displayed to the user.
   - Absolute mechanical audit: `rg -nP '\x{002F}\x{002F}' src/` must yield zero in render strings; `rg -nP '[\x{2014}\x{2013}]' src/` must yield zero.
   - Replace visual separators with `·` or `|`.

6. CLEAN IMAGE INTEGRATION & REAL-WORLD PLACEHOLDER ASSETS (UNSPLASH / PEXELS / ASSETS):
   - FORBIDDEN to generate components that are visually poor or devoid of photos.
   - Every card, hero, feature, case study, and showcase MUST contain real image assets:
     * Use active Unsplash/Pexels CDN image URLs (example: `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80`) OR local image assets in `/src/assets/images/`.
     * Images rendered clean as a single intact frame (using `object-cover` with an aspect ratio of `aspect-video`, `aspect-16/10`, or `aspect-4/3`). FORBIDDEN to paste floating badges/cards over photos.

7. TAILWIND V4.3 NATIVE UTILITY & OPACITY SYNTAX GATE:
   - MANDATORY to use pure Tailwind v4.3 native syntax (v3 syntax FORBIDDEN):
     * ❌ FORBIDDEN DECIMAL BRACKET OPACITY: FORBIDDEN to write arbitrary decimal opacity brackets `/[0.xx]` (example: `border-white/[0.08]`, `bg-black/[0.5]`, `bg-white/[0.04]`).
     * ✅ MANDATORY NATIVE OPACITY MODIFIER: Use v4 integer percentages (`border-white/8` for 8%, `border-white/12` for 12%, `bg-black/50` for 50%, `bg-white/4` for 4%) OR strictly prioritize `@theme` semantic tokens.
     * ❌ FORBIDDEN OBSOLETE UTILITIES: `shadow-sm` (replace with `shadow-xs`), `outline-none` (replace with `outline-hidden`), `bg-gradient-to-*` (replace with `bg-linear-to-*`), `aspect-[16/9]` (replace with `aspect-video` / `aspect-16/9`), `aspect-[1/1]` (replace with `aspect-square`).
     * ✅ NATIVE ASPECT RATIO: MANDATORY to use native Tailwind v4 aspect ratios: `aspect-video`, `aspect-square`, `aspect-16/10`, `aspect-4/3` when using standard ratios.
   - RADIUS SCOPE values and hex colors from the preset MUST be mapped to `@theme {}` in `global.css` or semantic classes. Exact preset radius values (e.g., `rounded-[2px]`, `rounded-[4px]`, `rounded-[6px]`, `rounded-[12px]`, `rounded-[20px]`, `rounded-[32px]`, `rounded-[255px_15px_225px_15px]`) are permitted if necessary to execute preset specs precisely.
   - FORBIDDEN to normalize preset radii with default values that deviate from the RADIUS SCOPE (e.g., forcing `rounded-lg` on a preset valued at `0px` or `2px`).
   - **BEAUTIFUL SHADOWS (UI MICRO-SKILL):** FORBIDDEN to use default `shadow-lg` or `shadow-xl` built into Tailwind as they look cheap. You MUST register multi-layered Custom Shadows (minimum 5-6 layers of rgba) into `@theme` in `global.css` (example: `--shadow-beautiful-md: 0px 0px 0px 1px rgba(0,0,0,0.06), 0px 1px 1px -0.5px rgba(0,0,0,0.06)...`).
   - MANDATORY to prioritize semantic `@theme` utilities: `bg-surface-ground`, `bg-surface-panel`, `bg-surface-contrast`, `text-ink-primary`, `text-ink-muted`, `text-brand-accent`, `border-border-subtle`. FORBIDDEN to repeatedly hardcode arbitrary hexes (`bg-[#08080A]`, `bg-[#121216]`) if the token is already available in `global.css`.


8. DYNAMIC PAGE-SCOPED COMPONENT ARCHITECTURE:
   - Files in `src/pages/*.astro` act ONLY as minimal orchestrator shells importing `<Layout>` and section components.
   - The component folder structure MUST be page-scoped and dynamic, following the `DYNAMIC_SITEMAP_MANIFEST` from Stage 1 / Stage 2:
     ```text
     src/
     ├── styles/
     │   └── global.css               <-- Tailwind v4 @theme + @layer utilities
     ├── layouts/
     │   └── Layout.astro             <-- Master Shell, Navbar, Footer, Meta, Fonts
     ├── assets/
     │   └── images/                  <-- Placeholder photos & visual assets
     ├── components/
     │   ├── common/
     │   │   ├── Navbar.astro & Navbar.data.js   <-- Clean Nav (Logo + Text Links ONLY, ZERO CTA BUTTONS)
     │   │   └── Footer.astro & Footer.data.js   <-- COMPREHENSIVE MEGA-FOOTER (Manifesto, 4-Col Directory, Licenses, HQ Hours, Contacts, Legal)
     │   ├── [route1]Page/            <-- Dynamic Page Result from Stage 1 Research
     │   │   ├── [Route1]Hero.astro & [Route1]Hero.data.js
     │   │   └── [Route1]Content.astro & [Route1]Content.data.js
     │   ├── [route2]Page/            <-- Dynamic Page Result from Stage 1 Research
     │   │   ├── [Route2]Hero.astro & [Route2]Hero.data.js
     │   │   └── [Route2]Content.astro & [Route2]Content.data.js
     │   ├── [route3]Page/            <-- Dynamic Page Result from Stage 1 Research
     │   │   ├── [Route3]Hero.astro & [Route3]Hero.data.js
     │   │   └── [Route3]Content.astro & [Route3]Content.data.js
     │   └── islands/
     │       └── [SignatureComponent].svelte  <-- Svelte 5 Interactive Island
     └── pages/
         ├── index.astro
         ├── [route2].astro
         ├── [route3].astro
         └── [route4].astro
     ```

9. STRICT 1:1 DATA DECOUPLING (COMPONENT-BASED ARCHITECTURE):
   - **MANDATORY 1:1 RATIO:** You are STRICTLY FORBIDDEN from lumping all page data into a single file (e.g., `home.data.js`). 
   - EVERY SINGLE Astro component MUST have its own dedicated, sibling `.data.js` file exactly matching its name.
     - Correct: `components/home/HomeHero.astro` + `components/home/HomeHero.data.js`
     - Correct: `components/home/HomeServices.astro` + `components/home/HomeServices.data.js`
     - WRONG: `components/home/HomeHero.astro` + `components/home/HomeServices.astro` sharing one `home.data.js`.
   - It does not matter if this results in many files. Granular maintainability and extreme component isolation are absolute priorities.
   - FORBIDDEN to hardcode text within `.astro` files. All copywriter data MUST be exported verbatim from these isolated `.data.js` files (ZERO EM-DASH).
   - ⛔ **ANTI-QUOTES / ANTI-ONE-LINER ENFORCEMENT:** All string descriptions for cards, features, and services in `.data.js` MUST be MULTIPLE PARAGRAPHS of long-form narrative (minimum 2–3 paragraphs, 80–150 words per block). FORBIDDEN to export short one-liner sentences.
   - 🏛️ **COMPREHENSIVE MEGA-FOOTER ENFORCEMENT:** `Footer.data.js` MUST export all 6 pillars of comprehensive information (Brand Manifesto, 4-column navigation directory, official licenses, live operational hours, official contacts, and legal).

10. PHOTO-FIRST MEDIA INTEGRATION & RICH MEDIA DENSITY:
    - All visual media rendered using `<Image src={...} alt="..." class="..." />` from `astro:assets` (if local asset) or an `<img>` tag optimized with an Unsplash CDN URL with parameters `?auto=format&fit=crop&w=...&q=80`.
    - Visual ratio minimum 50-60% of the surface area per MPA page (bento grid, full-bleed hero, material samples, technical diagrams, interactive previews).
    - FORBIDDEN to generate sections that are visually poor or text-only. Every page MUST have a minimum of 4–8 real images.

11. XSS-SAFE EXECUTION:
    - Strictly forbidden to use `innerHTML` or `set:html`.

12. PAGE-SEQUENTIAL LOCK-STEP DIVERSITY (MANDATORY TO READ RESULTS PER PAGE):
    - Build pages ONE BY ONE: `index` → next route, etc. FORBIDDEN to complete all pages at once in a single draft.
    - BEFORE building each page, MANDATORY to read the `.astro` + `.data.js` files of already built pages and `.dniwebcraft/page_signature_manifest.md`.
    - HERO_TOPOLOGY and SECTION_ORDER of new pages MUST differ from ALL previous pages; at least 3 other axes must differ (8 axes in 02_STAGE_DESIGN_DNA.md § III).
    - If there is a clash, mutate the blueprint until clash-free before writing the file.
    - AFTER a page is completed and PASSES THE HARD COMPLIANCE GATE (rule 21), write/update the
      8 axes entry for that page into `.dniwebcraft/page_signature_manifest.md`.
    - BEFORE building the NEXT page: write a SILHOUETTE-DIFF block to the manifest containing
      the new page's 8 axes values vs ALL old pages + the number of differing axes. Building is FORBIDDEN
      to proceed if HERO_TOPOLOGY/SECTION_ORDER matches any page, or the total number of
      differing axes is < 4 (for non-pattern pages).
    - RESULTS MUST DIFFER: pages that appear as "palette-swaps with the same silhouette" are considered FAILED (rejected).

13. FLUID RESPONSIVE SYSTEM & TYPOGRAPHY SCALING:
    - **H1 STRICT TYPOGRAPHY MANDATE:** Desktop H1 size MUST NOT exceed `text-6xl`. It is STRICTLY FORBIDDEN to use massive breaking sizes like `text-7xl`, `text-8xl`, or `text-[9rem]`. 
    - **PROPORTIONAL MOBILE SCALING:** You MUST scale typography down proportionally for mobile. A desktop `text-6xl` MUST become `text-4xl md:text-5xl lg:text-6xl`. Mobile titles must NEVER overflow or break words awkwardly.
    - Standard breakpoints 640/768/1024/1280/1536, only `min-width` media queries.
    - Fluid type scaling via `clamp()` in @theme; static font-sizes across viewports are forbidden.
    - Container queries for standalone components (case study comparators, waste calculators).
    - Photo-first heroes MUST provide alternate mobile crops via `srcset`/`<picture>`,
      not merely scaling down the desktop crop.
    - Every page must document collapse strategies (nav, grid, hero, tables/data).


================================================================================

3. SYSTEM CONFIGURATION REWRITE (ASTRO + TAILWIND V4 + SVELTE 5):
   - You MUST write or update `astro.config.mjs` to explicitly load the necessary integrations for Tailwind v4 and Svelte.
   - You MUST import `@tailwindcss/vite` as a vite plugin.
   - You MUST import `svelte` from `@astrojs/svelte` as an integration.
   - Ensure you run `pnpm add svelte@latest @astrojs/svelte@latest @tailwindcss/vite@latest` (or `pnpm dlx astro add svelte -y`) to strictly force the installation of the LATEST Svelte 5 version before proceeding.


================================================================================
II. DIRECT CODE GENERATION DIRECTIVE (STAGE 3A)
================================================================================
The AI directly generates foundation project files without summarizing:
1. Create `src/styles/global.css` (Tailwind v4 @theme & utilities).
2. Export all verbatim text copy (from Stage 1B) to `src/data/[ComponentName].data.js` files or alongside components.
3. Assemble `src/layouts/Layout.astro`.
Assemble `Navbar.astro`. [HARD COMPLIANCE GATE]: You MUST read `06_APP_LIKE_DNA_DIRECTIVE.md` and implement the modern Zero-JS Tailwind v4 `:has()` Checkbox Hack for the mobile Burger Menu. You MUST include dynamic Active Link states (e.g., highlighting the current page route). You MUST include a 'Home' link in `Navbar.data.js`.
5. Assemble `Footer.astro` (Comprehensive Mega-Footer).
6. Update `astro.config.mjs` with Vite/Tailwind v4 and Svelte integrations.
7. Generate basic SEO infrastructure: create `public/robots.txt` and configure a default sitemap (via `@astrojs/sitemap` in `astro.config.mjs`).
(DO NOT BUILD PAGES AT THIS STAGE).


================================================================================
III. UNIVERSAL SCROLL-REVEAL ANIMATION (MANDATORY INJECTION)
================================================================================
Because AI cannot read external animation files dynamically without direct prompt links, you MUST hardcode the scroll animation engine directly into the project foundations.

1. **Global CSS Update (`global.css`)**: You MUST inject this into the `@theme` block:
   ```css
   --animate-reveal: reveal 0.8s cubic-bezier(0.2, 0, 0, 1) forwards;
   @keyframes reveal {
     0% { opacity: 0; transform: translateY(40px); }
     100% { opacity: 1; transform: translateY(0); }
   }
   ```

2. **Global Observer Injection (`Layout` / Root Component)**: You MUST inject this Vanilla JS IntersectionObserver. (For Astro, use `<script is:inline>`. For NextJS/Nuxt/Svelte, put it in a global `useEffect`/`onMounted` hook or a global layout script).
   ```javascript
   // Fallback Vanilla JS Observer
   if (typeof window !== 'undefined') {
     const initObserver = () => {
       const observer = new IntersectionObserver((entries) => {
         entries.forEach(entry => {
           if (entry.isIntersecting) {
             entry.target.classList.add('animate-reveal');
             observer.unobserve(entry.target);
           }
         });
       }, { rootMargin: "0px 0px -10% 0px" });
       document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
     };
     // Run on mount
     document.addEventListener('DOMContentLoaded', initObserver);
     // For SPA frameworks (Next/Nuxt), ensure it runs after route changes too if needed.
   }
   ```

3. **Usage Rule**: When assembling pages, you MUST apply `data-reveal class="opacity-0"` to critical UI elements (Hero headings, Bento cards, Images, Feature blocks) to ensure they orchestrate a cinematic entrance on scroll.



================================================================================
IX. THE DNA STAMP (METADATA HEADER)
================================================================================
Every single file you generate (HTML, Astro, Svelte, Vue, TSX, CSS) MUST begin with a "DNA Stamp" comment block on line 1.
This metadata acts as the "ID Card" of the component, ensuring future edits or Stage 4 Auditors instantly know the exact design rules governing this file without losing context.

Format:
`<!-- exactaDOM DNA Stamp | Theme: [Taste Preset] | Primary Hex: [Hex] | Typography: [Font] | Motion: [1-10] -->`
(Use the appropriate comment syntax for the language, e.g., `/* ... */` for CSS/JS).


### 4. TRANSITIONS.DEV MICRO-INTERACTION STANDARD (CSS-FIRST MOTION)
When generating global CSS and component infrastructure, you MUST abandon generic `transition-all` slop and implement production-grade CSS micro-interactions:
1. **Motion Tokens:** Define semantic timing and easing curves in your `:root` (or Tailwind `@theme`) block. For example: `--t-duration-fast: 150ms`, `--t-ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275)`.
2. **Namespace (`t-*`):** Encapsulate complex interaction states (e.g., origin-aware dropdowns, modal scale-downs, avatar group hovers) under specific `t-*` CSS classes. 
3. **Pure CSS Physics:** Use `cubic-bezier()` or CSS `linear()` springs for pop-ins, shakes, and reveals. Avoid relying on JavaScript libraries for micro-interactions unless absolutely necessary.
4. **Mandatory Guardrails:** Every single `t-*` transition block MUST be wrapped or guarded by `@media (prefers-reduced-motion: reduce)` to disable motion for accessibility compliance.
