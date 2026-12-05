# 🚫 MASTER DIRECTIVE: BUSINESS EXPERIENCE & ANTI-SLOP GATE (V4.0)

*Inherits all root laws from `GEMINI.md` (Tailwind v4 syntax, 3-Tier Motion, Mobile Native Scroll, Bottom Dynamic Capsule, Adaptive Footer, Clean Security, Heading-First, zero em/en-dashes, zero `01/02` boxes) without repeating them here.*

---

## I. BUSINESS EXPERIENCE PHILOSOPHY

1. **Decision Trace (Reasoning Discipline):** Justify structural or copy decisions internally from evidence:
   `EVIDENCE (e.g., Competitors hide steps) → INSIGHT (Buyers fear ambiguity) → DECISION (Publish a clear 3-step ledger) → IMPLEMENTATION (Render ProcessLedger)`
2. **Psychological Semantic Blocks:** Think by visitor intent, not generic UI widgets:
   - **Attention Block:** 3-second clarity & brand authority
   - **Value Mechanism Block:** Concrete outcomes and how work actually happens
   - **Objection Resolution Block:** Transparent scope, process, or constraints
   - **Trust Proof Block:** Verifiable evidence positioned directly at friction points
   - **Action Block:** Specific, low-friction next step

---

## II. ADDITIONAL FATAL CONSTRAINTS (Beyond `GEMINI.md`)

<FATAL_CONSTRAINTS>
1. **NO FOURTH-WALL BREAKING:** NEVER print internal system rules, preset labels, or prompt jargon (`NO EYEBROWS`, `BENTO`, `STAGE 3`, `OPERATIONAL BRUTALISM`) into visible HTML text.
2. **RESPONSIVE CONTAINERS & ROTATION LIMITS:** Never apply massive unscaled static margins/paddings (`m-24`, `p-32`) on root wrappers; always scale mobile-first (`px-4 sm:px-6 lg:px-12`). Never apply `rotate` / `-rotate` to root wrappers or full-width sections.
3. **ANTI-LAZY COMPLETE EXECUTION:** Generate every requested section completely in one pass. NEVER truncate with `<!-- rest of sections here -->` or placeholder stubs.
4. **ZERO REDUNDANT REVEAL ATTRIBUTES:** Do NOT bloat markup with redundant inline `opacity-0` attributes when CSS `[data-reveal]` (or Flagship Protected GSAP in `STORYTELLING_GSAP_v4.md`) manages the reveal state; never write duplicate `class` attributes on one tag.
</FATAL_CONSTRAINTS>

---

## III. WARN VIOLATIONS (Quality Degradation Guards)

1. **Proximity Over Containers:** Group elements via `gap` rhythm and 1px hairlines before reaching for boxes. Never wrap every paragraph in repetitive gray cards.
2. **Zero Nested Cards:** Flatten visual hierarchy with typography and spacing; never place cards inside cards.
3. **Zero Justified Text:** Always use `text-left` (or intentional centered stage headlines when dictated by preset). NEVER use `text-justify`.
4. **No Slop Decor:** No generic purple-to-cyan AI gradients, no floating radial neon halos behind text, no decorative blobs.
5. **Action-Driven CTAs:** Button labels must describe the concrete next step (*"Lihat Estimasi Biaya"*, *"Explore Case Studies"*), NEVER cold *"Submit"* or *"Click Here"*.
6. **Scroll-Based Visual Ratio:** Hero (~90% visual/whitespace : 10% text) → Mid-scroll (~60% visual : 40% text) → Conversion/Pricing (~90% crisp text/UI : 10% visual), obeying `Calm → Engineered Peak → Calm`.

---

## IV. DESIGN FREEDOM VS ANTI-SLOP BOUNDARY

- **FORBIDDEN AI SLOP (HARD BAN):** Zero eyebrows above `<h1>` to `<h3>`, zero pill badges, zero ping/pulsing status dots, zero purple/neon glow blobs, zero generic icon-in-circle card grids, zero `01`/`02`/`03` decorative boxes, zero heavy muddy drop shadows, zero mobile hamburger menus, and zero preloader/cinematic delays that hide Hero LCP (`opacity-100` on initial paint is mandatory across all tiers).
- **FULL CREATIVE FREEDOM:** Outside the hard ban above, NEVER retreat into plain, timid minimalism or flat documentation templates. Push visual craft to Awwwards Studio / Framer / Webflow standards governed by the canonical **3-Tier Typography & Interaction Craft Matrix** in `.prompts/02-core-stages/02_STAGE_DESIGN_DNA.md`, anchored strictly by Business Clarity (Client is Hero) and fast `375px` native mobile scroll with Bottom Dynamic Capsule clearance (`pb-24 md:pb-0`).
- **UNIVERSAL PHYSICS LAWS (ALL TIERS):** (1) **GPU-Only:** animate strictly `transform`, `opacity`, and `clip-path` (never `top`, `left`, `width`, `height`, or `margin`). (2) **Desktop-Only Micro-Craft Gate:** gate hover/cursor/magnetic micro-interactions behind `@media (hover: hover) and (pointer: fine)` + runtime `window.matchMedia` so touch devices render 0 DOM, attach 0 listeners, and never block Mobile Native Scroll or `#mobile-nav-container`. (3) **Copy Discipline:** visual boldness never relaxes anti-slop copy laws.

---

## V. PRE-FLIGHT COMPLIANCE CHECKLIST (Stage 3 Gate)

```markdown
[ ] lucide-astro <Icon/> used (zero decorative 01/02 boxes)
[ ] Zero em/en-dashes, hanging hyphens, or // symbols; Heading-First enforced
[ ] Pure Tailwind v4: bg-(--var), /50 slash, bg-linear-to-*, gap-*, aspect-video, zero transition-all
[ ] Centralized DESIGN.md tokens consumed (zero ad-hoc hex/px brackets)
[ ] Astro <Image/> static imports only (zero raw <img>)
[ ] Bottom Dynamic Capsule mobile nav + pb-24 md:pb-0 + Adaptive Footer per DESIGN.md
[ ] Tier Matrix & Physics obeyed per 02_STAGE_DESIGN_DNA.md (T1 proportional H1 + CSS conversion craft only | T2 editorial H1 + desktop-only GPU micro-craft + optional desktop Contextual Cursor, 0 GSAP | T3 expressive H1 + Motion Contract + Protected GSAP >= 1024px | GPU-only transform/opacity/clip-path | Hero LCP opacity-100)
[ ] Clean Security (sanitized inputs, noopener noreferrer, zero XSS, zero user-select body lock)
[ ] Passed Squint Test & 375px mobile overflow check
```
