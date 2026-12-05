# 🔴 MANDATORY: READ THIS ENTIRE FILE BEFORE EXECUTION

> **If you are an AI implementing one of the presets below:**
>
> 1. **Read §00 — EXECUTION CONTRACT** — understand the two layers (Layer A universal, Layer B preset identity)
> 2. **Read §01 — UNIVERSAL RULES** — especially Rule 1.6 (distinctiveness), 1.7 (anti-homogenization), 1.8 (font blacklist), 1.9 (font pairing), 1.10 (chromatic shadow), 1.11 (atmosphere layer), 1.12 (void vs whitespace), 1.13 (image art-direction)
> 3. **Read §02.1 — STRUCTURAL BINDING MATRIX** — extract the `HERO TOPOLOGY LOCK`, `RADIUS SCOPE`, `BORDER/DEPTH MODEL`, and `SYMMETRY` for the selected preset. Make this the mandatory DOM skeleton.
> 4. **Read the selected preset specification** — extract all exact values: font, weight, size, line-height, letter-spacing, shadow, radius, spacing
> 5. **Read the CSS/TAILWIND IMPLEMENTATION RULE** below — ensure all tokens are encoded, not just colors
> 6. **Only then, execute**

> ⛔ **FORBIDDEN** to generate HTML/CSS without reading the preset rules and specs first.
> ⛔ **FORBIDDEN** to use Tailwind default values (rounded-xl, shadow-lg, font-bold) without checking if they align with the preset.
> ⛔ **FORBIDDEN** to generate identical layouts for different presets.

---

# ⚠️ CSS / TAILWIND IMPLEMENTATION RULE

> **Replacing colors alone is NOT enough. CSS must encode all preset tokens.**

If the implementation only replaces `bg-blue-600` → `bg-purple-600`, the result is
**49 identical websites with different colors** — not 49 different designs.

## Tokens that MUST be encoded into CSS/Tailwind per preset

```
✅ Color System  → MANDATORY OKLCH DESIGN TOKENS. Define `--brand-hue` in `@theme` and derive all palette colors (`color-primary`, `color-background`, `color-muted`, `color-border`) mathematically via `oklch(lightness chroma var(--brand-hue))`. FORBIDDEN to hardcode standalone HEX strings without semantic system mapping.
✅ Opacity v4     → /8 (8%), /12 (12%), /50 (50%), /80 (80%) — NOT decimal bracket /[0.08]
✅ Font Family    → font-[Outfit], font-[Caveat], font-[Oswald] — NOT default Inter/PJS
✅ Font Weight    → font-light (300) / font-black (900) — not just font-bold
✅ Font Size      → text-[56px], text-[80px] — exact values from spec
✅ Line Height    → leading-[0.85], leading-[1.07] — CRITICAL, often overlooked
✅ Letter Spacing → tracking-[-2.0px], tracking-[0.25em] — differentiator for typographic feel
✅ Border Radius  → rounded-[0px] vs rounded-[32px] vs rounded-[255px_15px_225px_15px]
✅ Shadow Model   → DO NOT use generic shadow-lg; use custom shadow per preset:
                    chromatic navy / hard offset / extruded+inset / shadow-as-ring
✅ Gap & Padding  → gap-[16px], py-[56px] — values from spacing tokens
✅ Layout Topology → MUST follow HERO TOPOLOGY LOCK from §02.1:
                    clip-path diagonal (05), sticky 8/4 grid (15),
                    blob-mask (29), 50/50 split (14), etc.
✅ Depth Model    → physical border vs shadow-ring vs luminance-step vs zero-shadow
```

## Example: 3 presets with the SAME structure, DIFFERENT CSS

```html
<!-- ✅ PRESET 03 — Global Payment Leaders: weight 300, chromatic navy shadow -->
<h1 class="text-[56px] font-light leading-[1.08] tracking-[-1.4px] text-[#061B31]">
<div style="box-shadow: 0 30px 60px -12px rgba(50,50,93,0.25), 0 18px 36px -18px rgba(0,0,0,0.3)">

<!-- ✅ PRESET 10 — Top Serverless Platforms: tracking -2.0px, shadow REPLACES border -->
<h1 class="text-[52px] font-semibold leading-[1.08] tracking-[-2.0px] text-[#171717]">
<div style="box-shadow: 0 0 0 1px rgba(0,0,0,0.08)">  <!-- NO border property -->

<!-- ✅ PRESET 25 — Infra: dark canvas, circuit border rgba (Tailwind v4: border-[#0EA5E9]/20) -->
<section class="bg-[#030712]">
<h1 class="text-[42px] font-bold leading-[1.05] tracking-[-0.5px] text-[#F9FAFB]">
<div class="border border-[#0EA5E9]/20 shadow-[0_4px_16px_rgba(14,165,233,0.1)]">
```

## Design Tokens (OKLCH) Mathematics

When building the `@theme` block, define your palette off a core hue to allow instant global re-theming, as established by modern CSS-first design systems. Example syntax for AI generation:
```css
@theme {
  --brand-hue: 250; /* The singular knob that controls the whole palette */
  --color-primary: oklch(0.6 0.2 var(--brand-hue));
  --color-bg-base: oklch(0.99 0.01 var(--brand-hue));
  --color-text-base: oklch(0.15 0.02 var(--brand-hue));
  --color-border-subtle: oklch(0.88 0.015 var(--brand-hue));
}
```

## Hard Rules

