# 🔴 MANDATORY: JIT PRESET PROTOCOL & EXECUTION RULES (V4.0)

**Obey `GEMINI.md` first.**

> **Token Discipline (JIT Loading — Mandatory):**
> 1. **Read §00 — EXECUTION CONTRACT** and **§01 — UNIVERSAL RULES** (Layer A quality vs Layer B identity, extended font blacklist, pairing law, chromatic shadows, atmosphere layers).
> 2. **Read ONLY the single matching row in §02.1 — STRUCTURAL BINDING MATRIX** (`HERO_TOPOLOGY_POOL (3 Variants)`, `RADIUS SCOPE`, `BORDER/DEPTH MODEL`, `SYMMETRY`).
> 3. **Read ONLY the single target preset file** in `taste-presets/preset_XX.md` matching the user's selection.
> 4. **Encode ALL preset tokens into `src/styles/global.css` (`@theme` & `:root`)** per `DESIGN_SYSTEM_CONTRACT.md` — NEVER hardcode raw hex or pixel brackets (`bg-[#030712]`, `text-[56px]`, `py-[56px]`) inside component markup.
> 5. **Brand Color Sovereignty:** If the client explicitly provided brand colors in their V2 intake (or existing `global.css` during redesign), preserve those brand colors while adopting the Preset's topology, typography character, radius scope, and depth model.

---

# 🧪 COMPONENT-LEVEL MICRO-PRESETS (MODIFIER VERBS — `Neon medium`)

When running a **Surgical Redesign** on a single component, apply these targeted mutations while preserving `DESIGN.md`:
- **`[BOLDER]`:** Increase contrast, sharpen typography weight, strengthen hairlines and brand accent focal points.
- **`[QUIETER]`:** Reduce visual noise, soften surface borders, remove secondary clutter, expand breathing room.
- **`[DISTILL]`:** Flatten DOM wrappers, eliminate redundant containers, maximize structural clarity.
- **`[DELIGHT]`:** Add refined hover/state transitions (`150–250ms`, `cubic-bezier(0.2, 0, 0, 1)`, zero `transition-all`) or subtle below-the-fold scroll reveals.
- **`[TYPESET]`:** Refine typographic scale, Heading-First discipline, tight display tracking, relaxed body leading, and `max-w-prose` measure.

---

# ⚠️ CSS / TAILWIND V4 IMPLEMENTATION CONTRACT

Replacing colors alone turns distinctive presets into identical templates. Encode **every preset dimension** inside `src/styles/global.css` (`@theme` / `:root`) and consume those semantic tokens cleanly in `.astro` components:

```css
/* ✅ CORRECT: Map Preset Tokens into src/styles/global.css (@theme + :root) */
@theme {
  --brand-hue: 220;
  --color-surface-ground: oklch(0.99 0.008 var(--brand-hue));
  --color-ink-primary: oklch(0.18 0.03 var(--brand-hue));
  --color-brand-accent: oklch(0.55 0.18 var(--brand-hue));
  --color-border-subtle: oklch(0.86 0.015 var(--brand-hue));

  --font-display: "Instrument Serif", Georgia, serif; /* Off-blacklist display voice */
  --font-body: "IBM Plex Sans", system-ui, sans-serif; /* Off-blacklist body voice */

  --radius-card: 8px;     /* Strictly from Preset RADIUS_SCOPE */
  --shadow-preset-card: 0 30px 60px -12px oklch(0.25 0.06 250 / 0.22), 0 18px 36px -18px oklch(0.12 0.02 250 / 0.25);
}
```

```html
<!-- ✅ CORRECT: Component consumes semantic v4 tokens (zero inline hex/px brackets) -->
<section class="section-wrapper bg-surface-ground text-ink-primary">
  <h1 class="hero-headline font-light">...</h1>
  <article class="rounded-card shadow-(--shadow-preset-card) border border-border-subtle/20">...</article>
</section>
```

### Hard Rules
- ❌ **FORBIDDEN:** Legacy Tailwind v3 syntax (`/[0.08]`, `bg-[var(...)]`, `shadow-sm`, `outline-none`, `bg-gradient-to-*`, `aspect-[16/9]`, `space-y-*`, `transition-all`).
- ❌ **FORBIDDEN:** Hardcoding inline `bg-[#hex]` or `text-[56px]` inside components when tokens belong in `global.css`.
- ❌ **FORBIDDEN:** Forcing `rounded-xl` on a `0px` preset, using flat `shadow-lg` instead of the preset's depth model, or defaulting to `font-bold` when the preset calls for `300` or `900`.
- ❌ **FORBIDDEN:** Using blacklisted fonts (Inter, Roboto, Plus Jakarta Sans, DM Sans, Geist, Poppins/Montserrat display).
- ❌ **FORBIDDEN:** Any eyebrow, pill, badge, or label above `<h1>`/`<h2>`/`<h3>`, or any em-dash (`—`), en-dash (`–`), or literal `//`.

---

# List of Preset Names (64 Active V4.0 Presets)

