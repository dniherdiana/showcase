# DESIGN.md — Yayasan Bumi Bersama V4.0 Architecture (Tier 3 Flagship Storytelling)

- **Client:** Yayasan Bumi Bersama (`bumibersama.org`)
- **Mode:** `HIGH_RATE_STORYTELLING_GSAP` | **Visual Proof Mode:** `LOCAL_PHYSICAL_PROOF` | **Identity Mode:** `BUSINESS_ENTITY_FIRST`
- **Locked Preset:** **Preset 73: Archival Fieldwork Monolith** (`CIVIC_ARCHIVAL_FIELDWORK`) with `FONT_SET: typography_alt`
- **Architecture:** Astro 5 (`astro@7.1.6`) + Tailwind CSS v4 (`@theme` CSS-first) + Svelte 5 Runes (`4/4` islands) + Protected Tier 3 GSAP (`ScrollTrigger`, `SplitText` `aria: "none"`, `gsap.quickTo()` Contextual Cursor, `pinned-narrative-split`, `film-roll-intro`, `sticky-expanding-aperture`, `scrubbed-curtain-stage`) + Desktop-only `Lenis` (`>= 768px && !touch`) + 100% Native Mobile Scroll (`375px`).

---

## 3-Line Decision Trade-off Log

1. **Hero Topology Decision:** Keeping Preset 73's `BLEED_100VH_MONOLITH_BOTTOM` threshold on `/` with expressive `Newsreader` display typography (`clamp(2.75rem, 6.8vw, 7.25rem)`) and immediate `opacity: 1` rendering gives immediate 0ms LCP clarity while setting up a dramatic scroll-exit depth transition into the pinned impact chronicle.
2. **Palette & Surface Decision:** Pairing unbleached limestone parchment (`#f7f6f0` / `#eceae0`) with an inverted Deep Forest nocturnal stage (`#13241b`) mid-page (`HomeProgramRail` on `/` and `#transparency` on `/about/`) establishes a true `Calm -> Engineered Peak -> Calm` editorial arc while keeping all 14 field photographs bright and un-obscured (`LOCAL_PHYSICAL_PROOF`).
3. **Conversion Path Decision:** Anchoring a high-contrast terracotta primary pill CTA (`#b54b25`, `>= 5.2:1` AA) and transparent `96%` allocation proof directly inside the `/` Hero, pinning transfer coordinates beside `DonationCalculator` on `/donate/`, and routing all program inquiries to `/donate/#contact` guides donors and ESG partners without friction.

---

## Color Roles & WCAG AA Contrast Proof Table

- **Ground Canvas:** `#f7f6f0` (`oklch(97.5% 0.008 98)`)
- **Secondary Limestone Wash:** `#eceae0` (`oklch(93.8% 0.015 100)`)
- **Mineral Sage Wash:** `#e4ebe5`
- **Highland Forest Surface:** `#193024`
- **Deep Canopy Earth (Inverted Peak & Footer):** `#13241b`
- **Primary Ink / Forest:** `#1c2822` (Body muted `#45584e`)
- **Primary Inverse Ink:** `#f7f6f0` (Muted inverse `#c8d3cb`)
- **Primary Accent CTA:** `#b54b25` (Hover `#963b1a`)
- **Canopy Harvest Amber (Dark-band Accent):** `#f2c464`
- **Border Hairline:** `#d6d3c7`

| Pair                      | Role                                                  | Contrast Ratio |   Gate   |
| :------------------------ | :---------------------------------------------------- | :------------: | :------: |
| `#1c2822` on `#f7f6f0`    | Primary display & body copy on limestone              |    `14.1:1`    | Pass AAA |
| `#45584e` on `#f7f6f0`    | Muted metadata & captions on limestone                |    `7.1:1`     | Pass AAA |
| `#1c2822` on `#eceae0`    | Chronicle & marginalia ink on warm panel              |    `12.6:1`    | Pass AAA |
| `#f7f6f0` on `#13241b`    | Inverted Deep Forest storytelling headline & copy     |    `14.4:1`    | Pass AAA |
| `#c8d3cb` on `#13241b`    | Secondary copy & telemetry on Deep Forest             |    `9.8:1`     | Pass AAA |
| `#f2c464` on `#13241b`    | Harvest amber highlights & progress rails on dark     |    `10.1:1`    | Pass AAA |
| `#ffffff` on `#b54b25`    | Primary CTA capsule text                              |    `5.2:1`     | Pass AA  |
| `#ffffff` on `#13241b/88` | Hero headline & proof ledger over bottom canopy scrim |    `12.9:1`    | Pass AAA |

---

## Typography Scale & Preset 73 (`typography_alt`) Pairing