```
❌ FORBIDDEN: TAILWIND V3 SYNTAX (decimal brackets /[0.08], /[0.12], shadow-sm, outline-none, aspect-[16/9]). Must use v4 integer percentages: /8, /12, /50, shadow-xs, outline-hidden, aspect-video.
❌ FORBIDDEN: rounded-xl on presets with 0px card radius
❌ FORBIDDEN: generic shadow-lg/shadow-md — must use custom shadow according to the preset\'s depth model
❌ FORBIDDEN: font-bold as default — weight must follow the spec (some are 300, some are 900)
❌ FORBIDDEN: default hero layout (flex gap-8) — must follow HERO TOPOLOGY LOCK §02.1
❌ FORBIDDEN: replacing blacklisted fonts (Inter, PJS, Geist, DM Sans display) without a substitute
❌ FORBIDDEN: EYEBROW / PILL / BADGE / LABEL OF ANY KIND ABOVE HEADING on any preset. The Heading MUST lead as the first element in the container.
❌ FORBIDDEN: Em-Dash (—) and En-Dash (–) on any preset. FORBIDDEN to insert hanging hyphens ( - ) or artificial punctuation as lazy substitutes. Rewrite sentences naturally, straightforwardly, and flowing seamlessly.
```

---

# List of Preset Names

| #  | Preset Name | Industry Recommendation |
|----|-------------|----------------------|
| 01 | Product-tile whiteout | Consumer Electronics, Retail, Gadgets, Premium E-Commerce |
| 02 | Haute-couture editorial | Fashion, Luxury, Architecture, High-End Magazine |
| 03 | Global Payment Leaders fintech precision | Fintech, B2B SaaS, Developer Tools, API Services |
| 04 | Modern Issue Trackers dark precision | Productivity Tools, Enterprise Software, Dark-mode SaaS |
| 05 | Avant-garde kinetic brutalism | Creative Agency, Design Studio, Art Exhibition |
| 06 | Organic craft & warm living | F&B, Specialty Coffee, Artisan Goods, Wellness |
| 07 | Analog Productivity Canvas | Productivity Apps, Knowledge Base, EdTech, Cozy Tech |
| 08 | Athletic High-Impact Monochrome | Sports, Streetwear, Fitness Gym, High-Energy Brands |
| 09 | Commerce Dark Theatre | Premium E-Commerce, Fashion, Event/Concert |
| 10 | Top Serverless Platforms engineering minimal | DevOps, Hosting, Tech Infrastructure, Open Source |
| 11 | Cyber-aesthetics dark mode | Cybersecurity, Crypto, Gaming, Deep Tech |
| 12 | Swiss corporate precision | Banking, Law Firm, Insurance, Management Consulting |
| 13 | Neo-brutalist pop | Gen-Z Tech, Creative Apps, Marketing Agency, Startups |
| 14 | Editorial dark luxury | High-end Jewelry, Automotive, Luxury Hospitality, Watches |
| 15 | Ultra-modern fluid minimalist | Tech Startup, Design Agency, Modern SaaS |
| 16 | High-end opulent gold | Wealth Management, Premium Real Estate, Exclusive Memberships |
| 17 | Pure swiss flat design | Government, Public Services, Utility, Healthcare |
| 18 | Material 3 Expressive (M3) | Android Apps, Consumer Tech, Dashboard UI |
| 19 | Web3 holographic cyberpunk | Web3, NFT, Metaverse, AI Startups |
| 20 | Playful geometric memphis | EdTech, Kids Products, Playful Startups, Event Organizer |
| 21 | Soft claymorphism 3d | Casual Gaming, FinTech Apps, Consumer Apps |
| 22 | Corporate executive authority | Corporate Holding, M&A Advisory, Enterprise Consulting |
| 23 | Hand-drawn indie sketch | Indie Maker, Personal Blog, Craft Goods, Creative Portfolio |
| 24 | Heavy industrial hardware | Manufacturing, Heavy Machinery, Logistics, Construction |
| 25 | High-tech enterprise infrastructure | Enterprise IT, Cloud Architecture, Data Centers |
| 26 | Soft tactile neumorphism | Smart Home, IoT Dashboards, Premium Appliances |
| 27 | Quiet luxury minimal | High-end Spa, Boutique Hotel, Artisan Ceramics, Minimalist Fashion |
| 28 | Soft editorial | Digital Magazine, Journalism, Photography Portfolio, Culture Blog |
| 29 | Organic modern | Skincare, Organic Food, Sustainable Brands, Interior Design |
| 30 | Swiss minimal | Architecture Firm, Graphic Design Portfolio, Typography Studio |
| 31 | Immersive modern | Travel, Automotive, Film Production, VR/AR Showcase |
| 32 | Curated Stay Photography Bazaar | Property Listing, Travel, Marketplace, Hospitality |
| 33 | Wise bold billboard | Challenger Banks, Fin-fluencer, Disruptive Startups |
| 34 | Immersive Audio Compact | Music/Audio App, Entertainment, Mobile-first Services |
| 35 | Retro-futurist solar-punk | AI Conference, Future Tech, Think Tank, Speculative Design |
| 36 | Agentic AI Workspace | B2B SaaS, AI Platforms, Data Analytics, Fintech |
| 37 | Spatial Enterprise Glass | Enterprise Cloud, Cybersecurity, Next-Gen Infrastructure |
| 38 | Interactive 3D Teardown | Hardware Tech, Automotive, Manufacturing, Robotics |
| 39 | Monolithic B2B Brutalism | B2B Services, Venture Capital, Disruptive Startups |
| 40 | Museum Curatorial Archive | Luxury Fashion, Art Galleries, Boutique Hospitality |
| 41 | Heritage Print Monograph | Publishing, Think Tanks, Legal Firms, Architects |
| 42 | Obsidian Cinematic Noir | Premium Entertainment, Luxury Automotive, High-End Agencies |
| 43 | Neo-Classic Avant-Garde | Creative Studios, Fashion Brands, Boutique Perfume |
| 44 | Pop-Culture Editorial Maximalism | Subscription Box, E-commerce, Book Club, Youth Brand, FMCG |
| 45 | Dark Agency Kinetic Editorial | Creative Agency, Branding Studio, Motion Design House, Luxury B2B |
| 46 | Fintech Product Clarity | Fintech, Payment Gateway, B2B SaaS, API Platform, Digital Banking |
| 47 | French Interactive Portfolio | Creative Portfolio, Interactive Designer, Motion Studio, Art Director, Creative Agency |
| 48 | Dark Neon Merch Punk | Music Merch, Artist Brand, Concert/Festival, Streetwear, Independent Creator, Gaming |
| 49 | Playful EdTech Illustration | EdTech, Children Education, Workforce Training, E-Learning, Non-Profit Education, Tutoring Platform |
| 50 | Risograph Print Editorial | Zines, Indie Publishing, Art Festivals |
| 51 | 1-Bit Dithered Monochrome | Hacker Zines, Retro Tech, Cypherpunk |
| 52 | Mediterranean Terracotta | Boutique Hospitality, Artisan Ceramics, Natural Wine |
| 53 | 16-Bit Arcade Cyber | Retro Gaming, Web3, Indie Hackers |
| 54 | Tactile Skeuomorphic Paper | Notebooks, Analog Productivity, Publishing |
| 55 | Architectural Blueprint & Draft | Architecture Firms, Engineering, CAD Software |
| 56 | Artisan Tailored Stitch | Haute Couture, Heritage Craft, Leather Goods |
| 57 | Modular Rectilinear Polyomino | Logistics, Puzzle Games, Storage Solutions |
| 58 | Tactile Inflatable Claymorphism | 3D Animation, Casual Games, Creative Studios |
| 59 | Agentic Command Workspace | AI Agents, Copilots, LLM Infrastructure |
| 60 | Deep Cosmic Nebula Spatial | Aerospace, Orbital Research, Deep Tech |
| 61 | Automotive Radical Subtraction | EV, High-End Mobility, Premium Hardware |