| # | Preset Name | Industry Recommendation |
| :--- | :--- | :--- |
| 01 | Product-Tile Whiteout | Consumer Electronics, Retail Hardware, Gadgets, Direct-to-Consumer |
| 02 | Haute-Couture Editorial | Fashion Atelier, Luxury Retail, Architecture, Editorial Magazine |
| 03 | Global Fintech Precision | Fintech, Payment Gateway, B2B SaaS, API Platform, Digital Banking |
| 04 | Modern Issue Trackers Dark Precision | Productivity Tools, Developer Software, Dark-Mode SaaS, Engineering Teams |
| 05 | Avant-Garde Kinetic Brutalism | Creative Agency, Design Studio, Art Exhibition, Cultural Festival |
| 06 | Organic Craft and Warm Living | Specialty Coffee, F&B Hospitality, Artisan Goods, Wellness Studio |
| 07 | Analog Productivity Canvas | Productivity Apps, Knowledge Base, EdTech, Studio Documentation |
| 08 | Athletic High-Impact Monochrome | Sports Brand, Streetwear, Performance Gym, Active Apparel |
| 09 | Commerce Dark Theatre | Premium E-Commerce, Flagship Retail, Live Events, Consumer Tech |
| 10 | Serverless Engineering Minimal | DevOps Platform, Cloud Hosting, Developer Tools, Open Source |
| 11 | Cyber-Aesthetics Dark Mode | Cybersecurity, Deep Tech, Hardware Firmware, Security Audits |
| 12 | Swiss Corporate Precision | Banking, Law Firm, Management Consulting, Public Infrastructure |
| 13 | Neo-Brutalist Pop | Gen-Z Consumer Apps, Creator Economy, Marketing Agency, Indie Startups |
| 14 | Editorial Dark Luxury | Fine Jewelry, Luxury Hospitality, Private Lounge, Bespoke Architecture |
| 15 | Ultra-Modern Fluid Minimalist | Design Agency, Modern SaaS, Creative Tech, Product Studio |
| 16 | High-End Opulent Gold | Wealth Management, Haute Horlogerie, Luxury Real Estate, Private Memberships |
| 18 | Material 3 Expressive | Consumer Apps, Community Platforms, Mobile Utilities, Health Tech |
| 19 | Web3 Holographic Cyberpunk | Web3 Protocol, Gaming Ecosystem, Aerospace Tech, AI Research Labs |
| 20 | Playful Geometric Memphis | EdTech, Kids Brands, Event Organizers, Creative F&B |
| 21 | Soft Claymorphism 3D | Casual Gaming, Mobile Fintech, Consumer Apps, Creative Tech |
| 22 | Corporate Executive Authority | Corporate Holding, M&A Advisory, Enterprise Consulting, Maritime & Energy |
| 23 | Hand-Drawn Indie Sketch | Indie Maker, Artisan Bakery, Personal Blog, Creative Portfolio, EdTech |
| 24 | Heavy Industrial Hardware | Manufacturing, Heavy Machinery, Logistics Fleet, Construction Engineering |
| 25 | High-Tech Enterprise Infrastructure | Enterprise IT, Cloud Architecture, Data Centers, Telecom Networks |
| 26 | Soft Tactile Neumorphism | Smart Home, IoT Dashboards, Audio Hardware, Premium Appliances |
| 27 | Quiet Luxury Minimal | High-End Spa, Boutique Hotel, Artisan Ceramics, Minimalist Fashion |
| 28 | Soft Editorial | Digital Magazine, Photography Portfolio, Interior Design, Culture Journal |
| 29 | Organic Modern | Skincare, Organic Food, Eco Brands, Botanical Architecture, Parks & Daycare |
| 30 | Swiss Minimal | Architecture Firm, Graphic Design Bureau, Typography Studio, Urban Analytics |
| 31 | Immersive Modern | Travel Luxury, Automotive, Film Production, Spatial Showcase |
| 32 | Curated Stay Photography Bazaar | Property Listing, Travel Marketplace, Curated Stays, UMKM Catalog |
| 33 | Wise Bold Billboard | Challenger Banks, Consumer Fintech, Disruptive Startups, Direct Retail |
| 34 | Immersive Audio Compact | Music & Audio Apps, Podcast Networks, Entertainment, Creator Platforms |
| 35 | Retro-Futurist Solar-Punk | AI Conference, Speculative Design, Research Think Tank, Future Tech |
| 37 | Spatial Enterprise Layers | Enterprise Cloud, Cybersecurity, Next-Gen Infrastructure, Spatial Computing |
| 38 | Interactive 3D Teardown | Hardware Tech, Automotive Engineering, Robotics, Industrial Manufacturing |
| 39 | Monolithic B2B Brutalism | Venture Capital, Enterprise B2B, Disruptive Startups, Logistics Tech |
| 40 | Museum Curatorial Archive | Art Galleries, Museums, Boutique Hospitality, Fine Dining, Architecture |
| 41 | Heritage Print Monograph | Publishing Houses, Think Tanks, Legal Firms, Architectural Monographs |
| 42 | Obsidian Cinematic Noir | Premium Entertainment, Luxury Automotive, Film Studios, Flagship Agencies |
| 43 | Neo-Classic Avant-Garde | Creative Studios, Boutique Perfume, Contemporary Fashion, Art Direction |
| 44 | Pop-Culture Editorial Maximalism | Subscription Box, Youth E-Commerce, Book Club, Beverage & FMCG |
| 45 | Dark Agency Kinetic Editorial | Creative Agency, Branding Studio, Motion Design House, Luxury B2B |
| 47 | French Interactive Portfolio | Interactive Designer, Art Director, Motion Studio, Boutique Agency |
| 48 | Dark Neon Merch Punk | Music Merch, Concert & Festival, Streetwear Drop, Indie Gaming |
| 49 | Playful EdTech Illustration | EdTech, Children Education, E-Learning, Tutoring Platform |
| 50 | Risograph Print Editorial | Print Studios, Independent Publishers, Art Collectives, Cultural Zines |
| 51 | 1-Bit Dithered Monochrome | Hacker Zines, Retro Tech, Cypherpunk Tools, Indie Software |
| 52 | Mediterranean Terracotta | Boutique Hospitality, Artisan Ceramics, Natural Wine, Mediterranean Dining |
| 53 | 16-Bit Arcade Cyber | Retro Gaming, Indie Game Studios, Esports Events, Creative Hackathons |
| 54 | Tactile Skeuomorphic Paper | Notebooks & Stationery, Analog Productivity, Craft Publishing, Cafe Menus |
| 55 | Architectural Blueprint and Draft | Architecture Firms, Civil Engineering, CAD Software, Industrial Design |
| 56 | Artisan Tailored Stitch | Bespoke Tailoring, Leather Goods, Heritage Craft, Luxury Workshops |
| 57 | Modular Rectilinear Polyomino | Logistics Platforms, Modular Storage, Puzzle Games, Industrial Systems |
| 59 | Agentic Command Workspace | AI Agents, Executive Copilots, LLM Infrastructure, B2B Data Platforms |
| 61 | Automotive Radical Subtraction | Electric Vehicles, High-End Mobility, Industrial Hardware, Clean Energy |
| 63 | Rubberhose Neo-Brutalist | Streetwear, Craft Beverage, Indie Studios, Creative Campaigns |
| 64 | Cozy Claymorphism | Wellness Brands, Craft Bakery, Lifestyle Apps, Pet Care |
| 65 | Neon Cyber-Brutalism | Nightlife Events, Esports Teams, Tech Wear, Underground Media |
| 66 | Mythic Dark Fantasy | Game Studios, Tabletop & Fantasy, Craft Mead & Spirits, Book Launches |
| 67 | Showa Editorial Grid | Specialty Food, Independent Publishing, Vintage Retail, Artisan Goods |
| 68 | Acid Punk Maximalism | Music Festivals, Street Culture, Experimental Art, Subculture Apparel |
| 69 | Vibrant Urban Collage | City Guides, Local Discovery, Food Festivals, Creative Directories |
| 72 | Midnight Whimsy | Interactive Exhibits, Creative AI Tools, Astrology & Wellness, Indie Games |
| 73 | Archival Fieldwork Monolith | Environmental Foundations, Cultural Heritage Trusts, Conservation Archives, Civic Land Initiatives |

> *Archived Redundant Clones (8 files moved to `taste-presets/_archive/`, unique twists folded into surviving siblings):* `17->12`, `36->59`, `46->03`, `58->21`, `60->19`, `62->40`, `70->23`, `71->29`. Remaining 64 IDs are unchanged.

---

# byDDLK — 64 Active Distinctive Design Presets (V4.0)
## Objective Anti-Slop Design System — Visual Grammar Edition

> Version: `superdesign-alpha-visual-grammar-v2`
>
> Source basis: the original 49-preset seed specification supplied for this project. The original technical values are preserved as the source-of-truth layer.

---

# 00 — EXECUTION CONTRACT

This document has two different layers. **Never merge them.**

```text
LAYER A — UNIVERSAL QUALITY
clarity
user satisfaction
conversion
accessibility
trust
content hierarchy

LAYER B — PRESET IDENTITY
spatial grammar
composition grammar
rhythm
typographic behavior
image behavior
component behavior
depth model
motion character
```

**Layer A must never erase Layer B.**

A preset is a **visual grammar**, not a skin.

---

# 01 — UNIVERSAL RULES

These rules define quality, not visual style.

## 1.1 Content Before Layout

Determine:

```text
PAGE PURPOSE
PRIMARY USER
USER INTENT
PRIMARY QUESTION
PRIMARY MESSAGE
PRIMARY ACTION
REQUIRED PROOF
SECONDARY INFORMATION
```

Only then choose the layout.

Never:

```text
choose grid → create cards → invent content
```

Correct:

```text
understand user → determine hierarchy → determine content → choose structure → apply preset
```

## 1.2 Conversion

- One primary CTA should have the strongest action hierarchy.
- CTA wording must match the user's actual next step.
- Secondary actions remain subordinate.
- Do not add CTAs merely to fill empty space.

## 1.3 Clarity

- The visitor must understand what the business does quickly.
- Visual hierarchy must communicate reading order.
- Typography must remain readable.
- Decoration must never compete with the primary message.

## 1.4 Trust

- Never invent statistics, clients, awards, certifications, testimonials, or performance claims.
- Use evidence appropriate to the industry.

## 1.5 Anti-Slop

The following patterns are **not default components**:

- 3-card feature grid
- 4-card service grid
- bento grid
- centered giant hero
- split hero
- floating glass cards
- decorative blobs
- logo wall
- fake dashboard
- fake statistics
- testimonial carousel
- excessive pills
- excessive rounded cards
- decorative gradients
- scroll animation on every section

A pattern is permitted only when the preset grammar **and the content purpose** justify it.

## 1.6 Distinctiveness Requirement

> **The preset must remain recognizable if all colors are converted to grayscale.**

Recognition must come from structure, typography, spatial behavior, image treatment, component behavior, and rhythm — not from color alone.

## 1.7 THE INTRA-PRESET ENTROPY LAW (Zero-Duplication Guarantee)

This is a MANDATORY directive to prevent AI-generated homogenization.

**Rule A: Cross-Preset Differentiation**
Do NOT normalize properties across different presets. If the preset calls for asymmetry, do not make it symmetrical for convenience. If it calls for dense UI, do not add luxury whitespace.

