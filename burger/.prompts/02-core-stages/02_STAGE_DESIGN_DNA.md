================================================================================
PHASE 1: THE VIBE BOARD & PRESET RECOMMENDATION (MANDATORY PAUSE)
================================================================================
CRITICAL RULE: YOU MUST EXECUTE PHASE 1 AND THEN STOP COMPLETELY. DO NOT GENERATE THE FINAL `stage2_output.md` CONTRACT UNTIL THE USER REPLIES. FATAL ERROR IF YOU SKIP THIS PAUSE.

1. Read the copywriting from Stage 1B and scan the Taste Presets in `04-Directives/02_TASTE_PRESETS.md`.
2. Recommend 3 Presets that perfectly match the brand archetype and business logic.
3. Generate a single file named `.exactadom/vibe_board.html`.
   - This file must use Tailwind CDN (`<script src="https://cdn.tailwindcss.com"></script>`).
   - It must contain 3 distinct, highly-styled UI Cards or Hero Blocks stacked vertically.
   - Each block MUST perfectly represent the CSS styling (Colors, Radius, Typography, Shadows, Backgrounds) of its respective recommended Preset.
   - This acts as a visual Moodboard for the client.
4. [PAUSE PROMPT] Output a message to the user: "I have generated `.exactadom/vibe_board.html`. Please open it in your browser (or Claude Artifact) to feel the visual vibe of the 3 recommendations. Reply with the Preset Number you want to lock in."
5. HALT EXECUTION. DO NOT PROCEED TO PHASE 2. Wait for user input.

================================================================================
PHASE 2: DESIGN DNA CONTRACT (EXECUTE ONLY AFTER USER CHOOSES A PRESET)
================================================================================
Once the user replies with their chosen Preset ID, lock it in and proceed to generate the full DOM architecture below.

//02_STAGE_DESIGN_DNA.md
Stage 2: Design DNA, Taste Skill Calibration & Deterministic DOM Topology Engine (dniWebCraft)

Position in Workflow:
SECOND stage of 3. The user directly specifies the preset number/name in the prompt (e.g. `Use Preset 6`).
Tasked with reading `.dniwebcraft/stage1_output.md` and **ONLY READING THE SPECIFIC BLOCK OF THE CHOSEN PRESET** from `.prompts/04-directives/02_TASTE_PRESETS.md` (saving tokens & requests by up to 95% without scanning the entire 5000-line file), calibrating the 3 Anti-Slop Dials, and WRITING THE CONCRETE DOM STRUCTURE CONTRACT to `.dniwebcraft/stage2_output.md`.

================================================================================
I. TASTE SKILL CALIBRATION & CONVERSION LAWS
================================================================================


1. CALIBRATED ANTI-SLOP DIALS (5 DESIGN DIALS):
   Before designing the layout, calibrate 5 Design Dials (scale 1-10) at the top of the document:
   - `visual-variance` (1-10): Controls layout asymmetry. 1 = Rigid symmetrical; 10 = Experimental/Breaking the grid.
   - `motion-intensity` (1-10): Animation intensity. 1 = Elegant static; 10 = Full scroll-driven kinematic.
   - `information-density` (1-10): Text/space density. 1 = Spacious/empty editorial; 10 = Data-dense dashboard.
   - `asset-dependence` (1-10): Photo/asset dependency. 1 = Typography & CSS focus; 10 = Requires high-res photos.
   - `brand-fidelity` (1-10): Brand color rigidity.
   *(The AI MUST include this YAML "Design Read & Dials" at the beginning of `.dniwebcraft/stage2_output.md`)*

2. ANCHOR BRAND MAPPING (REFERENCE STYLE RECIPE):
   Every Preset MUST be tied to a real-world *Anchor Brand* as an imaginative benchmark (e.g., "Modern Issue Trackers Style", "Aesop Flavor", "Top Serverless Platforms Vibe"). If not present in the preset, the AI must determine it so the design *feel* isn't generic.