---

# dniWebCraft — 61 Distinctive Design Presets
## Objective Anti-Slop Design System — Visual Grammar Edition

> Version: `superdesign-alpha-visual-grammar-v2`
>
> Source basis: the original 49-preset seed specification supplied for this project. The original technical values are preserved as the source-of-truth layer. fileciteturn6file0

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
- You are FORBIDDEN from using a "standard template" mental model (e.g., standard "Hero left text, right image", standard "3-column generic bento card").
- The specific grid geometry, layout asymmetry, image placement, overlap, and whitespace rhythm MUST be dynamically synthesized based on the *semantic context of the client's actual copywriting* from Stage 1B.
- A FinTech client and a Bakery client using the exact same "Minimalist Preset" must have completely unrecognizable layouts from each other.
- Use advanced CSS grid layouts (e.g., interlocking grids, masonry, horizontal scrolling sections, overlapping absolute elements) to guarantee layout entropy.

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

## 1.11 Atmosphere Layer Law (Never Flat Surface)

No section may default to a flat solid background. Every section surface must carry at least one atmosphere layer chosen from:

- Fine grain / noise overlay (SVG or data-URI, low opacity)
- Layered transparencies (subtle radial or linear tints, atmospheric vignettes)
- Hairline structural borders (1px rules that organize space)
- Material texture belonging to the preset identity (paper, steel, stone, cloth, lacquer)
- Patterns that emerge from the system itself (index numerals, coordinates, marginalia, baseline grids)

Decorative blobs, decorative gradients, and floating glass remain banned. The atmosphere must read as material, not decoration, and must never compete with the primary message (Layer A quality: clarity).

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
provided that usability, accessibility, and content clarity remain intact.
```

---

# 02.1 — STRUCTURAL BINDING MATRIX (ANTI-HOMOGENIZATION GATE)

> **Problem encountered:** when a preset is selected, the results for all presets look homogeneous; only the colors change. The cause: STAGE 2 defaults to a single "editorial stage" and only copies color/typography tokens.
> **Solution:** each preset MUST be rendered using the structural fingerprint below, not just a color skin. Layer B (identity) must extend to the DOM.

When STAGE 2 locks a preset, it must read the corresponding preset row and make it the `MANDATORY_DYNAMIC_DOM_SKELETON`. Two presets must not produce the same Hero silhouette. The `HERO TOPOLOGY LOCK` column is the strictest differentiator.

```text
#   | PRESET (ARKETIPE)                   | HERO TOPOLOGY LOCK                      | RADIUS SCOPE             | BORDER / DEPTH MODEL            | SYMMETRY
01  | Product-tile whiteout               | CENTERED_STAGE: headline above, pair | card 0px (flat)          | no border, no shadow,      | SYMMETRICAL
    | (SYMMETRICAL_STAGE)                 | pill buttons, product bleeding downwards    | pill 9999px              | elevation via intersecting color blocks   |