**Rule B: Intra-Preset Entropy (Client-Specific Uniqueness)**
Even if 10,000 different clients in the exact same industry choose the EXACT SAME PRESET, you MUST generate 10,000 completely different, unique DOM architectures and grid structures for each of them.
- You are FORBIDDEN from using a "standard SaaS template" mental model (e.g., generic `50/50` Hero left H1 + two pill buttons + floating mockup, or generic `3-column gray cards with icon-in-circle`).
- **Tier-Aware Layout Calibration (`Business Clarity Guard` for UMKM / Tier 1 LP / Tier 2 Bisnis vs. Full Entropy for Tier 3):**
  - **UMKM, Tier 1 LP & Tier 2 Bisnis:** You ARE permitted to use an **Asymmetric Clarity Split (`7/5` or `60/40`, Heading-First, 1 clear primary CTA, 1 clean `<Image />`)** and **scannable symmetric catalog/tier grids** so buyers grasp the offer in 5 seconds on mobile (`375px`) — NEVER force `overlapping absolute` text/elements that obscure readability or real photos just for entropy. Keep mid-scroll sections anti-slop using 1px hairline ledgers, spec comparison rows, or sticky splits rather than `icon-in-circle` card walls, and prefer light/clean canvas polarity for local trades, clinics, and B2B unless explicit brand polarity is dark.
  - **Tier 3 Brand Storytelling (`STORYTELLING_GSAP_v4.md`):** Enforce full intra-preset DOM entropy dynamically synthesized from Stage 1B copywriting (interlocking grids, horizontal showcase tracks, asymmetric editorial layouts, overlapping media plates) while strictly preserving **Hero LCP immediate `opacity: 1` + visible CTA path** and **authentic un-obscured work photos for `LOCAL_PHYSICAL_PROOF` brands**.

## 1.8 Extended Font Blacklist (Layer A)

The baseline blacklist (Inter, Roboto, Arial, Helvetica, Space Grotesk, Lato, Open Sans, Source Sans Pro) is mandatory. In addition, the following fonts have become the current default AI choices and must NOT be used for display or body roles:

- Plus Jakarta Sans
- DM Sans
- Geist
- General Sans / Sora
- Instrument Sans (display roles)
- Poppins / Montserrat (display roles)
- Any font already used in a previous page or project of this system

If a preset specification lists a blacklisted font, re-derive a substitute that preserves the same typographic role (serif to serif, geometric sans to geometric sans, mono to mono) and the same numeric values. Document the original and the substitute in the output contract.

## 1.9 Font Pairing Law

A pairing is valid only when display and body clearly occupy different visual characters:

- ONE display voice with real personality (editorial serif, idiosyncratic grotesque, condensed, or otherwise characterful).
- ONE neutral body voice that stays out of the way for reading.
- The pair must differ in at least two of: weight, width, x-height, serif/sans contrast, or optical rhythm.

> If replacing the pairing with Inter + Roboto does not change the page's character, the pairing has failed.

Conventional "safe" pairings (two neutral sans of different weights) are disqualified even if both fonts are off the blacklist.

## 1.10 Chromatic Shadow & Depth Token Law

Depth must be systematic and brand-tinted, never an arbitrary neutral gray:

- Define elevation tokens L0 to L4 (flat, subtle, standard, elevated, deep) as CSS custom properties in the output theme.
- Shadow color must derive from the brand ink with a tint, e.g. navy-tinted rgba values for a navy brand; never plain `rgba(0,0,0,...)` as the sole shadow color.
- The focal CTA accent may carry its own glow token (e.g. a champagne-tinted glow for a gold accent), still audited against the 3:1 UI contrast minimum.
- Flat presets (radius 0, no shadow) keep their model; tokens are defined but intentionally unused.

## 1.11 Atmosphere Layer Law (Tier-Calibrated Surface Craft)

Never ship visually dead or cramped templates, while matching surface treatment cleanly to the active Tier:
- **UMKM, Tier 1 LP & Tier 2 (`Business Clarity Guard`):** Crisp **1px hairline structural borders** + disciplined luminance contrast between canvas and cards/ledgers ALREADY satisfies Atmosphere Layer — do **NOT** force noise textures, coordinate stamps, or vignette overlays onto bright commercial pages where pure clarity converts better.
- **Tier 3 Brand Storytelling (`STORYTELLING_GSAP_v4.md`):** Every section surface should express deliberate material atmosphere chosen from:
  - Fine grain / noise overlay (SVG or data-URI, low opacity)
  - Layered transparencies (subtle radial or linear tints, atmospheric vignettes)
  - Hairline structural borders (1px rules that organize space)
  - Material texture belonging to the preset identity (paper, steel, stone, cloth, lacquer)
  - Patterns that emerge from the system itself (index numerals, coordinates, marginalia, baseline grids)

Decorative blobs, decorative gradients, and floating glass remain banned across ALL tiers. Atmosphere must never degrade Hero LCP `opacity: 1`, CTA visibility, WCAG AA contrast, or authentic photo clarity (`LOCAL_PHYSICAL_PROOF`).

## 1.12 Density Definition (Void vs Whitespace)

These two rules are complementary, not contradictory:

- VOID: a section occupying space where a media or interaction element is expected but absent, producing a dead empty band (the "text desert"). VOID IS BANNED.
- WHITESPACE: the internal padding rhythm and spacing between elements inside a healthy composition. WHITESPACE IS REQUIRED (generous vertical padding, breathable gaps).

A page is anti-void when every scroll stop delivers a new visual event or meaningful media. It is anti-cramped when those events breathe. Target both simultaneously. Never fill a void by compressing whitespace, and never create a void in the name of whitespace.

## 1.13 Image Art-Direction Protocol

Photography is the highest-risk element for template and AI-slop detection. Follow:

- Never use generic stock: handshakes, boardrooms, stock "team at laptop", purposeless abstract renders.
- Select imagery that feels documentary or cinematic, with one consistent color grading across the whole site (no mixed white-balance climates).
- Local and industry-specific context beats universal imagery; people match the real market.
- Every image earns a deliberate crop and composition; no image repeats the same crop twice.
- Text over image must maintain AA contrast against the LIGHTEST region of the image (computed, not eyeballed).
- Produce a per-page image brief (subject, mood, grading, crop, aspect) in the output contract instead of leaving image choice open.

---

# 02 — PRESET APPLICATION PROTOCOL

For every preset:

```text
1. Read the source specification.
2. Read the preset-specific visual grammar.
3. Determine page content and user intent.
4. Build the information hierarchy.
5. Choose a composition that obeys the preset grammar.
6. Apply the source typography/color/geometry values.
7. Re-derive any blacklisted fonts and lock the pairing (1.8, 1.9).
8. Apply preset-specific image behavior and the Image Art-Direction Protocol (1.13).
9. Apply preset-specific component behavior.
10. Apply the atmosphere layer and chromatic depth tokens (1.10, 1.11).
11. Apply preset-specific motion behavior.
12. Run the anti-void / whitespace balance check (1.12).
13. Run the distinctiveness tests (grayscale, swap, skeleton).
14. Run the clarity / conversion audit.
```

### Conflict Resolution

When a generic design habit conflicts with a preset rule:

```text
PRESET-SPECIFIC VISUAL GRAMMAR WINS
provided that usability, accessibility, content clarity, Hero LCP opacity-100, and CTA visibility remain intact.
Under Business Clarity Guard (UMKM, Tier 1 LP, Tier 2 Bisnis) or LOCAL_PHYSICAL_PROOF work photos (including Tier 3), light/unobstructed natural photography & clean clarity override dark moody overlays unless explicit client dark-brand polarity is required.
```

---

# 02.1 — STRUCTURAL BINDING MATRIX (ANTI-HOMOGENIZATION GATE)

> **Problem encountered:** when a preset is selected, outputs either look homogeneous across presets OR two clients picking the same preset receive identical wireframes.
> **Solution:** each preset carries a 3-variant `HERO_TOPOLOGY_POOL` plus explicit `RADIUS SCOPE`, `BORDER / DEPTH MODEL`, and `SYMMETRY` bindings. Layer B (identity) extends directly to the DOM while preserving intra-preset entropy across clients.

