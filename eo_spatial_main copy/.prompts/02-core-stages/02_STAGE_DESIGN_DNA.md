# Stage 2: Design DNA, Preset Lock, Island Map & DOM Blueprint (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (xhigh)` | **[LOCKED]** · **NO `src/` code in Stage 2.**
*Inherits root V4.0 stack, Tailwind v4, Heading-First, 3-Tier Motion, Mobile Native Scroll, Bottom Dynamic Capsule, and Adaptive Footer laws from `GEMINI.md` without repeating them here. (For optional 3-direction client pitches, run `.prompts/05-utilities/06_UTIL_RAPID_PROTOTYPE.md` separately.)*

---

## 01: JIT Loading & Input Context

Read ONLY these required files:
1. `.byddlk/stage0_intelligence.md`, `stage1a_architecture.md`, `stage1b_copywriting.md`, and `taste_profile.md` *(if present)*
2. `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md` *(Tailwind v4 `@theme` law)*
3. **JIT PRESET LOAD ONLY:** Read ONLY the single matching row in `.prompts/04-directives/02_TASTE_PRESETS.md` (§02.1) and the single file `.prompts/04-directives/taste-presets/preset_XX.md`. ⛔ **NEVER** scan the full preset catalog.

---

## 02: Taste Dials, Brand Color Sovereignty & WCAG Gate

1. **5 Design Dials Calibration (YAML Header):** Inherit `Variance`, `Motion`, and `Density` from Stage 0 (capped by Tier), and calibrate `asset-dependence` (1 to 10) and `brand-fidelity` (1 to 10). Declare one real-world **Anchor Brand** reference.
2. **Brand Color Sovereignty:** Inspect V4 intake (`.prompts/01-intake/`, or existing `global.css` during redesign). If explicit brand colors exist, preserve them as foundation and harmonize canvas/surface/ink tokens around them while strictly obeying the Preset's topology, typography character, radius scope, and depth model; otherwise derive OKLCH/HEX faithfully from the Preset.
3. **Computed WCAG AA Contrast Gate:** Prove every color pair mathematically in `CONTRAST_TABLE`: body `< 18px` `>= 4.5:1`; large text `>= 18px`, UI borders, and focus rings `>= 3:1`; placeholders `>= 4.5:1`. Test text-over-photo against the **lightest** region of the image.
4. **Wow Anchor, Conversion Path Gate & Anti Art-Over-Clarity:**
   - Lock **1 Signature Moment** per page (from `.byddlk/references/` or Visual Thesis fallback). Enforce Scroll-Based Ratio (Hero 90/10 -> Mid-scroll 60/40 -> Conversion 90/10) and `Calm -> Engineered Peak -> Calm` pacing.
   - **Conversion Path Gate (Mandatory):** Verify that (a) **1 primary CTA** is clearly visible above the fold on both desktop and `375px` mobile, (b) **Operational Proof** sits directly adjacent to buyer hesitation points before asking for action, and (c) lead actions use contextual, low-friction routing (e.g., pre-filled WhatsApp message per service/package for ID, or clear email/inquiry flow with expected response time for EN).
   - **Design Freedom vs Anti-Slop Boundary (`00_MASTER_DIRECTIVE.md` §IV):** Never shrink body text, wash out contrast, hide navigation, or bury the primary CTA. Conversely, never retreat into flat doc-template minimalism; calibrate typography and micro-interactions strictly via `## 04` below.
   - **Visual Proof Discipline (`BRAND_EDITORIAL_VISUAL` vs `LOCAL_PHYSICAL_PROOF`):** Typography-first heroes and dark-overlay mood photography work cleanly for modern digital studios, luxury ateliers, and tech brands (`BRAND_EDITORIAL_VISUAL`). However, when `VISUAL_PROOF_MODE == LOCAL_PHYSICAL_PROOF` (contractors, renovations, clinics, workshops, catering, local retail), **authentic un-obscured client photography is a non-negotiable conversion & SEO retention gate**: place real before/after work, staff, and facility `<Image />` assets cleanly beside text or inside bright split cards without masking details behind heavy dark scrims (`bg-black/70`, moody desaturated washes) or abstract decorative fills.
   - **Business Clarity Guard (Tier 1 LP / UMKM / Tier 2 Bisnis vs. Tier 3):**
     - **UMKM, Tier 1 LP & Tier 2 Bisnis:** Apply **`Business Clarity Guard`**: prioritize **light/clean canvas polarity** for local trades, clinics, and B2B services unless client brand identity specifies dark; permit **Asymmetric Clarity Splits (`7/5` or `60/40`, Heading-First, 1 clean `<Image />`, zero `50/50` SaaS slop)** and **scannable product/package grids** (ban `3-box icon-in-circle` clichés, `text-justify`, and `overlapping absolute` traps over text/photos); clean `1px hairline` dividers + generous padding satisfy §1.11 atmosphere without noisy textures. On Tier 2 specifically, balance clear above-the-fold Hero framing with Framer-caliber mid-scroll craft (`ledger rows`, `sticky split`, or clean comparison blocks).
     - **Tier 3 Brand Storytelling (`STORYTELLING_GSAP_v4.md`):** Keep **full original Anti-Homogenization rules (`02_TASTE_PRESETS.md` §1.7 & §1.11)** active without restricting layout asymmetry, dark luxury polarities, or editorial pacing, while strictly preserving the **2 Universal Tier 3 Safeguards**: *(1) Hero LCP immediate `opacity: 1` + clear above-the-fold CTA path + Mobile Native Scroll; (2) when serving a physical luxury/local brand (`LOCAL_PHYSICAL_PROOF`), keep real finished-work/facility proof photos unobstructed and color-accurate rather than buried under dark scrims or AI fake visuals.*