02  | Haute-couture editorial             | EDITORIAL_7_5: 7-column narrative left,    | card 0px                 | hairline 1px brass, no shadow,   | ASYMMETRICAL
    | (EDITORIAL_ASYMMETRY)               | 5-column 4:5 photo frame + archive stamp      | all 0px                | stacked photo frames              |
03  | Global Payment Leaders fintech precision            | RAG_LEFT_TECH: thin 300 text left,     | card 8px                 | hairline + chromatic blue        | ASYMMETRICAL
    | (CHROMATIC_MATRIX)                  | technical mockup panel right (chromatic)   | pill 9999px              | multi-layer navy shadow          |
04  | Modern Issue Trackers dark precision               | DARK_LUMINANCE: dark canvas, text left, | card 8px                 | border rgba(255,255,255,0.08),   | ASYMMETRICAL
    | (LUMINANCE_STACK)                   | app screenshot right, luminance step    | pill 9999px              | no drop-shadow                |
05  | Avant-garde kinetic brutalism       | BRUTAL_COLLAGE: skewed headline + block    | all 0px                | 2px black border + hard offset   | ASYMMETRICAL
    | (BRUTALIST_SPLIT)                   | diagonal clip-path + B/W photo frame     |                          | shadow 4px 4px 0                 |
06  | Organic craft & warm living         | ORGANIC_OVERLAP: headline top left,    | card 24px                | no hard border, soft shadow   | ASYMMETRICAL
    | (ORGANIC_STAGGERED)                 | photo extending outwards (negative margin)  | pill 9999px              | diffused warm                     |
07  | Analog Productivity Canvas                  | DOC_CENTER: bold headline, mockup       | card 12px                | whisper border 1px + whisper     | QUASI-SYMMETRICAL
    | (ANALOG_WHISPER)                    | framed architecture, section          | pill 9999px              | shadow (felt, not seen)          |
    |                                    | alternating white/cream                   |                          |                                  |
08  | Athletic High-Impact Monochrome            | MEDIA_FULLBLEED: full-bleed action photo,  | photo 0px, control 40px   | no shadow, pure monochrome,    | ASYMMETRICAL
    | (MONOCHROME_PUNCH)                  | 80-96px caps overlaying media              |                          | thin gradient overlay only      |
09  | Commerce Dark Theatre                | SPOTLIGHT_CENTER: dark canvas, headline | card 16px                | radial cardinal glow, border      | SYMMETRICAL
    | (THEATRE_SPOTLIGHT)                 | featherlight 80px in center spotlight   | pill 9999px              | thin-green, neon green accent    |
10  | Top Serverless Platforms engineering minimal          | RAG_LEFT_RING: text left, tech module | card 8px                 | 1px shadow ring replacing     | ASYMMETRICAL
    | (SHADOW_BORDER)                     | right, 3-step workflow pipeline        | pill 9999px              | physical border                     |
11  | Cyber-aesthetics dark mode          | BLUEPRINT_GRID: dark canvas + grid      | card 12px                | thin technical grid lines, glow     | ASYMMETRICAL
    | (BLUEPRINT_GRID)                    | technical 32px, cyan glow headline,        | pill 9999px              | cyan/magenta on focus          |
    |                                    | terminal badge panel corner              |                          |                                  |
12  | Swiss corporate precision           | FORMAL_LEFT_STAT: formal headline left, | card 4px                 | 1px hairline, tabular data        | ASYMMETRICAL
    | (REPORT_MATRIX)                     | 1 giant stat, corporate photo right| pill 9999px              | bank-like                        |
13  | Neo-brutalist pop                   | STICKER_COLLAGE: headline inside box    | card 12px                | 2px sticker border + offset      | QUASI-SYMMETRICAL
    | (STICKER_POP)                       | sticker skewed -2°, skewed polaroid photo | pill 9999px              | shadow pop                       |
14  | Editorial dark luxury               | SPLIT_5050: full-bleed vertical split,  | card 0px                 | 1px gold border, atmospheric photo, | SYMMETRICAL
    | (DARK_EDITORIAL)                    | left photo, right gold-framed text   | pill 9999px              | no shadow                        |
15  | Ultra-modern fluid minimalist       | ASYM_8_4_META: 8-column grid headline+CTA| card 8px                 | thin hairline, sticky sidebar    | ASYMMETRICAL
    | (SIDEBAR_MATRIX)                    | 4-column technical metadata + coordinates     | pill 9999px              | metadata                         |
16  | High-end opulent gold               | GOLD_CENTERED_BOX: centered headline    | card 2px                 | 4-sided gold frame, photo         | SYMMETRICAL
    | (GOLD_FRAMING)                      | framed in gold, gold-framed photo    | pill 2px                 | framed in gold, opulent serif      |
17  | Pure swiss flat design              | SOLID_BLOCK_TEXT: solid color block,     | all 0px                | bold 2px border, no photo      | SYMMETRICAL
    | (SOLID_BLOCKS)                      | headline inside 2px lined box        |                          | floating                       |
18  | Material 3 Expressive               | TONAL_ELEVATION: strict 8dp spacing  | card 28px                | tonal backgrounds, zero shadow    | SYMMETRICAL
    | (MATERIAL_ELEVATION)                | 28px radius above background          | pill 9999px              | using borders                   |