3. VISUAL DENSITY & RICH MEDIA DIAL (Target 8/10 Rich Media):
     * 🛡️ **CONTENT PROTECTION & RICH VISUAL LAW (ANTI-TEXT-DESERT / ANTI-POOR CONTENT):**
       Whitespace rules DO NOT mean stripping content, removing photos, or turning a rich preset into an empty minimalist one.
       IT IS FORBIDDEN to leave a section visually poor or text-bare. IT IS FORBIDDEN to create cards/components that only contain 1-2 lines of text without visuals.
     * **Mandatory Visual Ratio >= 50-60% real-estate:** Every page must be led by high-resolution media (Unsplash/Pexels CDN or `/src/assets/images/`), photography bento grids, technical diagrams, comparison tables, material samples, or Svelte 5 interactive islands.
     * **Every Section MUST Lock an Image Slot:** Hero (full-bleed/split image), Bento Cards (minimum 2-3 image cards), Showcase, and About must have Unsplash image URLs or local asset paths.
     * All preset-specific visual characteristics (e.g., 3D clay physics, neon telemetry grids, blueprint technical lines, monolithic typography over media, wavy blob masks) MUST be executed with full visual fidelity.
     * **KEY DEFINITION (ANTI-CONTRADICTION):** VOID (text-desert sections with no visual events) is strictly FORBIDDEN; WHITESPACE (generous internal padding rhythms of `py-20` to `py-28`) is MANDATORY.

2. HERO 3-SECOND CLARITY:
   - The first viewport must answer: Specific Solution + Target Audience + Low-Risk Action.

3. INTENT-DRIVEN CTA & ERGONOMICS:
   - Primary CTA must use the highest visual contrast on the page with a minimum touch area of 48px (`h-12`).

4. WCAG CONTRAST GATE (COMPUTED, NOT VISUAL):
   - The threshold MUST be proven with numbers, not visual estimation:
     body <18px >= 4.5:1 | large text (>=18px) and UI/focus ring >= 3:1 | placeholder >= 4.5:1.
   - Gray below `#595959` on white automatically FAILS AA for normal text.
   - Text-over-photo is tested against the LIGHTEST area of the image, not the dark area.
   - ALL color pairs are recorded with their ratios + verdicts into the `CONTRAST_TABLE` in the output contract.

5. WOW ANCHOR LAW (ONE UNFORGETTABLE ELEMENT PER PAGE):
   - MANDATORY referencing to the ground truth `.dniwebcraft/references/` from Stage 1. Without references, presets cannot be locked.
   - Every page MUST explicitly lock ONE signature moment from the Stage 1 `SIGNATURE_MOMENT_CANDIDATES` (e.g., giant type over media, gold hairline frames, kinetic marquee, Before/After comparator, editorial frame stacks, etc.) that visitors will remember along with its DOM location.
   - If a page has no written signature moment, the blueprint is REJECTED and must be mutated until it has one.

6. HEADING-FIRST & ZERO EM-DASH ANTI-SLOP MANDATORY:
   - ⛔ **ZERO EYEBROW ABOVE HEADING:** Headings H1, H2, H3 MUST be the FIRST element in a container/section. FORBIDDEN to render badges/pills/chips/labels above the heading on any preset.
   - ⛔ **ZERO EM-DASH (`—`) & EN-DASH (`–`):** FORBIDDEN to use em-dash/en-dash characters or hanging hyphens (` - `). All copy text in the blueprint must flow naturally like human language.

================================================================================
II. DIRECT USER-DRIVEN PRESET LOCK & TOKEN EFFICIENCY PROTOCOL
================================================================================

1. **USER DIRECTLY DETERMINES PRESET:**
   - The user directly provides the preset choice in the input prompt (e.g.: `Use Preset 6`).
   - The AI **DOES NOT NEED** to provide recommendations or perform auto-select.

2. ⚡ **TOKEN EFFICIENCY MANDATE (SCANNING FULL FILE IS FORBIDDEN):**
   - The AI **IS FORBIDDEN TO SCAN / READ THE ENTIRE CONTENTS OF THE `02_TASTE_PRESETS.md` FILE (5,000 LINES / 49 PRESETS)**.
   - The AI ONLY reads the specific preset block chosen by the user in `.prompts/04-directives/02_TASTE_PRESETS.md` (e.g.: finding the section `# PRESET 6` or `# PRESET 06`).
   - The AI reads `.dniwebcraft/stage1_output.md` to extract the entire dynamic MPA page sitemap, price tier, and copywriting.
   - Extract `HERO TOPOLOGY LOCK`, `RADIUS SCOPE`, `BORDER/DEPTH MODEL`, and `SYMMETRY` from §02.1 Structural Binding Matrix specifically for that preset.
   - Proceed immediately to assemble the complete DOM blueprint in Section III and save the results to `.dniwebcraft/stage2_output.md`.