---

## 03: Astro 5 + Svelte 5 Island Hydration Contract (Mandatory)

```markdown
| Component | File Type | Hydration Directive | Tier Rule & Justification |
| :--- | :---: | :---: | :--- |
| Navbar / Mobile Capsule | `.astro` | 0-JS + minimal inline toggle | Locked Bottom Dynamic Capsule |
| Hero / Editorial / Proof / Footer | `.astro` | `NONE (0-JS Static)` | Static HTML + Pure CSS + Desktop Lenis (Zero GSAP) |
| Accordions / Modals (`<dialog>`) | `.astro` | `NONE` (native HTML/CSS) | Zero framework overhead (`data-lenis-prevent`) |
| Contextual Desktop Cursor *(Tier 2 ONLY, optional)* | `.svelte` (Runes) | `client:idle` | Desktop-only UI island (`hover: hover` & `pointer: fine`, `rAF` + `translate3d()`; 0 DOM/listeners on touch; outside 0 to 2 business-tool quota, still `<= 4` total/site) |
| [Calculator / Visual Filter / Slider] *(Tier 2: 0 to 2, Tier 3: 0 to 4, LP +2 Add-on, or UMKM Sheets/Admin)* | `.svelte` (Runes) | `client:visible` or `client:idle` | Genuine stateful interactivity only (max 4 total islands per site) |
```
*Strict Rule:* Prohibit blanket `client:load`. Tier 1 LP (without `+2` add-on) and Basic Katalog MUST list `ZERO .svelte islands` and `ZERO custom cursor JS`. Tier 2 Bisnis includes 0 to 2 custom business-tool Svelte 5 islands (+2 via add-on) plus 1 optional separate desktop-only Contextual Cursor Svelte 5 island (`<= 4` total islands/site). Tier 3 Brand Storytelling includes 0 to 4 custom Svelte 5 islands (hard max 4 per site) and runs **Protected GSAP + Desktop Lenis** via `.prompts/STORYTELLING_GSAP_v4.md` (with `gsap.quickTo()` cursor in Pass 3B). Tier 1, Tier 2, and UMKM Katalog strictly run **Desktop Lenis + Pure CSS only (ZERO GSAP)**.

---

## 04: Canonical Design Authority (Split-Drawer, 3-Tier Craft Matrix & Tier 3 Motion Contract)

### A. Showroom Preset Split-Drawer Rule (Zero-Clone Governance)
1. **Drawer 1 (LOCK: Visual DNA):** Preserve the chosen preset's palette/contrast logic (respecting explicit client Brand Color Sovereignty), surface craft (1px hairline borders, tonal blocks, `depth_model`), font mood (`typography` or `typography_alt`), and corner radius character (`RADIUS_SCOPE`) so the client immediately recognizes their Showroom selection.
2. **Drawer 2 (MUTATE: Layout Topology):** Explicitly mutate Hero composition (1 of 3 `hero_topology_pool` variants), grid column split ratios, and section cadence from Stage 1A Page Grammar and Stage 1B copy capacity to fit this client's offer and real assets. Two clients picking the same preset MUST NEVER look like clones.