When STAGE 2 locks a preset, it reads ONLY the matching row below and the single target file `taste-presets/preset_XX.md`, then selects 1 of the 3 `HERO_TOPOLOGY_POOL` variants matched to the client's real copy density and photography.

| # | PRESET (ARCHETYPE) | HERO_TOPOLOGY_POOL (3 Variants) | RADIUS SCOPE | BORDER / DEPTH MODEL | SYMMETRY |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | Product-Tile Whiteout (`SYMMETRICAL_PRODUCT_STAGE`) | `CENTERED_PRODUCT_STAGE | DUAL_SPEC_STAGE_BLEED | ALTERNATING_BAND_SHOWCASE` | card `0px`, button `9999px` | `FLAT_COLOR_BLOCKS` | `SYMMETRICAL` |
| 02 | Haute-Couture Editorial (`EDITORIAL_ASYMMETRY`) | `EDITORIAL_7_5_ATELIER | LOOKBOOK_STAGGERED_SPREAD | RUNWAY_INDEX_MARGINALIA` | card `0px`, button `0px` | `HAIRLINE_BRASS_STACK` | `ASYMMETRICAL` |
| 03 | Global Fintech Precision (`CHROMATIC_MATRIX`) | `RAG_LEFT_CHROMATIC_PANEL | CENTER_FLOAT_CONTEXT_CARDS | DIAGONAL_LEDGER_SPLIT` | card `8px`, button `9999px` | `CHROMATIC_NAVY_SHADOW` | `ASYMMETRICAL` |
| 04 | Modern Issue Trackers Dark Precision (`LUMINANCE_STACK`) | `LUMINANCE_LEDGER_SPLIT | ISSUE_QUEUE_STAGE | KEYBOARD_FIRST_HERO_RAIL` | card `8px`, button `9999px` | `LUMINANCE_STEP_HAIRLINE` | `ASYMMETRICAL` |
| 05 | Avant-Garde Kinetic Brutalism (`BRUTALIST_SPLIT`) | `BRUTAL_COLLAGE_SPLIT | DIAGONAL_POSTER_STACK | EXPOSED_GRID_MANIFESTO` | card `0px`, button `0px` | `HARD_OFFSET_SHADOW_2PX` | `ASYMMETRICAL` |
| 06 | Organic Craft and Warm Living (`ORGANIC_STAGGERED`) | `ORGANIC_OVERLAP_BLEED | CRAFT_WORKBENCH_STAGGER | WARM_STORY_RAIL` | card `24px`, button `9999px` | `WARM_DIFFUSED_ELEVATION` | `ASYMMETRICAL` |
| 07 | Analog Productivity Canvas (`ANALOG_WHISPER`) | `DOC_CENTER_CANVAS | NOTEBOOK_MARGIN_SPLIT | CHAPTER_INDEX_WORKBENCH` | card `12px`, button `9999px` | `WHISPER_HAIRLINE_SHADOW` | `QUASI_SYMMETRICAL` |
| 08 | Athletic High-Impact Monochrome (`MONOCHROME_PUNCH`) | `MEDIA_FULLBLEED_CAPS | SPLIT_ACTION_POSTER | STADIUM_TICKER_STAGE` | card `0px`, button `9999px` | `ZERO_SHADOW_MONOCHROME` | `ASYMMETRICAL` |
| 09 | Commerce Dark Theatre (`THEATRE_SPOTLIGHT`) | `SPOTLIGHT_CENTER_STAGE | KEYNOTE_PRODUCT_SPLIT | CURATED_SHOWCASE_DECK` | card `16px`, button `9999px` | `RADIAL_SPOTLIGHT_HAIRLINE` | `SYMMETRICAL` |
| 10 | Serverless Engineering Minimal (`SHADOW_BORDER_ENGINEER`) | `PIPELINE_RAIL_LEFT | MONOSPACE_DEPLOY_STAGE | ASYM_NODE_GRAPH_SPLIT` | card `8px`, button `9999px` | `1PX_SHADOW_RING` | `ASYMMETRICAL` |
| 11 | Cyber-Aesthetics Dark Mode (`CAD_BLUEPRINT_DARK`) | `CAD_BLUEPRINT_TERMINAL | SCHEMATIC_COORDINATE_SPLIT | MONOCHROME_NODE_LEDGER` | card `4px`, button `4px` | `CAD_GRID_HAIRLINE` | `ASYMMETRICAL` |
| 12 | Swiss Corporate Precision (`REPORT_MATRIX`) | `FORMAL_STAT_LEDGER | BAUHAUS_SOLID_BLOCK_GRID | EXECUTIVE_REPORT_INDEX` | card `4px`, button `4px` | `FLAT_HAIRLINE_OR_2PX_BLOCK` | `ASYMMETRICAL` |
| 13 | Neo-Brutalist Pop (`STICKER_POP`) | `STICKER_COLLAGE_STAGE | POP_ZINE_ASYM_SPLIT | BADGE_TICKET_SHOWCASE` | card `12px`, button `9999px` | `HARD_2PX_OFFSET_POP` | `QUASI_SYMMETRICAL` |
| 14 | Editorial Dark Luxury (`DARK_EDITORIAL_SPLIT`) | `HOSPITALITY_SPLIT_5050 | OFFSET_PORTRAIT_GALLERY | ATELIER_CHAPTER_FOLIO` | card `0px`, button `9999px` | `HAIRLINE_GOLD_DIVISION` | `SYMMETRICAL` |
| 15 | Ultra-Modern Fluid Minimalist (`SIDEBAR_MATRIX`) | `ASYM_8_4_META | COORDINATE_RAIL_SPLIT | CLEAN_TYPO_LEDGER` | card `8px`, button `9999px` | `HAIRLINE_META_RAIL` | `ASYMMETRICAL` |
| 16 | High-End Opulent Gold (`GOLD_HERITAGE_VITRINE`) | `HERITAGE_VITRINE_FRAME | SYMMETRICAL_CREST_STAGE | DUAL_FOLIO_MEDALLION` | card `2px`, button `2px` | `GOLD_BORDER_VITRINE` | `SYMMETRICAL` |
| 18 | Material 3 Expressive (`MATERIAL_TONAL_ELEVATION`) | `TONAL_ELEVATION_STAGE | EXPRESSIVE_CAPSULE_SPLIT | MODULAR_TONAL_DECK` | card `28px`, button `9999px` | `TONAL_SURFACE_STEPS` | `SYMMETRICAL` |
| 19 | Web3 Holographic Cyberpunk (`HOLOGRAPHIC_ORBITAL_HUD`) | `HUD_HOLOGRAPHIC_STAGE | COSMIC_NEBULA_HORIZON | ORBITAL_PROTOCOL_SPLIT` | card `16px`, button `9999px` | `CHROMATIC_AURA_HAIRLINE` | `ASYMMETRICAL` |
| 20 | Playful Geometric Memphis (`MEMPHIS_SHAPES`) | `CENTERED_MEMPHIS_ORNAMENTS | GEOMETRIC_CONFECT_SPLIT | POSTER_BLOCK_CAROUSEL` | card `24px`, button `9999px` | `FLAT_GRAPHIC_SHAPES` | `SYMMETRICAL` |
| 21 | Soft Claymorphism 3D (`CLAY_3D_TACTILE`) | `CLAY_EMBOSS_CENTER | DARK_INFLATABLE_SQUIRCLE_STAGE | TACTILE_FLOATING_DECK` | card `32px`, button `9999px` | `DUAL_INSET_CLAY_BEVEL` | `SYMMETRICAL` |
| 22 | Corporate Executive Authority (`AUTHORITY_MATRIX`) | `LEADER_LEFT_PORTRAIT | BOARDROOM_RULE_INDEX | EXECUTIVE_BRIEF_SPLIT` | card `4px`, button `4px` | `FORMAL_HAIRLINE_RULE` | `ASYMMETRICAL` |
| 23 | Hand-Drawn Indie Sketch (`INDIE_SCRAPBOOK`) | `INDIE_CENTER_SCRIBBLE | SKETCHBOOK_ANNOTATION_SIDEBAR | SCRAPBOOK_PINBOARD_SPLIT` | card `16px`, button `9999px` | `INK_SCRIBBLE_OFFSET` | `QUASI_SYMMETRICAL` |
| 24 | Heavy Industrial Hardware (`HAZARD_STEEL`) | `HAZARD_STRIPE_BANNER | MACHINERY_SPEC_SPLIT | STEEL_PLATE_LEDGER` | card `0px`, button `0px` | `THICK_STEEL_BORDER` | `ASYMMETRICAL` |
| 25 | High-Tech Enterprise Infrastructure (`CIRCUIT_TOPOLOGY`) | `INFRA_TOPOLOGY_RAIL | NETWORK_MATRIX_BAND | UPTIME_SPEC_SHEET_HERO` | card `6px`, button `9999px` | `HAIRLINE_CIRCUIT_PANEL` | `ASYMMETRICAL` |
| 26 | Soft Tactile Neumorphism (`TACTILE_NEUMORPH`) | `NEUMORPH_CENTER_CONSOLE | HARDWARE_DIAL_SPLIT | EXTRUDED_DECK_GRID` | card `20px`, button `9999px` | `SOFT_DUAL_EXTRUDE` | `SYMMETRICAL` |
| 27 | Quiet Luxury Minimal (`WHITESPACE_FIRST`) | `SERIF_WHITESPACE_PAUSE | MONOLITH_RIGHT_CROP | QUIET_FOLIO_BAND` | card `0px`, button `0px` | `ZERO_BORDER_WHITESPACE` | `ASYMMETRICAL` |
| 28 | Soft Editorial (`IMAGE_LED_JOURNAL`) | `SOFT_SPLIT_4555 | JOURNAL_FEATURE_LEAD | DIAPHRAGM_PHOTO_ESSAY` | card `4px`, button `9999px` | `1PX_MICRO_FRAME` | `ASYMMETRICAL` |
| 29 | Organic Modern (`BOTANICAL_MASK`) | `BOTANICAL_MASK_BLEED | ILLUSTRATED_ORGANIC_BLOB_MASK | SOFT_CANOPY_SPLIT` | card `16px`, button `9999px` | `FLAT_CURVED_MASK` | `ASYMMETRICAL` |
| 30 | Swiss Minimal (`ASYMMETRIC_SWISS`) | `LOGIC_GRID_ASYM | SWISS_INDEX_COLUMN_RAIL | OFFSET_SPECIMEN_CANVAS` | card `2px`, button `2px` | `PRECISION_HAIRLINE_GRID` | `ASYMMETRICAL` |
| 31 | Immersive Modern (`CINEMATIC_DEPTH`) | `LAYERED_FULLBLEED_STAGE | PARALLAX_CHAPTER_SPLIT | CINEMATIC_INDEX_COVER` | card `4px`, button `9999px` | `LAYERED_PHOTO_DEPTH` | `SYMMETRICAL` |
| 32 | Curated Stay Photography Bazaar (`PHOTO_BAZAAR`) | `LISTING_BAZAAR_BAR | DESTINATION_MOSAIC_HERO | HOST_STORY_SPLIT` | card `20px`, button `9999px` | `SOFT_PHOTO_CARD_HAIRLINE` | `SYMMETRICAL` |
| 33 | Wise Bold Billboard (`BILLBOARD_SCALE`) | `BILLBOARD_RAG_STAGE | RATE_CALCULATOR_SPLIT | OVERSIZED_TYPE_LEDGER` | card `32px`, button `9999px` | `SOFT_HAIRLINE_BILLBOARD` | `ASYMMETRICAL` |
| 34 | Immersive Audio Compact (`COMPACT_MEDIA_APP`) | `COMPACT_COVER_STAGE | ALBUM_SHELF_SPLIT | TRACKLIST_MEDIA_RAIL` | card `8px`, button `9999px` | `DARK_SURFACE_STEPS` | `SYMMETRICAL` |
| 35 | Retro-Futurist Solar-Punk (`SOLAR_PUNK_BLUEPRINT`) | `VERTICAL_POEM_GRID | SOLAR_BLUEPRINT_RAIL | STAMP_SEAL_ASYM_SPLIT` | card `0px`, button `9999px` | `1PX_BLUEPRINT_DIVISION` | `ASYMMETRICAL` |
| 37 | Spatial Enterprise Layers (`OPAQUE_SPATIAL_DEPTH`) | `SPATIAL_OVERLAP_CENTER | BLEED_EDGE_STAGE_SPLIT | ELEVATED_MODULAR_DECK` | card `16px`, button `9999px` | `OPAQUE_SPATIAL_LAYERS` | `ASYMMETRICAL` |
| 38 | Interactive 3D Teardown (`INDUSTRIAL_BLUEPRINT_STAGE`) | `MONOLITHIC_TEARDOWN_STAGE | EXPLODED_SPEC_SPLIT | HOTSPOT_CALLOUT_RAIL` | card `0px`, button `0px` | `MECHANICAL_HAIRLINE_FLAT` | `SYMMETRICAL` |
| 39 | Monolithic B2B Brutalism (`SLAB_B2B_BRUTALISM`) | `MASSIVE_TYPOGRAPHY_AXIS | SLAB_GRID_MANIFESTO | HIGH_CONTRAST_LEDGER_SPLIT` | card `0px`, button `0px` | `HARSH_2PX_SLAB_BORDER` | `ASYMMETRICAL` |
| 40 | Museum Curatorial Archive (`MUSEUM_CURATORIAL_ARCHIVE`) | `ARCHIVE_PORTRAIT_PLINTH | WABI_SABI_LEFT_RAIL_SIDEBAR | CURATORIAL_PLATE_INDEX` | card `0px`, button `0px` | `FLAT_ARCHIVAL_HAIRLINE` | `ASYMMETRICAL` |
| 41 | Heritage Print Monograph (`PRINT_MONOGRAPH`) | `SPLIT_EDITORIAL_FOLIO | BOOK_SPREAD_COLUMNS | MONOGRAPH_PLATE_COVER` | card `0px`, button `0px` | `PRINT_RULE_FLAT` | `SYMMETRICAL` |
| 42 | Obsidian Cinematic Noir (`CINEMATIC_NOIR`) | `FULL_BLEED_CINEMATIC_NOIR | WIDESCREEN_LETTERBOX_STAGE | FILM_CREDIT_ROLL_HERO` | card `2px`, button `9999px` | `DIFFUSE_VIGNETTE_DEPTH` | `SYMMETRICAL` |
| 43 | Neo-Classic Avant-Garde (`AVANT_GARDE_GALLERY`) | `FREEFORM_TYPOGRAPHY_ARC | OFFSET_COLLAGE_FOLIO | ASYM_RUNWAY_CANVAS` | card `0px`, button `9999px` | `OFFSET_LAYERED_MEDIA` | `ASYMMETRICAL` |
| 44 | Pop-Culture Editorial Maximalism (`POP_MAXIMALISM`) | `DIAGONAL_MAXIMALIST_STAGE | STICKER_BOMB_SHOWCASE | MARQUEE_PRODUCT_BENTO` | card `24px`, button `9999px` | `HEAVY_OFFSET_POP_SHADOW` | `ASYMMETRICAL` |
| 45 | Dark Agency Kinetic Editorial (`KINETIC_AGENCY_DARK`) | `FULL_BLEED_KINETIC_LINES | REEL_MASK_VIEWPORT | INDEX_CASE_STUDY_STAGE` | card `0px`, button `0px` | `ZERO_BORDER_DARK_MASK` | `SYMMETRICAL` |
| 47 | French Interactive Portfolio (`FRENCH_EDITORIAL_FOLIO`) | `EDITORIAL_SPLIT_FLOAT | DISCOVERY_INDEX_STAGE | MARGINALIA_CASE_FOLIO` | card `0px`, button `4px` | `HAIRLINE_PRINT_FLOAT` | `ASYMMETRICAL` |
| 48 | Dark Neon Merch Punk (`NEON_MERCH_PUNK`) | `DARK_STAGE_PRODUCT_FLOAT | POSTER_ZINE_DROP_SPLIT | TICKET_GRID_SHOWCASE` | card `0px`, button `0px` | `RAW_CONTRAST_BORDER` | `ASYMMETRICAL` |
| 49 | Playful EdTech Illustration (`PLAYFUL_EDTECH_WORLD`) | `ILLUSTRATED_SCATTER_HERO | STORYBOOK_LEARNING_SPLIT | MODULE_ISLAND_DECK` | card `20px`, button `9999px` | `BOUNCY_TACTILE_SHADOW` | `SYMMETRICAL` |
| 50 | Risograph Print Editorial (`RISO_OVERPRINT`) | `RISO_OFFSET_MASTHEAD | DUOTONE_ZINE_SPLIT | HALFTONE_ISSUE_INDEX` | card `0px`, button `0px` | `OFFSET_INK_BLOCK_4PX` | `ASYMMETRICAL` |
| 51 | 1-Bit Dithered Monochrome (`DITHER_1BIT_TERMINAL`) | `BITMAP_GRID_TERMINAL | DITHER_POSTER_SPLIT | ASCII_INDEX_CONSOLE` | card `0px`, button `0px` | `1PX_HARSH_PIXEL_SHADOW` | `QUASI_SYMMETRICAL` |
| 52 | Mediterranean Terracotta (`SUN_BAKED_TERRACOTTA`) | `SUN_BAKED_ARCH_GALLERY | TERRACOTTA_COURTYARD_SPLIT | VINEYARD_FOLIO_BAND` | card `16px`, button `9999px` | `WARM_BAKED_HAIRLINE` | `ASYMMETRICAL` |
| 53 | 16-Bit Arcade Cyber (`ARCADE_16BIT`) | `PIXEL_CRUNCH_CABINET | SCOREBOARD_STAGE_SPLIT | CARTRIDGE_SELECT_DECK` | card `0px`, button `0px` | `CHUNKY_4PX_PIXEL_DROP` | `SYMMETRICAL` |
| 54 | Tactile Skeuomorphic Paper (`PAPER_SKEUOMORPH`) | `PAPER_STACK_FOLIO | INDEX_CARD_WORKBENCH | LAYERED_STATIONERY_SPLIT` | card `8px`, button `9999px` | `PHYSICAL_PAPER_DROP` | `ASYMMETRICAL` |
| 55 | Architectural Blueprint and Draft (`BLUEPRINT_DRAFT`) | `DRAFT_GRID_ELEVATION | SECTION_DRAWING_SPLIT | TITLE_BLOCK_SPEC_STAGE` | card `0px`, button `0px` | `1PX_DRAFTING_GRID` | `SYMMETRICAL` |
| 56 | Artisan Tailored Stitch (`TAILORED_STITCH`) | `STITCH_LINE_ATELIER | PATTERN_CUT_SPLIT | WORKSHOP_SWATCH_LEDGER` | card `4px`, button `9999px` | `DASHED_STITCH_BORDER` | `SYMMETRICAL` |
| 57 | Modular Rectilinear Polyomino (`POLYOMINO_MODULAR`) | `POLYOMINO_INTERLOCK_GRID | MODULAR_CRATE_SPLIT | RECTILINEAR_MATRIX_STAGE` | card `0px`, button `0px` | `THICK_BLACK_FLAT_BLOCKS` | `ASYMMETRICAL` |
| 59 | Agentic Command Workspace (`AGENTIC_COMMAND_HUD`) | `COMMAND_HUD_STAGE | SPLIT_TELEMETRY_WORKBENCH | DELEGATED_LOG_STREAM_HERO` | card `8px`, button `8px` | `LOW_GLOW_TERMINAL_HAIRLINE` | `ASYMMETRICAL` |
| 61 | Automotive Radical Subtraction (`RADICAL_SUBTRACTION`) | `FULLBLEED_100VH_SUBTRACTION | SPEC_SHEET_OVERLAY_STAGE | DUAL_TRIM_SHOWCASE_BAND` | card `4px`, button `4px` | `ZERO_SHADOW_FLAT_STAGE` | `SYMMETRICAL` |
| 63 | Rubberhose Neo-Brutalist (`RUBBERHOSE_RETRO_PRINT`) | `SPLIT_LEFT_RUBBERHOSE_MEDIA | COMIC_PANEL_STAGGER | POSTER_INK_SHOWCASE` | card `0px`, button `9999px` | `HARD_INK_OFFSET_BORDER` | `ASYMMETRICAL` |
| 64 | Cozy Claymorphism (`COZY_MATTE_BENTO`) | `COZY_MATTE_BENTO_CANVAS | SOFT_TRAY_STORY_SPLIT | WARM_PILLOW_SHOWCASE` | card `24px`, button `9999px` | `SOFT_MATTE_PILLOW_SHADOW` | `QUASI_SYMMETRICAL` |
| 65 | Neon Cyber-Brutalism (`CYBER_POSTER_BRUTAL`) | `CYBER_POSTER_ASYM_STAGE | SIDEBAR_DIRECTORY_SPLIT | CONDENSED_BILLBOARD_RAIL` | card `2px`, button `2px` | `CRIMSON_HAIRLINE_GLOW` | `ASYMMETRICAL` |
| 66 | Mythic Dark Fantasy (`MYTHIC_FOREST_CHRONICLE`) | `FULL_BLEED_CHRONICLE_STAGE | ILLUMINATED_CODEX_SPLIT | CHAPTER_BANNER_ALCOVE` | card `4px`, button `4px` | `MATTE_FOREST_GOLD_HAIRLINE` | `SYMMETRICAL` |
| 67 | Showa Editorial Grid (`SHOWA_PRINT_BROADSHEET`) | `SHOWA_TABLOID_INDEX | VERTICAL_TICKET_LEDGER | ASYM_PRINT_BROADSHEET` | card `0px`, button `0px` | `1PX_NAVY_INK_WIREFRAME` | `ASYMMETRICAL` |
| 68 | Acid Punk Maximalism (`ACID_PUNK_ZINE`) | `CHAOTIC_OVERLAP_ZINE | ACID_POSTER_SPLIT | COLLAGE_FLYER_STAGE` | card `0px`, button `0px` | `HARD_4PX_BLACK_OFFSET` | `ASYMMETRICAL` |
| 69 | Vibrant Urban Collage (`URBAN_COLLAGE_DIRECTORY`) | `FLOATING_SEARCH_COLLAGE | STREET_ZINE_SPLIT | HIGHLIGHTER_INDEX_BAND` | card `12px`, button `9999px` | `CRISP_PAPER_CARD_SHADOW` | `ASYMMETRICAL` |
| 72 | Midnight Whimsy (`NOCTURNAL_WHIMSY_STAGE`) | `INTERACTIVE_CANVAS_CENTER | FLOATING_RAIL_STORY_SPLIT | CONSTELLATION_CARD_DECK` | card `24px`, button `9999px` | `LUMINOUS_HAIRLINE_MATTE` | `QUASI_SYMMETRICAL` |
| 73 | Archival Fieldwork Monolith (`CIVIC_ARCHIVAL_FIELDWORK`) | `BLEED_100VH_MONOLITH_BOTTOM | CENTERED_ESSAY_THRESHOLD | ASYM_PANORAMA_PLATE` | card `0px`, button `9999px` | `ARCHIVAL_PLATE_BORDERLESS` | `ASYMMETRICAL` |