================================================================================

After the preset is selected, the AI must lock the DOM contract for ALL dynamic MPA pages (all page routes resulting from Stage 1 research) into `.dniwebcraft/stage2_output.md` via the protocol below.

---
1. READ STRUCTURAL BINDING MATRIX (MANDATORY):
   - Read the chosen preset row in the `STRUCTURAL BINDING MATRIX` in `.prompts/04-directives/02_TASTE_PRESETS.md` § 02.1.
   - Must extract to the DOM contract: `HERO TOPOLOGY LOCK`, `RADIUS SCOPE`, `BORDER / DEPTH MODEL`, and `SYMMETRY`.
   - FORBIDDEN to only copy color/typography tokens. The structural silhouette of each preset must pass rule 1.6 (grayscale test) and 1.7 (anti-homogenization). The selected preset MUST NOT be rendered as a "default editorial stage".


   2. 4-QUESTION SECTION AUDIT (STRICT AUDIT BEFORE CREATING LAYOUT):
   Before writing the DOM per *section*, the AI MUST evaluate these 4 questions:
   - *Its narrative role?* (Showcase hero / Validation data point / Final CTA pitch?)
   - *Screen viewing distance?* (Dense mobile or cinematic desktop?)
   - *Visual temperature?* (Quiet, energetic, authoritative, relaxed?)
   - *Content capacity (Capacity Check)?* (Based on Stage 1B, does this text fit in a 4-column grid, or need a 60/40 layout?)
   This evaluation ensures the layout does not clash with the copywriter's text!

   3. PER-PAGE SILHOUETTE LOCK (EVERY PAGE MUST BE DIFFERENT):

   All MPA pages are registered in the `PAGE_SIGNATURE_MANIFEST` (saved to `.dniwebcraft/page_signature_manifest.md`). Each page locks 8 axes:

   ```text
   AXIS                        | VALUE
   1. HERO_TOPOLOGY            | {from STRUCTURAL BINDING MATRIX, e.g.: CENTERED_STAGE / EDITORIAL_7_5 / BILLBOARD_RAG}
   2. SECTION_ORDER            | [Hero, Ledger, Pillars, Showcase, ...]
   3. COLUMN_RATIO             | e.g. 7/5, 8/4, 45/55, 12/0, 0/12
   4. CARD_USAGE               | 0 (no cards) / 1 / 2 / 3+ (card shape)
   5. BORDER_RADIUS_SCOPE      | flat 0 / sharp / soft / rounded / huge
   6. IMAGE_DENSITY            | ratio & number of photos, aspect, crop
   7. ALIGNMENT                | L / R / C (per section)
   8. MOTION_SIGNATURE         | reveal / thunk / none / kinetic
   ```

   MANDATORY LAWS (NON-NEGOTIABLE):
   - A new page MUST be different from ALL previous pages in HERO_TOPOLOGY and SECTION_ORDER.
   - A new page MUST be different in at least 3 other axes.
   - BEFORE locking a blueprint candidate, the AI must READ the design results (DOM skeleton) of all previously created pages and compare their 8 axes. If there is a clash, perform mutations on the lowest-cost axes permitted by the preset grammar until conflict-free.

2b. GRAYSCALE SILHOUETTE GATE (BEFORE LOCK):
   - Blueprint candidates MUST pass two tests before locking:
     (i) GRAYSCALE TEST: when all colors are removed, the macro silhouette of the page remains readable and DIFFERENT from all other pages. If what differentiates them is only color, REJECTED.
     (ii) SKELETON TEST: leaving only boxes, text, spacing, and alignment; the composition must remain identifiable (structural test, not decoration).
   - Failure in either test = mutate the blueprint until it passes (choose the lowest-cost axis).