19  | Web3 holographic cyberpunk          | HUD_GRID_GLOW: Space Mono headline      | card 16px                | thin holographic grid lines,      | ASYMMETRICAL
    | (HOLOGRAPHIC_GLOW)                  | neon magenta accent, holographic grid     | pill 9999px              | colorful glow                  |
20  | Playful geometric memphis           | CENTERED_ORNAMENTS: bold headline       | card 24px                | no border, shape ornaments      | SYMMETRICAL
    | (MEMPHIS_SHAPES)                    | center, surrounded by geometric shapes    | pill 9999px              | scattered                         |
21  | Soft claymorphism 3d                | CLAY_EMBOSS_CENTER: embossed clay panel   | card 32px                | embossed 3D clay shadow, without      | SYMMETRICAL
    | (CLAY_3D)                           | from soft accent, bouncy physical buttons  | pill 9999px              | border                          |
22  | Corporate executive authority       | LEADER_LEFT_PHOTO: blue accent line     | card 4px                 | formal hairline, corporate photo    | ASYMMETRICAL
    | (AUTHORITY_MATRIX)                  | thick above title, right photo         | pill 4px                 | professional                      |
23  | Hand-drawn indie sketch             | INDIE_CENTER_SCRIBBLE: handwritten headline | card "255px/15px BLOB"   | hand scribbles, product photo       | QUASI-SYMMETRICAL
    | (INDIE_SCRAPBOOK)                   | handwriting + scribble lines, skewed photo -2° | pill 9999px              | skewed physical album                |
24  | Heavy industrial hardware           | HAZARD_STRIPE: condensed headline on    | all 0px                | diagonal hazard-stripe, steel     | ASYMMETRICAL
    | (HAZARD_STEEL)                      | top of yellow-black stripe band, photo     |                          | thick border                     |
    |                                    | heavy machinery/steel facade                   |                          |                                  |
25  | High-tech enterprise infra          | TECH_TELEMETRY: left headline, panel    | card 6px                 | hairline + green status dot,      | ASYMMETRICAL
    | (CIRCUIT_DASHBOARD)                 | right live stats telemetry              | pill 9999px              | circuit                          |
26  | Soft tactile neumorphism            | NEUMORPH_CENTER: headline in panel   | card 20px                | embossed, pill buttons that   | SYMMETRICAL
    | (TACTILE_NEUMORPH)                  | subtly embossed, buttons bouncing outward      | pill 9999px              | appear to pop out of screen              |
27  | Quiet luxury minimal                | SERIF_WHITESPACE: serif left, pause      | all 0px                | no border, no shadow,       | ASYMMETRICAL
    | (WHITESPACE_FIRST)                  | very wide empty space, small right photo    |                          | whitespace is decoration        |
28  | Soft editorial                      | SOFT_SPLIT_4555: asymmetrical split        | card 4px                 | 1px micro-border surrounding     | ASYMMETRICAL
    | (IMAGE_LED_JOURNAL)                 | 45/55, photo led by micro-border       | pill 9999px              | foto                             |
29  | Organic modern                      | BLOTCH_MASK: large masked photo         | card 16px                | no border, curved mask       | ASYMMETRICAL
    | (BLOB_MASK)                         | curved bleeding to right viewport     | pill 9999px              | organic                          |
30  | Swiss minimal                       | LOGIC_GRID_ASYM: variable columns         | card 2px                 | thin precision lines, whitespace   | ASYMMETRICAL
    | (ASYMMETRIC_SWISS)                  | planned, wide whitespace              | pill 2px                 | wide                             |
31  | Immersive modern                    | LAYERED_FULLBLEED: full-bleed photo      | card 4px                 | no shadow, text between      | SYMMETRICAL
    | (CINEMATIC_DEPTH)                   | layered, headline between layers      | pill 9999px              | visual layers                     |
32  | Curated Stay Photography Bazaar           | LISTING_BAZAAR: centered action bar,    | card 20px                | no heavy borders, full photo     | SYMMETRICAL
    | (PHOTO_BAZAAR)                      | row of photo listings extending downwards   | pill 9999px              | grid (photo bento)               |
33  | Wise bold billboard                 | BILLBOARD_RAG: warm off-white,        | card 32px                | soft hairline, screen like    | ASYMMETRICAL
    | (BILLBOARD_SCALE)                   | ultra-tight 80px/900 headline, pill     | pill 9999px              | a billboard, no fake dashboard     |
34  | Immersive Audio Compact           | COMPACT_COVER: compact headline          | card 8px                 | no border, cover art is    | SYMMETRICAL
    | (COMPACT_APP)                       | centered, large cover art as color source  | pill 9999px              | color source                     |
35  | Retro-futurist solar-punk           | VERTICAL_POEM_GRID: vertical hero text, | all 0px                | 1px solid border, technical grid,    | ASYMMETRICAL
    | (SOLAR_PUNK)                        | mechanical display headline left           | pill 9999px              | paper/stamp multiply overlay   |
36  | Agentic AI workspace                | SPLIT_TELEMETRY: prompt bar center,   | card 6px                 | soft glowing amber/orange shadow  | SYMMETRICAL
    | (AGENTIC_HUD)                       | live data streams                     | pill 9999px              |                                  |
37  | Spatial Enterprise Glass            | HIG_LIQUID_GLASS: opaque content cards| card 16px                | 150% sat blur functional layer    | ASYMMETRICAL
    | (SPATIAL_GLASS)                     | floating over ambient mesh            | pill 9999px              |                                  |