> *Archived Redundant Clones (8 files moved to `taste-presets/_archive/`, unique twists folded into surviving siblings):* `17->12`, `36->59`, `46->03`, `58->21`, `60->19`, `62->40`, `70->23`, `71->29`. Remaining 64 IDs are unchanged.

## Same-Preset Anti-Clone Protocol (4-Axis Mutation)

Whenever two clients (even in the exact same industry) select the same Preset ID, Stage 2 MUST produce structurally distinct wireframes by mutating across **all 4 axes**:
1. **Hero Topology Selection:** Choose 1 of the 3 archetype-faithful layouts in `hero_topology_pool` based on the client's real visual assets and headline/CTA density (never default blindly to variant 1).
2. **Off-Blacklist Typography Axis:** Choose between `typography` and `typography_alt` (two distinct off-blacklist pairings inside the same typographic archetype) so sibling brands never share the exact same display/body voice.
3. **Brand Color Sovereignty (`brand_override_contract`):** Preserve the preset's light/dark polarity and `depth_model`, while allowing the client's explicit brand hue to override `brand-accent` and subtle surface tint with computed WCAG AA >= 4.5:1 contrast.
4. **Stage 1A Page Grammar & Section Order:** Sequence mid-page and closing sections strictly from Stage 1A Page Grammar and Stage 1B copy capacity; sibling MPA routes must still differ across >= 4 of the 8 Structural Axes in `PAGE_SIGNATURE_MANIFEST`.