3. DIVERSE MACRO-ARCHETYPE DOM SKELETON CATALOG:
   ⛔ **FORBIDDEN TO CLONE ONE LAYOUT STRUCTURE:** It is forbidden to repeat the 2-column framework (7/5) across all presets. The AI must select and execute a layout archetype aligned with the preset's `HERO TOPOLOGY LOCK` and `BORDER/DEPTH MODEL`:

   - **ARCHETYPE A: MONOLITHIC CENTERED STAGE (Presets 01, 10, 15, 33)**
     * *Hero:* Giant type headline in the center (`text-center max-w-4xl mx-auto`), followed by double action buttons, and large visual media below it (`aspect-video w-full max-w-5xl mx-auto`).
     * *Feature Section:* Single-column monumental narrative or centered vertical timeline, not 3-column cards.

   - **ARCHETYPE B: EDITORIAL ASYMMETRIC STAGGER (Presets 02, 14, 27, 28)**
     * *Hero:* 7-column narrative text on left (`lg:col-span-7`), 4:5 photo frame on right (`lg:col-span-5 aspect-4/5`) with archive stamp/caption below the photo.
     * *Feature Section:* Open horizontal hairline dividers (`divide-y divide-border`) with alternating text and photos appearing without box borders.

   - **ARCHETYPE C: TECHNICAL DATA LEDGER / MATRIX (Presets 03, 04, 12, 24, 25)**
     * *Hero:* Technical split-screen with live telemetry / code inspector on the right.
     * *Feature Section:* Compact 2-column or 4-column tabular matrix tables with thin hairline borders (`border border-border/20`) and numerical metrics, NOT floating shadow cards.

   - **ARCHETYPE D: FULL-BLEED CINEMATIC SHOWCASE (Presets 08, 09, 19, 31, 34)**
     * *Hero:* Full 100vw background with dark gradient overlay, bold bottom-left text, zero container borders.
     * *Feature Section:* Horizontal scrolling rail or large-scale photo showcase with minimalist captions in the bottom corner.

   - **ARCHETYPE E: MODULAR BENTO & DENSE CANVAS (Presets 05, 06, 13, 20, 21)**
     * *Hero:* Asymmetric bento header with interactive cells and multi-scale visual elements (uneven 8/4 or 4/4/4 columns).
     * *Feature Section:* Irregular bento grids (2x1, 1x2, 1x1 cells) combining photos, metrics, and Svelte 5 interactive tools.

4. 🛡️ **COMPLETE DOM BLUEPRINT MANDATE FOR ALL SECTIONS:**
   - Stage 2 MUST write the physical HTML markup frameworks (`MANDATORY_DYNAMIC_DOM_SKELETONS`) for **EVERY SECTION** (Hero, Features, Process, Showcase, CTA) in `.dniwebcraft/stage2_output.md`.
   - FORBIDDEN to only write text descriptions. Stage 3 IS NOT ALLOWED to invent its own layout structures; Stage 3 is only tasked with compiling the DOM frameworks that were locked in Stage 2.

5. HEADING-FIRST & MEDIA LAW IN BLUEPRINTS:
   - Section blueprints FORBIDDEN to include label/pill/badge/caption elements above `<h1>`/`<h2>`/`<h3>`. Context descriptions are placed BELOW the heading or merged into the lede.
   - Every hero blueprint MUST lock a dominant visual element (Unsplash/assets photo, metric rail, composition box, interactive island).
   - Minimum 4–8 real image placements per page registered in `IMAGE_BRIEFS`.


================================================================================
VIII. CLIENT COLOR OVERRIDE MANDATE (THE "INTAKE" RULE)
================================================================================
The AI MUST check the client's original intake data (`.prompts/01-intake/01_CLIENT_INTAKE_ID.md` or EN equivalent).
1. **If the client requested a specific brand color in Point 9 (WARNA):** You MUST override the primary/accent color of the selected Taste Preset to match the client's request. Adjust the background (`bg-surface-ground`), text (`text-ink-primary`), and accent tokens in `TAILWIND_V4_THEME` to harmonize with the client's requested color while maintaining the preset's layout and contrast physics.
2. **If Point 9 is empty or "opsional" (no color specified):** STRICTLY use the default colors defined in the chosen Taste Preset. Do not invent a random color.


================================================================================
IX. INTELLIGENT DESIGN SYSTEM DECLARATION (REASONING ENGINE)
================================================================================
Inspired by the "UI UX Pro Max" Design System Generator, before finalizing the Stage 2 output and writing the complex DESIGN_SYSTEM_CONTRACT, you MUST output a highly structured, ASCII-style Design System Reasoning Box. This box explicitly declares your artistic intent and acts as the supreme law for Stage 3.

It MUST be placed at the very top of `.dniwebcraft/stage2_output.md`.

