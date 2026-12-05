# Argon Design Critique (Mode B — Post-Build Audit)

**Target:** [non-profit_main](file:///home/dni/DevHub/Showcase/non-profit_main) (`http://localhost:4321/` & `/programs/`)  
**Tier & Preset:** Tier 2 Website Bisnis · Preset 29 _Organic Modern_ (`BOTANICAL_MASK`)  
**Inspected Viewports:** Desktop `1440x900` & Mobile `375x812` via `chrome-devtools` MCP (`0` console errors, `0` issues, `overflowX: false` on both viewports)

---

## Honest Jury Scorecard

| Craft Pillar                                   |    Score     | Key Observation                                                                                                                                                                                                                                 |
| :--------------------------------------------- | :----------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Above-the-Fold Composition & Visual Tension | **7.5 / 10** | Crisp `Outfit` H1 (`60.48px`), terracotta CTA, and `hiddenAboveFold: []`; Hero organic mask (`463x347px`) feels slightly restrained inside `lg:col-span-5` instead of bleeding strongly to the right edge.                                      |
| 2. Typographic Authority & Reading Rhythm      | **8.5 / 10** | `Outfit` (`60.48px` / `1.06` / `-0.03em`) paired with `Quicksand` (`16px` / `1.65`) and `Red Hat Mono` `tabular-nums` reads cleanly with zero orphan traps.                                                                                     |
| 3. Grid Asymmetry, Whitespace & Clarity        | **8.0 / 10** | Strong band alternation (`#f7f6f0` -> `#172a21` -> `#eeeade` -> `#e6ede8`) with `93.6px` desktop padding; 4-column Pathway steps and `/programs/` cards fall back to uniform rectangular card boxes.                                            |
| 4. Surface, Border & Micro-Detail Craft        | **8.5 / 10** | Clean 1px `#d5d9d0` hairlines and zero muddy shadows; `/programs/` filter bar wraps pill buttons inside another rounded pill-like card border.                                                                                                  |
| 5. V4.0 Anti-Slop & Structural Compliance      | **9.5 / 10** | Zero eyebrows above headings, zero `01/02` boxes, zero `transition-all`, zero horizontal overflow, and all local `<Image />` assets load crisply.                                                                                               |
| 6. Mobile Ergonomics (`375px`)                 | **7.5 / 10** | Solid frosted `#mobile-nav-container` (`48px` pill, `96px` `main` bottom clearance) and zero hamburger menus, but `"Explore Program"` links measure `16px` tall and `#mobile-menu-expanded` inflates `<nav>` height to `363px` while collapsed. |

**Primary Bottleneck Verdict:** Desktop visual hierarchy is held back by a slightly undersized `lg:col-span-5` Hero image mask, while mobile ergonomics has sub-`44px` inline card links (`16px` height) and an uncollapsed `363px` flex bounding box on `#mobile-nav-container`.

---

## The Logo-Swap Test (Anti-Averaging Gate)

- **Verdict:** **PASS**
- **Evidence:** The Hero and top bands anchor directly to Yayasan Bumi Bersama's concrete operating model (`145` partner villages, `96%` direct allocation vs `4%` audited administration, `18,000+` beneficiaries, `80+` local community partners), named local field communities (`Desa Sambangan`, `Pak Wayan Karta`), and Preset 29 organic contour masks rather than generic NGO copy or stock templates.

---

## Prioritized Surgical Fixes

### P0 (Breaks Mobile Ergonomics / Preset Editorial Presence)

1. **`src/components/homePage/HomeSections.astro` — `"Explore Program"` links in Featured Programs grid**
   - **Diagnosis:** Live DOM measurement at `375x812` reports `"Explore Program"` `<a>` links at `16px` height (`h: 16, w: 118`), well below the `44px` minimum mobile touch target.
   - **Prescription:** Add `min-h-11 py-2` to each `"Explore Program"` anchor inside `src/components/homePage/HomeSections.astro` (keeping `inline-flex items-center gap-1.5`) so touch height hits `>= 44px` without inflating card vertical rhythm.

2. **`src/components/common/Navbar.astro` — `#mobile-nav-container` & `#mobile-menu-expanded`**
   - **Diagnosis:** Because `#mobile-menu-expanded` sits in normal flex flow with `scale-95 opacity-0 pointer-events-none`, `<nav id="mobile-nav-container">` measures `363px` tall on mobile even when collapsed, and `scale-95` shrinks its `min-h-11` (`44px`) targets to `42px`.
   - **Prescription:** Position `#mobile-menu-expanded` with `absolute bottom-14 inset-x-0` (or toggle `hidden` + `inert` alongside `opacity-0`) and remove `scale-95` on the open panel (`scale-100` when open, `hidden` when closed) so closed `<nav>` height equals `48px` and every menu link remains `>= 44px`.

3. **`src/components/homePage/HomeHero.astro` — Hero media column & mobile vertical gap**
   - **Diagnosis:** At `1440x900`, `lg:col-span-5` renders the Hero organic plate at `463x347px`, leaving excess parchment around the mask instead of Preset 29's `BOTANICAL_MASK_BLEED` presence; at `375x812`, `gap-10` pushes most of the Hero photo below the Bottom Dynamic Capsule.
   - **Prescription:** Shift `HomeHero.astro` grid columns from `lg:col-span-7` / `lg:col-span-5` to `lg:col-span-6` / `lg:col-span-6` with `gap-6 lg:gap-12`, and use `aspect-4/3 lg:aspect-5/4` on the `.organic-mask-bleed` wrapper so the photography fills more desktop viewport weight and surfaces higher inside the `375x812` fold.

### P1 (Micro-Craft & Preset 29 Polish)

4. **`src/components/homePage/HomeSections.astro` — 4-Step Pathway grid**
   - **Diagnosis:** The 4 pathway items render inside uniform white bordered `rounded-card` boxes, slightly diluting Preset 29's cardless hairline-and-editorial rhythm.
   - **Prescription:** Replace `rounded-card border border-border-subtle bg-surface-panel p-6 shadow-(--shadow-l1)` on the 4 pathway steps with clean `border-t border-border-subtle pt-5 md:border-t-0 md:border-l md:pl-6 md:pt-0` hairline columns directly on `bg-surface-sage`.

5. **`src/components/islands/ProgramFilter.svelte` — Filter toolbar & card silhouette variation**
   - **Diagnosis:** Wrapping rounded category pills inside a white `rounded-card border` container creates double-boxed pill chrome, and all 6 program cards use identical rectangular `aspect-16/10` crops.
   - **Prescription:** Flatten the filter bar wrapper from `rounded-card border border-border-subtle bg-surface-panel p-4` to `border-b border-border-subtle pb-5` directly on the canvas, and apply `organic-mask-plate` to the top media container of each card (`overflow-hidden bg-surface-muted`) to echo Preset 29's organic silhouettes.

6. **`src/components/homePage/HomeHero.astro` — H1 desktop measure**
   - **Diagnosis:** At `1440x900`, the Hero `<h1>` wraps onto 4 lines (`Restoring / Indigenous Forests, / Strengthening Village / Livelihoods Together.`).
   - **Prescription:** Keep `max-w-[680px]` and tune `--font-size-hero` slightly tighter at mid-desktop (`clamp(2.15rem, 3.8vw, 3.85rem)`) in `src/styles/global.css` so the headline settles cleanly onto 3 balanced lines above the fold.

---

## Execution Handoff

- Because **`P0`** items exist (`#mobile-nav-container` bounding footprint, `< 44px` mobile `"Explore Program"` tap targets, and Hero `BOTANICAL_MASK_BLEED` proportion), hand off to **`Gemini 4 Neon (high)`** with:

```text
Read docs/design_critique.md. Apply ONLY the approved P0 and P1 surgical fixes without adding dependencies, breaking mobile 375px layout, or violating GEMINI.md. Run pnpm run build to verify.
```