### B. 3-Tier Typography & Interaction Craft Matrix (Single Source of Truth)
- **Tier 1 (LP Lokal/Global & Katalog UMKM: Conversion & Leads):**
  - **Typography:** H1 Desktop proportional `38px` to `52px` (`clamp(1.85rem, 3.2vw, 3.25rem)`), Body `16px`. Studio feel comes from tight display tracking (`-0.025em` to `-0.04em`), crisp display line-height (`1.05` to `1.15`), body line-height (`1.55` to `1.65`), and clean grid alignment.
  - **Interaction:** Functional conversion craft only (decisive CSS hover states, `cubic-bezier(0.22, 1, 0.36, 1)`, instant catalog filters). NO magnetic cursors or kinetic hover distractions.
- **Tier 2 (Company Profile / Studio / Premium Services: Framer/Webflow Craft):**
  - **Typography:** H1 Desktop authoritative proportional editorial `48px` to `68px` (`clamp(2.1rem, 4.2vw, 4.25rem)`), Body `16px`. Exception: `72px` to `88px` allowed ONLY for creative/visual niches (architecture, interior, fashion, agency) with a short 2 to 4 word H1.
  - **Interaction (Desktop only via `@media (hover: hover) and (pointer: fine)`, GPU-only `transform`/`opacity`/`clip-path`, ZERO GSAP):** Unlocked for subtle magnetic CTAs, kinetic hover previews on service/work lists, crisp text-swap or inverted-surface button hovers, and optional lightweight desktop-only Contextual Cursor (`client:idle`, `rAF` + `translate3d()`, 0 DOM/listeners on touch). Hero LCP remains immediate (`opacity-100`).
- **Tier 3 (Full Interactive & Storytelling: Studio Awwwards):**
  - **Typography:** H1 Desktop expressive display `76px` to `120px+` (`clamp(2.5rem, 6.5vw, 7.5rem)`) following preset style, Body `16px` to `18px`.
  - **Interaction:** Full Tier 2 micro-craft PLUS GSAP desktop storytelling choreography inside `gsap.matchMedia("(min-width: 1024px)")`, dropping cleanly to fast native scroll at `375px`.

### C. Tier 3 Pre-Build Motion Contract (Mandatory for Tier 3 ONLY)
Before Stage 3 coding begins on a Tier 3 project, append a compact `TIER_3_MOTION_CONTRACT` table to `DESIGN.md`:

```markdown
| Route & Section | Desktop Choreography (`>= 1024px`) | Pass 3A DOM Wrapper & `data-motion` Hook (0 GSAP) | Mobile `375px` Fallback |
| :--- | :--- | :--- | :--- |
| `/` Hero | Pure CSS/SSR immediate paint (0 GSAP) | `<section class="overflow-x-clip">` (`opacity-100`) | Identical immediate paint |
| `/` [Section] | [Pin / scrub / stagger / quickTo spec] | `<section data-motion="..." class="overflow-x-clip scroll-mt-24">` | Clean vertical stack, native scroll |
```
- **Progressive Enhancement Law:** All Pass 3A HTML MUST render fully visible (`opacity-100`) without JS; Pass 3B binds `gsap.from()` strictly after load for below-the-fold reveals only (never hiding Hero LCP).

### D. Unified 8 Structural Axes, Section Audit & Physical DOM Skeletons
1. **4-Question Section Capacity Audit:** Before sketching each section DOM, verify: *(a) Narrative role, (b) Mobile vs desktop viewing distance, (c) Visual temperature, (d) Copy capacity from Stage 1B*.
2. **Unified 8 Structural Axes (`PAGE_SIGNATURE_MANIFEST`):** Lock for every MPA route in `.byddlk/page_signature_manifest.md`:
   1. `HERO_TOPOLOGY` (from 3-variant `hero_topology_pool`) · 2. `SECTION_ORDER` · 3. `COLUMN_RATIO` (e.g., `7/5`, `8/4`, `45/55`) · 4. `TYPOGRAPHY_&_CARD_MODEL` · 5. `BORDER_RADIUS_&_DEPTH` · 6. `ATMOSPHERE_LAYER` · 7. `MEDIA_ASPECT_&_DENSITY` · 8. `MOTION_&_INTERACTION_MODEL` (**L1** LCP-safe structural entry; **L2** below-the-fold Pure CSS scroll reveals `600 to 800ms` + sticky/clip-path + `overflow-x-clip` / `scroll-mt-24` / `data-lenis-prevent` DOM rules; **L3** Reserved strictly for `.prompts/STORYTELLING_GSAP_v4.md`).