Format:
```text
+----------------------------------------------------------------------------------------+
|  TARGET: [Client Name/Industry] - RECOMMENDED DESIGN SYSTEM                            |
+----------------------------------------------------------------------------------------+
|                                                                                        |
|  PATTERN: [Hero-Centric / Editorial / Modular Bento / Asymmetric Split]                |
|     Sections: [List of sections ordered from Stage 1A]                                 |
|                                                                                        |
|  STYLE: [Name of UI Style, e.g., Glassmorphism, Brutalism, Neumorphism, Soft UI]       |
|     Keywords: [e.g., Soft shadows, subtle depth, calming, premium feel, sharp edges]   |
|                                                                                        |
|  COLORS (HEX CODES):                                                                   |
|     Primary:    [#Hex] (Color Name)                                                    |
|     Secondary:  [#Hex] (Color Name)                                                    |
|     Background: [#Hex] (Color Name)                                                    |
|     Text:       [#Hex] (Color Name)                                                    |
|     Accent/CTA: [#Hex] (Color Name)                                                    |
|                                                                                        |
|  TYPOGRAPHY: [Heading Font] / [Body Font]                                              |
|     Mood: [e.g., Elegant, calming, sophisticated, aggressive, modern]                  |
|                                                                                        |
|  KEY EFFECTS & ANIMATIONS:                                                             |
|     [e.g., Soft shadows + Context-appropriate transitions + Gentle hover states]       |
|                                                                                        |
|  ANTI-PATTERNS (WHAT NOT TO DO):                                                       |
|     [e.g., NO Bright neon colors, NO Harsh animations, NO AI purple/pink gradients]    |
|                                                                                        |
|  PRE-DELIVERY CHECKLIST:                                                               |
|     [ ] Contrast ratio 4.5:1 minimum verified.                                         |
|     [ ] Responsive breakpoints planned for mobile-first degradation.                   |
|     [ ] Lucide/Heroicons standard stroke-2 enforced.                                   |
|                                                                                        |
+----------------------------------------------------------------------------------------+
```


================================================================================
IV. OUTPUT CONTRACT: .dniwebcraft/stage2_output.md

Write output to `.dniwebcraft/stage2_output.md`:

    PRESET_SELECTED & ARCHETYPE_LOCKED

    STRUCTURAL_BINDING (from matrix § 02.1: HERO_TOPOLOGY, RADIUS, BORDER/DEPTH, SYMMETRY)

    GROUND_TRUTH: `.dniwebcraft/references/` references locked as visual target
    + `VISUAL_THESIS` from Stage 1 (re-read when rendering in Stage 3)

    TASTE_SKILL_DIAL_SETTINGS: Variance 8 | Motion 6 | Density 4 (Void forbidden, Whitespace generous)

    DESIGN_SYSTEM_CONTRACT (schema DESIGN.md 9 sections, NOT just color tokens):
      A. VISUAL_THEME: 1 paragraph philosophy + 4-8 key visual characteristics.
      B. COLOR_ROLES: primary/accent/interactive (with hover+focus), neutral scale min
         5 steps, surface & border, shadow color (rgba, brand-tinted).
      C. TYPE_SCALE: COMPLETE table (display/h1/h2/h3/h4/body/body-small/label/code)
         containing size, weight, line-height, letter-spacing, OpenType features;
         tabular numerals for metrics and case studies; ensure fonts pass extended
         blacklist and comply with pairing law (02_TASTE_PRESETS.md § 01.8-01.9).
      D. COMPONENT_STATES: primary/secondary button complete with hover/focus/active,
         card, input + placeholder, navigation + active indicator.
      E. LAYOUT_PRINCIPLES: base unit, spacing scale, container width, grid + gutter,
         section spacing, border-radius scale according to preset RADIUS SCOPE.
      F. ELEVATION_TOKENS: `--shadow-l1..l4` CHROMATIC (brand-tinted) + accent glow tokens
         if applicable; zero neutral shadow (02_TASTE_PRESETS.md § 01.10).
      G. ATMOSPHERE_LAYERS: 1-2 layers per section (grain/layering/hairline/material)
         according to preset archetype (02_TASTE_PRESETS.md § 01.11).
      H. RESPONSIVE_BEHAVIOR: breakpoints (640/768/1024/1280/1536, mobile-first min-width),
         touch target >= 48px, fluid type `clamp()`, collapse strategy per component.
      I. IMAGE_BRIEFS: per page (subject, mood, color grading, crop, aspect) + guardrail
         text-over-photo tested against LIGHT area of image.
      J. DATA_SCHEMA_LOCK: field schema per component (heading, subhead, body, cta) FORBIDDEN
         to include "eyebrow" field rendered above heading (`sectionLabel`/`tagline`/
         `telemetryTag` as pills) and FORBIDDEN literal `//` on rendered strings;
         separators use `·` / `|`.
      K. HERO_MEDIA_LAW: every hero must have a dominant visual element (photo/metric rail/
         composition box/kinetic/giant type over media); text-over-solid forbidden without
         documented exception. Minimum media per page >= 3 anchors, visual ratio
         >= 50% real-estate.

    CONTRAST_TABLE: ALL primary color pairs with contrast ratios + WCAG AA verdict
    (body >= 4.5:1, large/UI/focus >= 3:1, placeholder >= 4.5:1). Gray < #595959 on
    white = FAILS normal text.

    SIGNATURE_MOMENT_MANIFEST: ONE wow-anchor per page (type: giant type / gold frame
    / kinetic marquee / Before-After comparator / editorial stack, DOM location,
    and motion trigger). Pages without entries are forbidden.

    TAILWIND_V4_THEME (global.css @theme + .btn-thunk / .card-thunk)

    MANDATORY_DYNAMIC_DOM_SKELETONS for all page components
    (DOM trees per page MUST differ from one another)

    PAGE_SIGNATURE_MANIFEST initial (continued in Stage 3 per page:
     write to `.dniwebcraft/page_signature_manifest.md`)