**Matrix usage rules:**
1. STAGE 2 must bind the selected `HERO_TOPOLOGY_POOL` variant, `RADIUS SCOPE`, `BORDER / DEPTH MODEL`, and `SYMMETRY` directly into the physical DOM skeleton, not merely swap colors.
2. If multiple routes in a single project share a preset, they must differ across >= 4 axes in `PAGE_SIGNATURE_MANIFEST` (see `02_STAGE_DESIGN_DNA.md` §05).
3. `RADIUS SCOPE` and `BORDER / DEPTH MODEL` override generic habits (a `0px` card preset never receives `rounded-xl`; content cards never receive frosted glass blur spam).

---

# 📂 TASTE PRESETS CATALOG (64 Active Files)

> **CRITICAL (JIT LOADING):** To save context tokens, presets are stored in separate files. You MUST NOT hallucinate preset rules. Based on the user's selection, read ONLY the exact file from `taste-presets/preset_XX.md` BEFORE designing.

- `01` : PRESET 01: Product-Tile Whiteout (Consumer Electronics, Retail Hardware, Gadgets, Direct-to-Consumer) -> **File:** `taste-presets/preset_01.md`
- `02` : PRESET 02: Haute-Couture Editorial (Fashion Atelier, Luxury Retail, Architecture, Editorial Magazine) -> **File:** `taste-presets/preset_02.md`
- `03` : PRESET 03: Global Fintech Precision (Fintech, Payment Gateway, B2B SaaS, API Platform, Digital Banking) -> **File:** `taste-presets/preset_03.md`
- `04` : PRESET 04: Modern Issue Trackers Dark Precision (Productivity Tools, Developer Software, Dark-Mode SaaS, Engineering Teams) -> **File:** `taste-presets/preset_04.md`
- `05` : PRESET 05: Avant-Garde Kinetic Brutalism (Creative Agency, Design Studio, Art Exhibition, Cultural Festival) -> **File:** `taste-presets/preset_05.md`
- `06` : PRESET 06: Organic Craft and Warm Living (Specialty Coffee, F&B Hospitality, Artisan Goods, Wellness Studio) -> **File:** `taste-presets/preset_06.md`
- `07` : PRESET 07: Analog Productivity Canvas (Productivity Apps, Knowledge Base, EdTech, Studio Documentation) -> **File:** `taste-presets/preset_07.md`
- `08` : PRESET 08: Athletic High-Impact Monochrome (Sports Brand, Streetwear, Performance Gym, Active Apparel) -> **File:** `taste-presets/preset_08.md`
- `09` : PRESET 09: Commerce Dark Theatre (Premium E-Commerce, Flagship Retail, Live Events, Consumer Tech) -> **File:** `taste-presets/preset_09.md`
- `10` : PRESET 10: Serverless Engineering Minimal (DevOps Platform, Cloud Hosting, Developer Tools, Open Source) -> **File:** `taste-presets/preset_10.md`
- `11` : PRESET 11: Cyber-Aesthetics Dark Mode (Cybersecurity, Deep Tech, Hardware Firmware, Security Audits) -> **File:** `taste-presets/preset_11.md`
- `12` : PRESET 12: Swiss Corporate Precision (Banking, Law Firm, Management Consulting, Public Infrastructure) -> **File:** `taste-presets/preset_12.md`
- `13` : PRESET 13: Neo-Brutalist Pop (Gen-Z Consumer Apps, Creator Economy, Marketing Agency, Indie Startups) -> **File:** `taste-presets/preset_13.md`
- `14` : PRESET 14: Editorial Dark Luxury (Fine Jewelry, Luxury Hospitality, Private Lounge, Bespoke Architecture) -> **File:** `taste-presets/preset_14.md`
- `15` : PRESET 15: Ultra-Modern Fluid Minimalist (Design Agency, Modern SaaS, Creative Tech, Product Studio) -> **File:** `taste-presets/preset_15.md`
- `16` : PRESET 16: High-End Opulent Gold (Wealth Management, Haute Horlogerie, Luxury Real Estate, Private Memberships) -> **File:** `taste-presets/preset_16.md`
- `18` : PRESET 18: Material 3 Expressive (Consumer Apps, Community Platforms, Mobile Utilities, Health Tech) -> **File:** `taste-presets/preset_18.md`
- `19` : PRESET 19: Web3 Holographic Cyberpunk (Web3 Protocol, Gaming Ecosystem, Aerospace Tech, AI Research Labs) -> **File:** `taste-presets/preset_19.md`
- `20` : PRESET 20: Playful Geometric Memphis (EdTech, Kids Brands, Event Organizers, Creative F&B) -> **File:** `taste-presets/preset_20.md`
- `21` : PRESET 21: Soft Claymorphism 3D (Casual Gaming, Mobile Fintech, Consumer Apps, Creative Tech) -> **File:** `taste-presets/preset_21.md`
- `22` : PRESET 22: Corporate Executive Authority (Corporate Holding, M&A Advisory, Enterprise Consulting, Maritime & Energy) -> **File:** `taste-presets/preset_22.md`
- `23` : PRESET 23: Hand-Drawn Indie Sketch (Indie Maker, Artisan Bakery, Personal Blog, Creative Portfolio, EdTech) -> **File:** `taste-presets/preset_23.md`
- `24` : PRESET 24: Heavy Industrial Hardware (Manufacturing, Heavy Machinery, Logistics Fleet, Construction Engineering) -> **File:** `taste-presets/preset_24.md`
- `25` : PRESET 25: High-Tech Enterprise Infrastructure (Enterprise IT, Cloud Architecture, Data Centers, Telecom Networks) -> **File:** `taste-presets/preset_25.md`
- `26` : PRESET 26: Soft Tactile Neumorphism (Smart Home, IoT Dashboards, Audio Hardware, Premium Appliances) -> **File:** `taste-presets/preset_26.md`
- `27` : PRESET 27: Quiet Luxury Minimal (High-End Spa, Boutique Hotel, Artisan Ceramics, Minimalist Fashion) -> **File:** `taste-presets/preset_27.md`
- `28` : PRESET 28: Soft Editorial (Digital Magazine, Photography Portfolio, Interior Design, Culture Journal) -> **File:** `taste-presets/preset_28.md`
- `29` : PRESET 29: Organic Modern (Skincare, Organic Food, Eco Brands, Botanical Architecture, Parks & Daycare) -> **File:** `taste-presets/preset_29.md`
- `30` : PRESET 30: Swiss Minimal (Architecture Firm, Graphic Design Bureau, Typography Studio, Urban Analytics) -> **File:** `taste-presets/preset_30.md`
- `31` : PRESET 31: Immersive Modern (Travel Luxury, Automotive, Film Production, Spatial Showcase) -> **File:** `taste-presets/preset_31.md`
- `32` : PRESET 32: Curated Stay Photography Bazaar (Property Listing, Travel Marketplace, Curated Stays, UMKM Catalog) -> **File:** `taste-presets/preset_32.md`
- `33` : PRESET 33: Wise Bold Billboard (Challenger Banks, Consumer Fintech, Disruptive Startups, Direct Retail) -> **File:** `taste-presets/preset_33.md`
- `34` : PRESET 34: Immersive Audio Compact (Music & Audio Apps, Podcast Networks, Entertainment, Creator Platforms) -> **File:** `taste-presets/preset_34.md`
- `35` : PRESET 35: Retro-Futurist Solar-Punk (AI Conference, Speculative Design, Research Think Tank, Future Tech) -> **File:** `taste-presets/preset_35.md`
- `37` : PRESET 37: Spatial Enterprise Layers (Enterprise Cloud, Cybersecurity, Next-Gen Infrastructure, Spatial Computing) -> **File:** `taste-presets/preset_37.md`
- `38` : PRESET 38: Interactive 3D Teardown (Hardware Tech, Automotive Engineering, Robotics, Industrial Manufacturing) -> **File:** `taste-presets/preset_38.md`
- `39` : PRESET 39: Monolithic B2B Brutalism (Venture Capital, Enterprise B2B, Disruptive Startups, Logistics Tech) -> **File:** `taste-presets/preset_39.md`
- `40` : PRESET 40: Museum Curatorial Archive (Art Galleries, Museums, Boutique Hospitality, Fine Dining, Architecture) -> **File:** `taste-presets/preset_40.md`
- `41` : PRESET 41: Heritage Print Monograph (Publishing Houses, Think Tanks, Legal Firms, Architectural Monographs) -> **File:** `taste-presets/preset_41.md`
- `42` : PRESET 42: Obsidian Cinematic Noir (Premium Entertainment, Luxury Automotive, Film Studios, Flagship Agencies) -> **File:** `taste-presets/preset_42.md`
- `43` : PRESET 43: Neo-Classic Avant-Garde (Creative Studios, Boutique Perfume, Contemporary Fashion, Art Direction) -> **File:** `taste-presets/preset_43.md`
- `44` : PRESET 44: Pop-Culture Editorial Maximalism (Subscription Box, Youth E-Commerce, Book Club, Beverage & FMCG) -> **File:** `taste-presets/preset_44.md`
- `45` : PRESET 45: Dark Agency Kinetic Editorial (Creative Agency, Branding Studio, Motion Design House, Luxury B2B) -> **File:** `taste-presets/preset_45.md`
- `47` : PRESET 47: French Interactive Portfolio (Interactive Designer, Art Director, Motion Studio, Boutique Agency) -> **File:** `taste-presets/preset_47.md`
- `48` : PRESET 48: Dark Neon Merch Punk (Music Merch, Concert & Festival, Streetwear Drop, Indie Gaming) -> **File:** `taste-presets/preset_48.md`
- `49` : PRESET 49: Playful EdTech Illustration (EdTech, Children Education, E-Learning, Tutoring Platform) -> **File:** `taste-presets/preset_49.md`
- `50` : PRESET 50: Risograph Print Editorial (Print Studios, Independent Publishers, Art Collectives, Cultural Zines) -> **File:** `taste-presets/preset_50.md`
- `51` : PRESET 51: 1-Bit Dithered Monochrome (Hacker Zines, Retro Tech, Cypherpunk Tools, Indie Software) -> **File:** `taste-presets/preset_51.md`
- `52` : PRESET 52: Mediterranean Terracotta (Boutique Hospitality, Artisan Ceramics, Natural Wine, Mediterranean Dining) -> **File:** `taste-presets/preset_52.md`
- `53` : PRESET 53: 16-Bit Arcade Cyber (Retro Gaming, Indie Game Studios, Esports Events, Creative Hackathons) -> **File:** `taste-presets/preset_53.md`
- `54` : PRESET 54: Tactile Skeuomorphic Paper (Notebooks & Stationery, Analog Productivity, Craft Publishing, Cafe Menus) -> **File:** `taste-presets/preset_54.md`
- `55` : PRESET 55: Architectural Blueprint and Draft (Architecture Firms, Civil Engineering, CAD Software, Industrial Design) -> **File:** `taste-presets/preset_55.md`
- `56` : PRESET 56: Artisan Tailored Stitch (Bespoke Tailoring, Leather Goods, Heritage Craft, Luxury Workshops) -> **File:** `taste-presets/preset_56.md`
- `57` : PRESET 57: Modular Rectilinear Polyomino (Logistics Platforms, Modular Storage, Puzzle Games, Industrial Systems) -> **File:** `taste-presets/preset_57.md`
- `59` : PRESET 59: Agentic Command Workspace (AI Agents, Executive Copilots, LLM Infrastructure, B2B Data Platforms) -> **File:** `taste-presets/preset_59.md`
- `61` : PRESET 61: Automotive Radical Subtraction (Electric Vehicles, High-End Mobility, Industrial Hardware, Clean Energy) -> **File:** `taste-presets/preset_61.md`
- `63` : PRESET 63: Rubberhose Neo-Brutalist (Streetwear, Craft Beverage, Indie Studios, Creative Campaigns) -> **File:** `taste-presets/preset_63.md`
- `64` : PRESET 64: Cozy Claymorphism (Wellness Brands, Craft Bakery, Lifestyle Apps, Pet Care) -> **File:** `taste-presets/preset_64.md`
- `65` : PRESET 65: Neon Cyber-Brutalism (Nightlife Events, Esports Teams, Tech Wear, Underground Media) -> **File:** `taste-presets/preset_65.md`
- `66` : PRESET 66: Mythic Dark Fantasy (Game Studios, Tabletop & Fantasy, Craft Mead & Spirits, Book Launches) -> **File:** `taste-presets/preset_66.md`
- `67` : PRESET 67: Showa Editorial Grid (Specialty Food, Independent Publishing, Vintage Retail, Artisan Goods) -> **File:** `taste-presets/preset_67.md`
- `68` : PRESET 68: Acid Punk Maximalism (Music Festivals, Street Culture, Experimental Art, Subculture Apparel) -> **File:** `taste-presets/preset_68.md`
- `69` : PRESET 69: Vibrant Urban Collage (City Guides, Local Discovery, Food Festivals, Creative Directories) -> **File:** `taste-presets/preset_69.md`
- `72` : PRESET 72: Midnight Whimsy (Interactive Exhibits, Creative AI Tools, Astrology & Wellness, Indie Games) -> **File:** `taste-presets/preset_72.md`
- `73` : PRESET 73: Archival Fieldwork Monolith (Environmental Foundations, Cultural Heritage Trusts, Conservation Archives, Civic Land Initiatives) -> **File:** `taste-presets/preset_73.md`

