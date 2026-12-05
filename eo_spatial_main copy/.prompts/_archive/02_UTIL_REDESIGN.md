# 🔄 TOTAL ARCHITECTURAL REDESIGN PROTOCOL (V4.0)

**Calibrated Models (`gemini-cli`):**
- **Design Contract & DOM Blueprint Overhaul:** `Gemini 4 Neon (high)`
- **Multi-Page Code Rebuild Execution:** `Gemini 4 Neon (medium)`
- **Audit & Hardening After Rebuild:** Pass 3.5A `Hydrogen (high)` → Pass 3.5B `Neon (high)`

**Obey `GEMINI.md` first.**

---

## 🚫 Prime Directive: Zero CSS-Reskinning

Swapping colors or fonts over a legacy layout is an **automatic failure**. Total Redesign requires demolishing legacy DOM grids and rebuilding component structures strictly from the chosen Preset in the **72 Taste Presets Catalog** (JIT-loaded from `.prompts/04-directives/taste-presets/preset_XX.md`).

### Non-Negotiable Redesign Laws
1. **Total DOM Mutation & Grayscale Test:** Pre- and post-redesign layouts converted to grayscale MUST show fundamentally transformed grid ratios, Hero topology, and spatial rhythm.
2. **Brand Color Sovereignty:** The Preset dictates layout topology, typography pairing, radius scope, and depth model. **NEVER overwrite the client's authentic brand colors** harvested from existing `src/styles/global.css` or client intake.
3. **Mobile Bottom Dynamic Capsule (Zero-Patch Rule):** Completely purge legacy top hamburger markup (`#css-nav-toggle`, drawers) and rebuild `src/components/common/Navbar.astro` with `hidden md:block` desktop header + `id="mobile-nav-container"` Bottom Dynamic Capsule + `pb-24 md:pb-0` on `<main>` or `<body>`.
4. **Adaptive Footer & Conditional Islands:** Match Footer mode (`ENTERPRISE_MEGA_FOOTER` or `ARCHITECTURAL_MINIMAL_FOOTER`) and Svelte 5 island allocation strictly to the project Tier in `DESIGN.md` (do NOT inject unnecessary Svelte islands into 100% static Tier 1/2 builds).
5. **Scroll-Based Visual Ratio & Engineered Peak:** Hero (~90% visual/whitespace : 10% text) → Mid-scroll (~60% visual : 40% text) → Conversion/Pricing (~90% crisp text/UI : 10% visual), obeying `Calm → Engineered Peak → Calm`.
6. **Clean Security & UX:** Keep all security gates intact, and purge any legacy `user-select: none` body locks or right-click blockers if present.

---

## ⚡ 4-Step Redesign Execution Pipeline

1. **Phase 1 — Brand & Content Harvest:**
   Extract authentic brand hex/OKLCH palette from `src/styles/global.css`, harvest all substantive copy & media assets from `src/`, decouple text into 1:1 sibling `.data.js` files, and strip all anti-slop violations (`—`/`–`, eyebrows, `//`).
2. **Phase 2 — JIT Preset Lock & Visitor Mode (`Neon high`):**
   - Classify Visitor Mode: *Persuade (Marketing)* | *Operate (Workspace)* | *Read (Editorial/Docs)* | *Experience (Portfolio/Showcase)*.
   - Read ONLY the chosen row in `.prompts/04-directives/02_TASTE_PRESETS.md` (§02.1) and the single file `.prompts/04-directives/taste-presets/preset_XX.md`.
   - Update root `DESIGN.md`, `.dniwebcraft/stage2_output.md`, and `.dniwebcraft/page_signature_manifest.md` (preserving client brand colors).
3. **Phase 3 — Total DOM & Shell Rebuild (`Neon medium`):**
   - Update `src/styles/global.css` (`@import "tailwindcss";` + `@theme` v4 tokens).
   - Rebuild `Layout.astro`, `src/components/common/Navbar.astro` (Bottom Dynamic Capsule), and `src/components/common/Footer.astro` (Adaptive Footer).
   - Rebuild pages sequentially following locked DOM skeletons, Astro `<Image />`, `lucide-astro` icons, and Tier-Split Motion (`Pure CSS` vs `Protected GSAP`).
4. **Phase 4 — Mechanical Compliance Gate (`rg`):**

```bash
# 1. Zero em/en-dashes & literal //
rg -nP '[\x{2014}\x{2013}]' src/
rg -nP '\x{002F}\x{002F}' src/components/**/*.data.js

# 2. Zero eyebrows & single H1 check
rg -n "sectionLabel|tagline|telemetryTag|eyebrow" src/components/
rg -n "<h1" src/pages/ src/components/

# 3. Pure Tailwind v4 check (MUST return 0)
rg -nP '/\[0\.\d+\]|bg-\[var\(|text-\[var\(|border-\[var\(' src/
rg -nP '\b(shadow-sm|outline-none|bg-gradient-to|aspect-\[16/9\]|aspect-\[1/1\]|space-y-|space-x-|transition-all)\b' src/

# 4. Zero hamburger menus (MUST return 0) & Bottom Dynamic Capsule present (MUST match)
rg -i '\b(hamburger|ham-icon|css-nav-toggle|nav-toggle)\b' src/
rg 'id="mobile-nav-container"' src/components/common/Navbar.astro && rg 'id="btn-open-menu"' src/components/common/Navbar.astro

# 5. Zero raw <img> & zero unsafe HTML injection
rg -n "<img\b|set:html|\{@html|innerHTML" src/
```

---

## 📋 Ready-to-Deploy Redesign Prompt (`gemini-cli`)

```text
Read `GEMINI.md`, `.prompts/05-utilities/02_UTIL_REDESIGN.md`, `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md`, and `.prompts/04-directives/00_MASTER_DIRECTIVE.md`.

Apply PRESET: Preset [XX]

TOTAL ARCHITECTURAL REDESIGN (ZERO RESKINNING):
1. Brand Color Sovereignty: Harvest and lock the client's existing authentic brand palette from `src/styles/global.css` (do NOT overwrite brand colors with generic preset colors).
2. JIT Preset Read: Read ONLY `.prompts/04-directives/taste-presets/preset_[XX].md` and its single row in `02_TASTE_PRESETS.md` §02.1.
3. Update Contracts First: Refresh root `DESIGN.md`, `.dniwebcraft/stage2_output.md`, and `.dniwebcraft/page_signature_manifest.md` (including Island Hydration Contract, Adaptive Footer mode, and Tier-Split Motion).
4. Total DOM Mutation: Demolish legacy layout grids and top hamburger markup completely. Rebuild `src/components/common/Navbar.astro` (Bottom Dynamic Capsule + `pb-24 md:pb-0`), `Footer.astro`, and page components strictly following the Preset's `HERO_TOPOLOGY_LOCK`, `RADIUS_SCOPE`, `BORDER/DEPTH_MODEL`, and Pure Tailwind v4 syntax.
5. Run all Mechanical Compliance Gate `rg` commands and `pnpm run build` until 0 errors and 0 warnings.
```