3. **Anti-Homogenization Gate, SSR Content Substance & Physical DOM Skeletons:** Sibling MPA routes MUST differ in `HERO_TOPOLOGY`, `SECTION_ORDER`, and `>= 3` other axes (passing Grayscale & Skeleton tests). Write concrete semantic HTML/Astro `MANDATORY_DYNAMIC_DOM_SKELETONS` for every route/section, including Mobile Capsule (`id="mobile-nav-container"`) and Adaptive Footer. Obey `04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`: (a) **SSR Substance Law:** primary service, catalog, and real case-study descriptions MUST render directly in server-rendered `<main>` HTML (`>= 200` meaningful words on primary indexable routes) rather than hiding 100% of copy inside click-only Svelte modals or JS tabs; (b) **All-Route Above-the-Fold LCP Rule:** forbid `[data-reveal]` / `opacity: 0` on top-fold `<header>` or Hero containers across EVERY route (including `/about`, `/services`, `/pricing`, `/privacy`, `/terms`).
4. **Optional JIT UI Patterns (`.prompts/06-ui-patterns/`):** Load ONLY when Tier matches: Tier 1 -> `05_STORE_NOTICE_SCHEMA_PATTERN.md`; Tier 2/3 -> `02_STICKY_STACKING_CARDS.md`, `03_STICKY_ROTATING_BADGE.md` (`hidden md:block`), `04_PURE_CSS_CASE_STUDY_SPLIT.md`, or optional `05`.

---

## 3-Line Decision Trade-off Log (Mandatory Before Finalizing `DESIGN.md`)

Reinforcing `## 04A` (Showroom Preset Split-Drawer Rule), document explicit design reasoning in exactly 3 short bullets at the top of `DESIGN.md` before locking final tokens and DOM skeletons:
1. **Hero Topology Decision:** Why this specific Hero composition beats a lazy centered-hero or generic gradient backdrop for this client's real assets.
2. **Palette & Surface Decision:** Why this contrast and surface treatment fits the buyer profile while preserving Drawer 1 (Showroom Visual DNA).
3. **Conversion Path Decision:** How visual hierarchy guides the eye directly to the primary CTA without diluting clarity.

---

## 05: Art Direction Image Prompts & Mandatory Deliverables (3 Files)

For every visual media slot, output **Slot & Local Path** (`src/assets/images/...`), **Desktop/Mobile Aspect + `sizes`**, and **Lighting/Framing/Color Grade** brief (plus lightest-region contrast note if overlaid with text; zero hallucinated URLs). If `VISUAL_PROOF_MODE == LOCAL_PHYSICAL_PROOF`, specify clean natural-color client work/team/location photo slots and forbid replacing missing client project/clinic/kitchen/workshop photos with AI-generated fake reality.

1. **Root `DESIGN.md`:** Design System Declaration Box + `3-Line Decision Trade-off Log` + `VISUAL_THEME`/`VISUAL_THESIS`, `COLOR_ROLES` + `CONTRAST_TABLE`, `TYPE_SCALE` (`clamp()` per Tier Matrix), `TAILWIND_V4_THEME` (`@theme` & `:root`), `COMPONENT_STATES`/`ELEVATION_TOKENS`/`ATMOSPHERE_LAYERS`, `ASTRO_SVELTE_ISLAND_HYDRATION_CONTRACT`, `MOTION_TIER_CONTRACT` (L1/L2/L3 + `TIER_3_MOTION_CONTRACT` table if Tier 3), `ADAPTIVE_FOOTER_CONTRACT` & `MOBILE_CAPSULE_SPEC`.
2. **`.byddlk/stage2_output.md`:** YAML `Design Read & 5 Dials`, `PRESET_SELECTED` & `STRUCTURAL_BINDING`, `SIGNATURE_MOMENT_MANIFEST`, `IMAGE_BRIEFS`, `DATA_SCHEMA_LOCK` (1:1 `.data.js`, zero eyebrows/string image paths), and `MANDATORY_DYNAMIC_DOM_SKELETONS` for all routes.
3. **State Initialization:** Initialize `.byddlk/page_signature_manifest.md` (8 Axes) and `.byddlk/memory/context.md` (`<= 50` lines, `READY_FOR_STAGE_3`).

**🛑 STOP HERE.** Do not write `src/` code. Instruct the user to open a **fresh session** for Stage 3 (`Gemini 4 Neon (high)` for Tier 2/Tier 3 UI; `Gemini 4 Neon (medium)` for static Tier 1 LP / UMKM T1 Polos; `Gemini 4 Neon (xhigh)` for Stage 3B Tier 3 GSAP; `Codex / GPT-6` for heavy Svelte 5 Runes logic & Sheets/Admin/Portal integrations) using `03_STAGE_BUILD.md`.
