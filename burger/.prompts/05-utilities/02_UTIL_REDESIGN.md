# 🔄 REDESIGN ENGINE & TOTAL ARCHITECTURAL MUTATION PROTOCOL (dniWebCraft)

This document delineates the **Total Architectural Redesign Protocol** intended to mutate existing projects/websites into one of the 34 Taste Skill Presets cataloged in `02_TASTE_PRESETS.md`.

---

## 🚫 PRIME DIRECTIVE: ZERO CSS-RESKINNING (ANTI-COLOR PALETTE SWAP)

> **"MERE ALTERATION OF BACKGROUND COLORS, FONT MODIFICATIONS, OR THE ADDITION OF BORDERS UPON A LEGACY LAYOUT CONSTITUTES ABSOLUTE FAILURE (REJECTED)."**

Redesign is **NOT** merely a CSS *reskinning* draped over an archaic layout framework. Redesign dictates a **TOTAL DOM STRUCTURAL MUTATION**:

1. **Legacy DOM Structure & Grids MUST be Demolished**:
   - If the legacy layout employs a generic 50/50 split, 3 monotonous card columns, or a commonplace center-text hero, that structure **MUST BE DECIMATED AND RECONSTRUCTED FROM ZERO**.
   - Container alignments, column ratios, viewport divisions, and element hierarchies must strictly adhere to the **`HERO TOPOLOGY LOCK`** and **`STRUCTURAL BINDING MATRIX`** of the selected Preset situated in `02_TASTE_PRESETS.md` §02.1.

2. **The Grayscale Silhouette Test**:
   - If the website, pre- and post-redesign, is converted to grayscale, **the macro silhouette, grids, container geometries, and spatial rhythms MUST BE FUNDAMENTALLY TRANSFORMED**.
   - If color remains the sole differentiator, the redesign is declared a **TOTAL FAILURE**.

3. **Content Protection & Rich Visual Real-Estate (Anti-Content Poverty)**:
   - PROHIBITED from discarding pivotal content or rendering the page a desolate text desert.
   - The visual ratio must occupy **$\ge$ 50–60% real-estate** (high-resolution photographic media `<Image />`, bento grids, technical diagrams, product samples, and Svelte 5 interactive islands).

4. **Absolute Anti-Slop Compliance**:
   - ⛔ **Mandatory Heading-First**: ZERO EYEBROWS / PILLS / BADGES perched above `<h1>`, `<h2>`, `<h3>`.
   - ⛔ **Zero Em-Dash (`—`) / En-Dash (`–`)**: Prohibited from utilizing artificial hanging dashes (` - `) or long dashes.
   - ⛔ **Zero `//` Symbols**: Substitute visual separators with `·` or `|`.

---

## ⚡ THE 4-STEP REDESIGN EXECUTION PROTOCOL

```
[1. Content & Data Extraction] ➔ Extract legacy copy/assets, decouple from the old layout
                 ↓
[2. Targeted Preset Spec Read] ➔ Read ONLY the selected preset block in 02_TASTE_PRESETS.md (token efficiency)
                 ↓
[3. Total DOM & Topology Rebuild] ➔ Tear down legacy layout & rebuild the DOM tree according to the preset
                 ↓
[4. Hard Compliance Gate QA] ➔ Mechanical audit (Zero Eyebrows, Zero Em-Dashes, Grayscale Test)
```

---

### STEP 1: Content Decoupling (Raw Content Extraction)
1. Read the entirety of existing copywriting and data within the legacy project (`.astro`, `.data.js`, or `.dniwebcraft/stage1_output.md`).
2. Decouple text data from the legacy HTML/Astro markup.
3. Purge all text of AI Slop:
   * Eradicate all em-dashes (`—`), en-dashes (`–`), and hanging dashes (` - `). Rewrite sentences to flow naturally.
   * Strip `sectionLabel` / `tagline` / `eyebrow` fields that were previously rendered above headings.
   * Eliminate `//` symbols.
4. Secure/ensure the pristine data is ready for export from the `[ComponentName].data.js` files.

---

### STEP 2: Determine "Visitor Mode" & Preset Extraction (§02.1 02_TASTE_PRESETS.md)
*(Token Efficiency: AI is PROHIBITED from scanning the entire 5000-line file, merely read the selected preset block)*.

**A. Determine Visitor Mode (Derived from Content Context):**
1. **Persuade (Landing Page/Marketing):** The design is the product itself. Utilize expressive typography and prominent/asymmetrical hero layouts.
2. **Operate (App/Dashboard):** *Scanability* triumphs over artistic expression. Focus on extreme clarity, immaculate data panels, and intuitive interface conventions.
3. **Read (Documentation/Blog):** Content comprehension reigns supreme. Focus on reading column width (*measure*), vertical rhythm, and a rigid hierarchy of headings.
4. **Experience (Portfolio/Showcase):** Media content takes command. The UI must fade into the background (transparent/minimalist) enabling photographs/creations to be the definitive focal point.

**B. Extract 6 core parameters of the chosen preset:**
1. **`HERO_TOPOLOGY_LOCK`**:
   * *Examples:* `CENTERED_STAGE` (01), `EDITORIAL_7_5` (02), `SPLIT_LEFT_MEDIA` (08), `BILLBOARD_RAG` (33), `IMMERSIVE_COMPACT` (34), etc.