- **Display (`--font-display`):** `"Newsreader", Georgia, serif` (`300`, `400`, `500`, `italic 300/400`) — expressive optical-size editorial serif for forest and village narrative authority.
- **Body (`--font-sans`):** `"Commissioner", system-ui, sans-serif` (`400`, `500`, `600`) — crisp humanist sans for effortless long-form and ledger reading.
- **Telemetry & Mono (`--font-mono`):** `"JetBrains Mono", ui-monospace, monospace` (`400`, `500`) — archival coordinates, percentages, and tabular dates (`tabular-nums`).
- **Fluid Scale Tokens (Tier 3 Matrix):**
  - `--font-size-hero`: `clamp(2.75rem, 6.8vw, 7.25rem)` (`line-height: 0.98`, `letter-spacing: -0.03em`)
  - `--font-size-h2`: `clamp(1.9rem, 3.8vw, 3.5rem)` (`line-height: 1.08`, `letter-spacing: -0.025em`)
  - `--font-size-body`: `1.0625rem` (`line-height: 1.65`)
- **Spatial Grammar:** `rounded-card: 0px` for sharp photographic plates and borderless architectural bands; `rounded-button: 9999px` capsule triggers and filter pills; zero eyebrows above `<h1>`/`<h2>`/`<h3>`; zero decorative `01/02` boxes; zero circular icon-in-circle card grids.

---

## Astro 5 + Svelte 5 Island Hydration Contract (`4/4` Hard Ceiling)

| Component                                              |       Type        |         Hydration         | Role & Payload Boundary                                                                                           |
| :----------------------------------------------------- | :---------------: | :-----------------------: | :---------------------------------------------------------------------------------------------------------------- |
| `Navbar.astro` / `Footer.astro` / `FaqAccordion.astro` |     `.astro`      | 0-JS + minimal nav toggle | Bottom Dynamic Capsule (`id="mobile-nav-container"`) + `ENTERPRISE_MEGA_FOOTER` + native `<details>`              |
| All Section Narrative & Media Plates                   |     `.astro`      |   `NONE (0-JS Static)`    | Static `<Image />` ES imports + `1:1` sibling `*.data.js` + `data-motion` hooks (`opacity-100` SSR)               |
| `BeforeAfterSlider.svelte`                             | `.svelte` (Runes) |     `client:visible`      | Interactive 2018 vs 2025 watershed slope comparison (projected `beforeSrc`/`afterSrc` WebP strings)               |
| `ProgramFilter.svelte`                                 | `.svelte` (Runes) |     `client:visible`      | Category/search catalog with `$derived.by` + Svelte `animate:flip` reflow                                         |
| `DonationCalculator.svelte`                            | `.svelte` (Runes) |     `client:visible`      | Deterministic 96% field allocation calculator (`$derived`, `tabular-nums`)                                        |
| `ContactForm.svelte`                                   | `.svelte` (Runes) |     `client:visible`      | Client-side validation, sanitized `mailto:` + WhatsApp dispatch                                                   |
| Contextual Desktop Cursor & GSAP                       | `.ts` (Deferred)  |   Interaction-Deferred    | `src/scripts/GsapMotion.ts` (`gsap.quickTo()`, `ScrollTrigger`, `SplitText`, Desktop `Lenis`); 0 KB initial paint |

---

## Tier 3 Motion Contract (`TIER_3_MOTION_CONTRACT`)