> *Archived Redundant Clones (8 files moved to `taste-presets/_archive/`, unique twists folded into surviving siblings):* `17->12`, `36->59`, `46->03`, `58->21`, `60->19`, `62->40`, `70->23`, `71->29`. Remaining 64 IDs are unchanged.

---

# 03 — CROSS-PRESET DESIGN AUDIT

Before delivery, compare the generated page against the other presets.

## A. Homogeneity Test

Ask:

- Does this preset use the same hero structure as another preset?
- Does it use the same card pattern?
- Does it use the same section rhythm?
- Does it use the same alignment strategy?
- Does it use the same image treatment?
- Does it use the same whitespace density?
- Does it use the same motion pattern?

If YES without a content-based reason, redesign the composition.

## B. Grayscale Test

Convert the visual concept to grayscale.

The following must still communicate the preset:

```text
spatial structure
typographic behavior
image behavior
component geometry
depth model
visual rhythm
```

If only the colors identify the preset, the design has failed.

## C. Swap Test

Imagine replacing the preset palette with another preset's palette.

> If the page still looks essentially the same, the preset identity is too weak.

## D. Skeleton Test

Remove:

- colors
- images
- shadows
- decorative graphics

Keep only:

- boxes
- text blocks
- spacing
- alignment
- proportions