2. **`RADIUS_SCOPE`**:
   * *Examples:* `0px` flat (02, 05, 08, 14, 17, 24, 27) vs `soft 8px` vs `huge 24px/pill`.
3. **`BORDER / DEPTH MODEL`**:
   * *Examples:* Hairline 1px, shadow-as-border (10 Top Serverless Platforms), chromatic glow (04, 11, 19), 3D clay extrusion (21), or pure flat zero shadow (17, 30).
4. **`SYMMETRY & COLUMN RATIO`**:
   * *Examples:* Asymmetrical 7/5, 8/4, 45/55, or Rigid Symmetry.
5. **`ATMOSPHERE & TEXTURE`**:
   * *Examples:* Grain overlay, hairline grid, subtle scanlines, warm analog canvas, or dark obsidian.
6. **`TAILWIND @theme TOKENS`**:
   * Map the preset's signature hex colors, type scales, letter spacing, and font weights into `src/styles/global.css`. MUST utilize semantic `@theme` tokens and native v4 opacity syntax (`/8`, `/12`, `/50`), PROHIBITED from utilizing v3 decimal brackets `/[0.xx]`.

---

### STEP 3: Total DOM & Topology Rebuild

Dismantle all component files in `src/components/` and reassemble them from absolute zero:

1. **Hero Section Rebuild**:
   * Entirely replace the legacy hero layout with the archetype dictated by the preset's `HERO_TOPOLOGY_LOCK`.
   * Install dominant visual elements (Astro `<Image />` media, bento grids, or oversized typography over media).
   * Heading H1 MUST serve as the FIRST element in the container (Heading-First).
   * Apply the Primary CTA utilizing the `.btn-thunk` class (`h-12`).

2. **Body Sections Rebuild**:
   * Overhaul all legacy card grids. If the preset dictates a `0px` flat radius, decimate all rounded cards and implement hairline border grid layouts or editorial text-flows.
   * Substitute `01, 02` enclosed numbering with semantic `lucide-astro` icons.
   * Impart a regal padding rhythm (`py-20` through `py-28`) possessing a visual ratio of $\ge$ 50–60%.
   * Incorporate a minimum of 1-2 Svelte 5 Interactive Islands (`.svelte` with `client:visible`).

3. **Common Shell Rebuild (`Layout.astro`, `Navbar`, `Footer`)**:
   * Align the navbar and footer with the preset's visual dialect (e.g., floating dock pill, full-width architectural header, or minimal borderless).

---

### STEP 4: Hard Compliance Gate QA (Mechanical Audit)

Execute these mechanical audit commands prior to declaring the redesign finalized:

```bash
# 1. Guarantee Zero Em-Dashes & En-Dashes
rg -nP '[\x{2014}\x{2013}]' src/

# 2. Guarantee Zero // Symbols in rendered text
rg -nP '\x{002F}\x{002F}' src/

# 3. Guarantee Zero Eyebrows above Headings
rg -n "sectionLabel|tagline|telemetryTag" src/components/

# 4. Verify Single H1 Rule
rg -n "<h1" src/pages/ src/components/

# 5. Guarantee Zero Tailwind v3 Syntax / Decimal Opacity Brackets
rg -nP '/\[0\.\d+\]' src/
rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\])\b' src/
```

Perform visual QA testing in the browser via `astro dev --background` to verify that the new silhouette has tangibly and fundamentally transmuted from the legacy design.

---

## 📋 DEPLOYMENT-READY PROMPT TEMPLATE IN GEMINI CLI

Copy and dispatch the following prompt when you intend to overhaul a project into a specific Preset (example: **Preset 14** or modify to your chosen preset):

```text
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
REDESIGN PROJECT TOTAL DOM MUTATION
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
Read the `.dniwebcraft/stage1_output.md` file (or existing project copy data), `.prompts/05-utilities/02_UTIL_02_UTIL_REDESIGN.md`, `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, `.prompts/02-core-stages/03_STAGE_MASTER_EXECUTION.md`, and `.prompts/04-directives/01_ANTI_SLOP_DIRECTIVE.md`.

Apply PRESET: Preset 14

TOTAL MUTATION INSTRUCTIONS (ZERO RESKINNING):
1. Token Efficiency: READ ONLY the specifications block for Preset 14 from `.prompts/04-directives/02_TASTE_PRESETS.md` (§02.1 Structural Binding Matrix & spec tokens). PROHIBITED from scanning the entire 5000-line file.
2. Total DOM Tree & Layout Mutation: Demolish the entire legacy layout structure. Reconstruct the `.astro` components' DOM structures 100% adhering to the HERO_TOPOLOGY_LOCK, RADIUS_SCOPE, DEPTH MODEL, and SYMMETRY of Preset 14.
3. Design Contract Lock: Update the @theme tokens in `src/styles/global.css` and refresh `.dniwebcraft/stage2_output.md`.
4. Rich Visual Protection: Every section must inherently possess a visual ratio >= 50-60% real-estate (Astro <Image />, bento grids, interactive islands). Empty text desert sections are strictly prohibited!
5. Absolute Anti-Slop Execution: Apply Heading-First (ZERO Eyebrows above headings), ZERO Em-Dashes/En-Dashes, ZERO //, and ensure passage of the Hard Compliance Gate.
```