| Route & Section                                           | Desktop Choreography (`>= 1024px` + `!touch`)                                                                                                                                                                                                                                   | Pass 3A DOM Hook (`opacity-100`, 0 GSAP)                                                                                         | Mobile `375px` Fallback                                        |
| :-------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------- |
| All Routes Top Bar                                        | Compositor CSS `animation-timeline: scroll()` progress hairline                                                                                                                                                                                                                 | `<div class="scroll-progress-bar" aria-hidden="true">`                                                                           | Hidden/minimal hairline, zero JS                               |
| `/` Hero (`HomeHero`)                                     | Pure CSS immediate paint (`opacity-100`); subtle scroll-away depth parallax (`yPercent: 0 -> 10`, `scale: 1 -> 1.06`)                                                                                                                                                           | `<section data-motion="hero-exit" class="overflow-x-clip">`                                                                      | Identical immediate paint                                      |
| `/` Impact Chronicle (`HomeImpactChronicle`)              | `pinned-narrative-split`: Left thesis + `scaleY` progress spine pinned (`anticipatePin: 1`); right 4 proof rows scrub focus + `count-up` + inline plates                                                                                                                        | `<section data-motion="pinned-split">` -> `[data-motion-pin]` + `[data-motion-progress]` + `[data-motion="count-up"]`            | Vertical hairline proof stack                                  |
| `/` Program Aperture (`HomeProgramRail`)                  | `film-roll-intro` (3D `rotationX` exit) + `sticky-expanding-aperture` on `#13241b`: GPU `clip-path` expansion + bottom-scrimmed curtain wipes across 4 programs + `1px` vertical hairline `aperture-outro`                                                                      | `<section>` -> `[data-motion="film-roll-intro"]` -> `[data-motion="program-aperture-track"]` -> `[data-motion="aperture-outro"]` | Spacious vertical 4-plate column (`flex-col gap-16`)           |
| `/` Watershed Proof (`HomeWatershedProof`)                | `scrubbed-curtain-stage` (`clip-path: inset(6% 3% 6% 3%) -> inset(0%)`) + `quickTo` `Drag` cursor                                                                                                                                                                               | `<div data-motion="curtain-stage" data-cursor="Drag">`                                                                           | Full-bleed immediate slider                                    |
| `/` Alliance Bridge (`HomeAllianceBridge`)                | `hairline-draw` (`scaleX(0 -> 1)`) + `viewport-splittext` (`aria: "none"`) + `chapter-group`                                                                                                                                                                                    | `<div data-motion="hairline-draw">`, `<h2 data-motion="split-headline">`                                                         | Static hairline alliance ledger                                |
| `/about/` Hero & Governance                               | Immediate `opacity: 1` centered essay + `21/9` panorama scroll-away depth + `#governance` `hairline-draw`                                                                                                                                                                       | `<section data-motion="hero-exit">`, `<div data-motion="hairline-draw">`                                                         | Native scroll stack                                            |
| `/about/` Milestone Chronicle (`AboutMilestoneChronicle`) | `arch-chronicle`: Scrolling milestone chapters on left (`lg:min-h-[78vh]`), pinned right `4:3` stacked plates peeling via upward `clip-path: inset(0% 0% 100% 0%)` + `yPercent` parallax + subtle mineral ground transitions (`#f7f6f0` -> `#eceae0` -> `#e4ebe5` -> `#f7f6f0`) | `<section data-motion="arch-chronicle">` + `[data-motion-arch-left]` + `[data-motion-arch-right]` + `[data-motion-arch-plate]`   | Pure CSS `contents` + `order-*` interleaved photo & text stack |
| `/about/` Leadership, Stories & Dispatches                | Hairline top-rule roster (`chapter-group`); asymmetric `curtain-stage` documentary spreads; broadsheet dispatch rows (`hairline-draw`)                                                                                                                                          | `[data-motion="chapter-group"]`, `[data-motion="curtain-stage"]`, `[data-motion="hairline-draw"]`                                | Clean single-column editorial flow                             |
| `/about/` Transparency (`#transparency`)                  | GPU `scaleX(0 -> 0.96)` allocation bar reveal + `split-headline` + audit list stagger                                                                                                                                                                                           | `<div data-motion="bar-fill" data-fill="0.96">`                                                                                  | Static `w-[96%]` bar (`scaleX(1)`)                             |
| `/programs/` Hero, Catalog & Matrix                       | Immediate `5/7` canopy split; Svelte 5 `animate:flip` catalog reflow; `4/8` sticky thesis beside allocation table                                                                                                                                                               | `<div data-motion="split-headline">`, `lg:sticky lg:top-28`                                                                      | Clean single-column stack                                      |
| `/programs/` 5-Step Workflow (`ProgramsWorkflow`)         | Horizontal `scaleX(0 -> 1)` architectural spine + staggered 5 open columns                                                                                                                                                                                                      | `<div data-motion="spine-draw">` + `[data-motion="chapter-group"]`                                                               | Vertical left-bordered step rail                               |
| `/programs/` Involvement Tracks (`ProgramsInvolvement`)   | Staggered 3 full-width `12`-col hairline rows (`data-cursor="Apply"`) + matrix table                                                                                                                                                                                            | `[data-motion="chapter-group"]` + `data-cursor="Apply"`                                                                          | Clean vertical rows, `min-h-12` CTAs                           |
| `/donate/` Allocation & Contact                           | Sticky right bank transfer & protection column (`lg:sticky lg:top-28`) + `split-headline` + `magnetic-cta`                                                                                                                                                                      | `overflow-x-clip`, `lg:sticky lg:top-28`, `data-cursor="Inspect"`                                                                | Single-column flow, `pb-24` clearance                          |

---

## Adaptive Footer & Mobile Capsule Contract

- **Desktop Header (`hidden md:block`):** Sticky editorial archive bar (`bg-surface-ground/90 backdrop-blur-md`) with `sprout` brand badge, 4 pill route links, and terracotta `Donate Now` magnetic capsule.
- **Mobile Navigation (`id="mobile-nav-container"`):** Fixed Bottom Dynamic Capsule (`bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden`) with `#btn-open-menu`, `#btn-close-menu`, `#mobile-menu-expanded` (`hidden absolute bottom-0 inset-x-0`), `min-h-11`/`min-h-12` touch targets, and `pb-24 md:pb-0` clearance on `<main id="main-content">`.
- **Footer (`ENTERPRISE_MEGA_FOOTER`):** Deep Canopy Earth (`#13241b`) asymmetric editorial callout + 12-column foundation overview (`2012`, `145` villages, `320` volunteers), navigation, accountability links, secretariat N.A.P., and legal archive links.