The preset should still have a recognizable composition.

---

# 04 — CLARITY / USER SATISFACTION AUDIT

## Clarity

```text
[ ] What does the business do?
[ ] Who is it for?
[ ] What is the primary value?
[ ] What is the next action?
[ ] Is the reading order obvious?
```

## Conversion

```text
[ ] One primary CTA
[ ] CTA is easy to locate
[ ] CTA language matches user intent
[ ] Secondary action is subordinate
[ ] No competing CTA hierarchy
```

## User Satisfaction

```text
[ ] Navigation is understandable
[ ] Important information is easy to find
[ ] Content is scannable
[ ] Visuals support comprehension
[ ] Mobile order is intentional
[ ] Motion does not interrupt the task
```

## Trust

```text
[ ] Claims are supported
[ ] Numbers are real or clearly marked as examples
[ ] No fake testimonials
[ ] No fake client logos
[ ] No invented certifications
```

---

# 05 — MASTER RULE

> **CLARITY IS UNIVERSAL. VISUAL GRAMMAR IS NOT.**

> **Do not make every preset safe in the same way. Make every preset intentional in its own way.**

> **A preset is successful when its identity survives grayscale, palette swapping, and component removal.**

> **Design for the visitor's decision, while preserving the preset's distinct visual language.**

---