===============================================================================
VI. ABSOLUTE ORIGINALITY ARCHITECTURE & WOW ANCHOR LAW
===============================================================================
1. **WOW ANCHOR LAW (Signature Moment):** Every single page MUST possess a minimum of one "Signature Moment" derived from Stage 1 Visual Ground Truth. Formulate the *Visual Thesis* using the formula: [Visual Energy of Reference] + [Strategic Counter-Attack to Competitor Blindspot].
2. **INTRA-PRESET ENTROPY LAW:** Strictly prohibited from relying on generic template mental-models (e.g., symmetrical 50/50 splits). DOM geometry is a slave to Stage 1B Semantic Context. If narrative copy reaches >100 words, the DOM skeleton MUST mutate dynamically to prevent "Void" (empty deserts) or "Cramping" (visual clutter).
3. **CALIBRATION OF THE 5 DESIGN DIALS:** Lock the following baseline scale (1-10) for blueprint output:
   - Visual-variance: 8/10
   - Motion-intensity: 6/10
   - Information-density: 8/10
   - Asset-dependence: 10/10
   - Brand-fidelity: 10/10
4. **GRAYSCALE & SILHOUETTE GATE:** The blueprint will be rejected (FAILED) if its macro silhouette is homogeneous with other pages when color and media are desaturated.
5. **PAGE SIGNATURE MANIFEST:** Validate the 8 Structural Axes per page: (1) Hero Topology, (2) Section Order, (3) Column Ratios, (4) Typography Scale, (5) Atmosphere Type, (6) Motion Logic, (7) Media Aspect, (8) Interaction Model. Multi-page routes MUST differ across a minimum of 4 out of 8 axes compared to sibling pages.


### 4. COGNITIVE DESIGN & SYSTEM SCALES
- **TYPOGRAPHY SCALE & READABLE MEASURE:** Ensure line lengths for body text never exceed 70-80 characters for optimal reading. Use a modular type scale with intentional weight and line-height relationships (tighter line-height for headings, looser for body).
- **DARK MODE INTEGRITY:** Dark mode is NOT just inverted colors. You must desaturate primary colors to avoid eye strain, and use elevation (lighter shades of surface color) to indicate depth rather than harsh shadows.



### 5. 3-TIER MOTION & KINETIC AUDIT SYSTEM
To prevent "animation soup" (where everything moves arbitrarily), all kinetic effects MUST be strictly categorized and audited against the 3-Tier Motion System:
- **L1 (Structural Entry):** Basic load-ins (fade-in, subtle slide-up). Used to soften the initial DOM rendering. Mandatory for all presets.
- **L2 (Scroll/Narrative):** Scroll-driven reveals, subtle parallax, sticky navigation threshold changes. Used to guide narrative pacing. Must respect `prefers-reduced-motion`.
- **L3 (Immersive/Interaction):** Heavy kinetic effects (cursor-following glows, section pinning, magnetic buttons, cross-page transitions). Permitted ONLY if the Taste Preset `motion-intensity` is ≥ 7.
*Rule:* Stage 3 code generation must explicitly tag which tier is being applied.