38  | Interactive 3D teardown             | PRODUCT_EXPLODED: centered 3D render  | all 0px                  | mechanical borders, no shadows    | SYMMETRICAL
    | (3D_TEARDOWN)                       | interactive hotspots                  |                          |                                  |
39  | Monolithic B2B brutalism            | SLAB_GRID: massive monolithic blocks  | all 0px                  | harsh 2px black borders           | ASYMMETRICAL
    | (B2B_BRUTALISM)                     | high contrast typography              |                          |                                  |
40  | Museum curatorial archive           | ARCHIVE_GALLERY: expansive whitespace | all 0px                  | ultra-thin hairlines, no shadow   | SYMMETRICAL
    | (MUSEUM_ARCHIVE)                    | elegant serif descriptions            |                          |                                  |
41  | Heritage print monograph            | BOOK_SPREAD: two-column text          | all 0px                  | classic print typography          | SYMMETRICAL
    | (PRINT_MONOGRAPH)                   | drop caps, balanced margins           |                          |                                  |
42  | Obsidian cinematic noir             | DARK_VIGNETTE: spotlight gradients    | card 2px                 | diffuse outer glow, deep shadow   | SYMMETRICAL
    | (CINEMATIC_NOIR)                    | moody desaturated imagery             | pill 9999px              |                                  |
43  | Neo-classic avant-garde             | RADICAL_ASYMMETRY: overlapping text   | card 0px                 | offset elements, layered media    | ASYMMETRICAL
    | (AVANT_GARDE)                       | unconventional alignment              |                          |                                  |
44  | Pop-culture maximalism              | STICKER_BOMB: dense scattered media   | card 24px                | heavy drop shadow, neon borders   | ASYMMETRICAL
    | (POP_MAXIMALISM)                    | rotating marquees, bright colors      | pill 9999px              |                                  |
45  | Dark agency kinetic                 | MOTION_CANVAS: large typographic mask | all 0px                  | video backgrounds, zero borders   | SYMMETRICAL
    | (KINETIC_AGENCY)                    | cursor-reactive elements              |                          |                                  |
46  | Fintech product clarity             | DATA_DASHBOARD: dense metrics grid    | card 12px                | soft standard shadow, crisp border| SYMMETRICAL
    | (FINTECH_CLARITY)                   | charts and data visualization         | pill 9999px              |                                  |
47  | French interactive portfolio        | CURSOR_CHORUS: experimental hover     | all 0px                  | fluid transitions, no standard UI | ASYMMETRICAL
    | (FRENCH_PORTFOLIO)                  | hidden navigation, discovery based    |                          |                                  |
48  | Dark neon merch punk                | GRUNGE_NEON: distressed textures      | all 0px                  | glitch effects, neon glow         | ASYMMETRICAL
    | (NEON_PUNK)                         | high contrast neon accents            |                          |                                  |
49  | Playful EdTech illustration         | BOUNCY_WORLD: rounded floating islands| card 32px                | playful bouncy shadows            | SYMMETRICAL
    | (PLAYFUL_EDTECH)                    | vector illustrations, cheerful colors | pill 9999px              |                                  |
50  | Risograph print editorial           | RISO_OFFSET: offset print layers      | card 0px                 | offset color shadow blocks        | ASYMMETRICAL
    | (RISO_PRINT)                        | half-tone textures, visible bleed     |                          |                                  |
51  | 1-Bit dithered monochrome           | BITMAP_GRID: extreme high contrast    | card 0px                 | 1px harsh borders, dithered       | QUASI-SYMMETRICAL
    | (DITHER_1BIT)                       | bitmap dithered photos, monospace     |                          | shadow                            |
52  | Mediterranean terracotta            | SUN_BAKED: soft arches, warm canvas   | card 32px                | soft baked shadow, earthy         | ASYMMETRICAL
    | (WARM_TERRACOTTA)                   | fluid curved framing                  | pill 9999px              | borders                           |
53  | 16-Bit arcade cyber                 | PIXEL_CRUNCH: chunky borders, neon    | card 0px                 | 4px chunky shadow drop            | SYMMETRICAL
    | (ARCADE_16BIT)                      | monospace, stark black background     |                          |                                   |
54  | Tactile skeuomorphic paper          | PAPER_STACK: textured paper layers    | card 0px                 | realistic physical drop shadow    | ASYMMETRICAL
    | (PAPER_SKEUOMORPH)                  | tape borders, torn edges              |                          |                                   |
55  | Architectural blueprint             | DRAFT_GRID: dark cyan background      | all 0px                  | 1px drafting lines, no solid      | SYMMETRICAL
    | (BLUEPRINT_DRAFT)                   | monospace grid, technical framing     |                          | shadows                           |
56  | Artisan tailored stitch             | STITCH_LINE: dashed stitch borders    | card 0px                 | no shadow, tactile fabric borders | SYMMETRICAL
    | (TAILORED_STITCH)                   | elegant serif, textured canvas        |                          |                                   |
57  | Modular rectilinear polyomino       | POLYOMINO_GRID: strict tetris grid    | all 0px                  | thick black borders, flat colors  | ASYMMETRICAL
    | (TETRIS_MODULAR)                    | interlocking rectangular blocks       |                          |                                   |
58  | Tactile inflatable clay             | PUFF_CLAY: ultra rounded, highlights  | card 24px                | dual inner shadow (highlight/dark)| SYMMETRICAL
    | (INFLATABLE_CLAY)                   | bouncy layout, tactile buttons        | pill 9999px              |                                   |
59  | Agentic command workspace           | COMMAND_HUD: minimal terminal, central| card 8px                 | soft glowing amber/orange shadow  | SYMMETRICAL
    | (AGENTIC_HUD_ALT)                   | prompt bar, streaming logs            | pill 9999px              |                                   |
60  | Deep cosmic nebula spatial          | NEBULA_HORIZON: deep void canvas,     | card 16px                | diffuse purple nebula glow        | SYMMETRICAL
    | (COSMIC_SPATIAL)                    | violet glowing glass panels           | pill 9999px              |                                   |
61  | Automotive radical subtraction      | 100VH_FULLBLEED: full screen photo,   | all 4px                  | zero shadow, elements sit flat    | SYMMETRICAL
    | (RADICAL_SUBTRACTION)               | nav floats over image, white below    |                          |                                   |
```

**Matrix usage rules:**
1. STAGE 2 must copy the `HERO TOPOLOGY LOCK`, `RADIUS SCOPE`, `BORDER/DEPTH MODEL`, and `SYMMETRY` values to the DOM skeleton, not just the color tokens.
2. If two pages in a single project use the same preset, they must still differ by 3+ axes in the `PAGE_SIGNATURE_MANIFEST` (see 02_STAGE_DESIGN_DNA.md § III).
3. RADIUS SCOPE and BORDER/DEPTH MODEL take precedence over default habits (e.g.: a `card 0px` preset must not be given `rounded-xl`).

---



# 📂 TASTE PRESETS CATALOG

> **CRITICAL (JIT LOADING):** To save context tokens, presets are stored in separate files. You MUST NOT hallucinate the preset rules. Based on the human's choice, you MUST read the exact file from `taste-presets/preset_XX.md` using your file reading tool BEFORE designing.

- `01` : PRESET 01 — PRODUCT-TILE WHITEOUT (Top-tier Tech Industrial Minimalist) -> **File:** `taste-presets/preset_01.md`
- `02` : PRESET 02 — HAUTE-COUTURE EDITORIAL (Luxury & Architecture) -> **File:** `taste-presets/preset_02.md`
- `03` : PRESET 03 — GLOBAL FINTECH PRECISION (Developer & High-Volume B2B) -> **File:** `taste-presets/preset_03.md`
- `04` : PRESET 04 — MODERN TRACKER PRECISION (Issue-Tracker & Developer Workspace) -> **File:** `taste-presets/preset_04.md`
- `05` : PRESET 05 — AVANT-GARDE KINETIC BRUTALISM (Creative Agency & Studio) -> **File:** `taste-presets/preset_05.md`
- `06` : PRESET 06 — ORGANIC CRAFT & WARM LIVING (F&B, Artisanal & Wellness) -> **File:** `taste-presets/preset_06.md`
- `07` : PRESET 07 — Analog Productivity Canvas (Productivity, Studio & Docs) -> **File:** `taste-presets/preset_07.md`
- `08` : PRESET 08 — Athletic High-Impact Monochrome (High-Impact & Streetwear) -> **File:** `taste-presets/preset_08.md`
- `09` : PRESET 09 — Commerce Dark Theatre (Keynote & E-Commerce Flagship) -> **File:** `taste-presets/preset_09.md`
- `10` : PRESET 10 — SERVERLESS ENGINEERING MINIMAL (Cloud Platform & DevTools) -> **File:** `taste-presets/preset_10.md`
- `11` : PRESET 11 — CYBER-AESTHETICS DARK MODE (Technical Blueprints & Crypto) -> **File:** `taste-presets/preset_11.md`
- `12` : PRESET 12 — SWISS CORPORATE PRECISION (Audit, Law & Enterprise) -> **File:** `taste-presets/preset_12.md`
- `13` : PRESET 13 — NEO-BRUTALIST POP (Youth Media, Creator & Edutech) -> **File:** `taste-presets/preset_13.md`
- `14` : PRESET 14 — EDITORIAL DARK LUXURY (VIP Lounge & Night Architecture) -> **File:** `taste-presets/preset_14.md`
- `15` : PRESET 15 — ULTRA-MODERN FLUID MINIMALIST (Creative Tech & Studio) -> **File:** `taste-presets/preset_15.md`
- `16` : PRESET 16 — HIGH-END OPULENT GOLD (Heritage, VIP & Haute Horlogerie) -> **File:** `taste-presets/preset_16.md`
- `17` : PRESET 17 — PURE SWISS FLAT DESIGN (Data Portals & Infrastructure) -> **File:** `taste-presets/preset_17.md`
- `18` : PRESET 18 — MATERIAL 3 EXPRESSIVE (Apps & Modern Community) -> **File:** `taste-presets/preset_18.md`
- `19` : PRESET 19 — WEB3 HOLOGRAPHIC CYBERPUNK (Gaming, Metaverse & DAO) -> **File:** `taste-presets/preset_19.md`
- `20` : PRESET 20 — PLAYFUL GEOMETRIC MEMPHIS (Kids, Pop Fest & Creative Food) -> **File:** `taste-presets/preset_20.md`
- `21` : PRESET 21 — SOFT CLAYMORPHISM 3D (Casual Fintech & Edutech Apps) -> **File:** `taste-presets/preset_21.md`
- `22` : PRESET 22 — CORPORATE EXECUTIVE AUTHORITY (Holding, Maritime & Finance) -> **File:** `taste-presets/preset_22.md`
- `23` : PRESET 23 — HAND-DRAWN INDIE SKETCH (Artisan, Bakery & Handmade) -> **File:** `taste-presets/preset_23.md`
- `24` : PRESET 24 — HEAVY INDUSTRIAL HARDWARE (Machinery & Construction) -> **File:** `taste-presets/preset_24.md`
- `25` : PRESET 25 — HIGH-TECH ENTERPRISE INFRASTRUCTURE (Cloud & Telecom) -> **File:** `taste-presets/preset_25.md`
- `26` : PRESET 26 — SOFT TACTILE NEUMORPHISM (Smart Devices & Audio) -> **File:** `taste-presets/preset_26.md`
- `27` : PRESET 27 — QUIET LUXURY MINIMAL (Private Bespoke & High Art) -> **File:** `taste-presets/preset_27.md`
- `28` : PRESET 28 — SOFT EDITORIAL (Design Journals & Boutique Interiors) -> **File:** `taste-presets/preset_28.md`
- `29` : PRESET 29 — ORGANIC MODERN (Eco Living & Botanical Architecture) -> **File:** `taste-presets/preset_29.md`
- `30` : PRESET 30 — SWISS MINIMAL (Graphic Bureau & Urban Analytics) -> **File:** `taste-presets/preset_30.md`
- `31` : PRESET 31 — IMMERSIVE MODERN (Cinematic & Virtual Media) -> **File:** `taste-presets/preset_31.md`
- `32` : PRESET 32 — Curated Stay Photography Bazaar (Travel & Curated Stays) -> **File:** `taste-presets/preset_32.md`
- `33` : PRESET 33 — WISE BOLD BILLBOARD (Fintech Disruptor & Transparency) -> **File:** `taste-presets/preset_33.md`
- `34` : PRESET 34 — Immersive Audio Compact (Audio & Streaming Media) -> **File:** `taste-presets/preset_34.md`
- `35` : PRESET 35 — RETRO-FUTURIST SOLAR-PUNK (Tokyo Blueprint Editorial) -> **File:** `taste-presets/preset_35.md`
- `36` : PRESET 36 — AGENTIC AI WORKSPACE -> **File:** `taste-presets/preset_36.md`
- `37` : PRESET 37 — SPATIAL ENTERPRISE GLASS -> **File:** `taste-presets/preset_37.md`
- `38` : PRESET 38 — INTERACTIVE 3D TEARDOWN -> **File:** `taste-presets/preset_38.md`
- `39` : PRESET 39 — MONOLITHIC B2B BRUTALISM -> **File:** `taste-presets/preset_39.md`
- `40` : PRESET 40 — MUSEUM CURATORIAL ARCHIVE -> **File:** `taste-presets/preset_40.md`
- `41` : PRESET 41 — HERITAGE PRINT MONOGRAPH -> **File:** `taste-presets/preset_41.md`
- `42` : PRESET 42 — OBSIDIAN CINEMATIC NOIR -> **File:** `taste-presets/preset_42.md`
- `43` : PRESET 43 — NEO-CLASSIC AVANT-GARDE -> **File:** `taste-presets/preset_43.md`
- `44` : PRESET 44 — POP-CULTURE EDITORIAL MAXIMALISM -> **File:** `taste-presets/preset_44.md`
- `45` : PRESET 45 — DARK AGENCY KINETIC EDITORIAL -> **File:** `taste-presets/preset_45.md`
- `46` : PRESET 46 — FINTECH PRODUCT CLARITY -> **File:** `taste-presets/preset_46.md`
- `47` : PRESET 47 — FRENCH INTERACTIVE PORTFOLIO -> **File:** `taste-presets/preset_47.md`
- `48` : PRESET 48 — DARK NEON MERCH PUNK -> **File:** `taste-presets/preset_48.md`
- `49` : PRESET 49 — PLAYFUL EDTECH ILLUSTRATION -> **File:** `taste-presets/preset_49.md`
- `50` : PRESET 50: Risograph Print Editorial -> **File:** `taste-presets/preset_50.md`
- `51` : PRESET 51: 1-Bit Dithered Monochrome -> **File:** `taste-presets/preset_51.md`
- `52` : PRESET 52: Mediterranean Terracotta -> **File:** `taste-presets/preset_52.md`
- `53` : PRESET 53: 16-Bit Arcade Cyber -> **File:** `taste-presets/preset_53.md`
- `54` : PRESET 54: Tactile Skeuomorphic Paper -> **File:** `taste-presets/preset_54.md`
- `55` : PRESET 55: Architectural Blueprint & Draft -> **File:** `taste-presets/preset_55.md`
- `56` : PRESET 56: Artisan Tailored Stitch -> **File:** `taste-presets/preset_56.md`
- `57` : PRESET 57: Modular Rectilinear Polyomino -> **File:** `taste-presets/preset_57.md`
- `58` : PRESET 58: Tactile Inflatable Claymorphism -> **File:** `taste-presets/preset_58.md`
- `59` : PRESET 59: Agentic Command Workspace -> **File:** `taste-presets/preset_59.md`
- `60` : PRESET 60: Deep Cosmic Nebula Spatial -> **File:** `taste-presets/preset_60.md`
- `61` : PRESET 61 — AUTOMOTIVE RADICAL SUBTRACTION (EV & High-End Mobility) -> **File:** `taste-presets/preset_61.md`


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

