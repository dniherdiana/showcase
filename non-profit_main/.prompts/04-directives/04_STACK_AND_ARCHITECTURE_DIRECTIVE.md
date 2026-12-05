# 📐 STACK, DIRECTORY & OPTICAL CRAFT DIRECTIVE (V4.0)

*Inherits root stack, Svelte 5 Runes, Tailwind v4, 3-Tier Motion, and Clean Security laws from `GEMINI.md` without repeating them here.*

---

## I. ASTRO CONFIG & DIRECTORY HIERARCHY

```javascript
// astro.config.mjs (omit svelte() only when zero interactive islands exist)
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://example.com',
  integrations: [svelte(), sitemap()],
  vite: { plugins: [tailwindcss()] }
});
```

```text
src/
├── styles/{animations.css, global.css}      # Motion tokens + @import "tailwindcss" + @theme
├── layouts/Layout.astro                     # Master shell, Desktop Lenis, basic SEO, pb-24 md:pb-0
├── assets/images/                           # Static local images for Astro <Image/>
├── scripts/GsapMotion.ts                    # Tier 3 Brand Storytelling & Custom Scope ONLY (`STORYTELLING_GSAP_v4.md`; omitted in T1, T2 & UMKM)
├── components/
│   ├── base/                                # Button.astro, Container.astro, SectionHeader.astro, HairlineDivider.astro
│   ├── common/                              # Navbar.astro (Bottom Dynamic Capsule), Footer.astro (Adaptive)
│   ├── [route]Page/                         # Page-scoped sections + strict 1:1 sibling *.data.js
│   └── islands/                             # Conditional Svelte 5 Runes islands (if mapped in DESIGN.md)
└── pages/*.astro                            # Minimal orchestrators (< 100 lines each)
```

- **Base Primitives:** `Button.astro` (`.btn-thunk`, `min-h-12`, `px-6` to `px-8`, 1–4 word single-line label) · `Container.astro` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-16`; narrow reading width uses inner `max-w-3xl mx-auto`) · `SectionHeader.astro` (Heading-First `<h2>`) · `HairlineDivider.astro` (1px rule).
- **Semantic HTML5 & Icons:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, `<ul>`/`<li>`, `<time>`. Reserve `<div>` strictly for layout wrappers (never attach click handlers to `<div>`). Import icons from `lucide-astro` (`strokeWidth` `1.5` or `2`). Clean up all listeners on unmount; keep Svelte `$state` immutable (`[...prev, item]`).

---

## II. OPTICAL CRAFT, MICRO-UI & GESTALT PRECISION

1. **Elevation & Radius Discipline:** Obey the active Preset's `RADIUS_SCOPE` and `BORDER/DEPTH_MODEL` verbatim.
   - **Zero Ghost Cards:** Choose ONE elevation signal per surface — either a 1px hairline border OR a calibrated chromatic shadow, never both loudly stacked.
   - **Concentric Border Radius Formula:** `Inner Radius = Outer Radius - Padding` (if `< 2px`, keep inner element square).
2. **Typography & Measure:** Constrain paragraphs with `max-w-prose` (or `max-w-2xl`) and Hero `<h1>` to `max-w-[680px]` with `text-balance`. Apply inverse line-height + tighter tracking on larger headings; use `tabular-nums` on prices, metrics, and tables. Always use Tailwind v4 variable shorthand (`bg-(--color-primary)`, `text-(--text-main)`, `border-(--border-subtle)`).
3. **Hero LCP `<Image />` Mandate & Media Integrity:** Above-the-fold Hero images MUST use static ES imports with eager priority and ZERO `opacity-0` fade:
   ```astro
   ---
   import { Image } from 'astro:assets';
   import heroImg from '../../assets/images/hero.webp';
   ---
   <Image src={heroImg} alt={data.heroAlt} loading="eager" fetchpriority="high" decoding="sync" sizes="(max-width: 768px) 100vw, 60vw" class="h-full w-full object-cover" />
   ```
   - Apply subtle outlines (`ring-1 ring-black/10` light / `ring-1 ring-white/10` dark) when media touches matching canvas tone. Lock aspect ratios (`aspect-video`, `aspect-square`, `aspect-4/3`, `aspect-16/10`) with explicit `sizes`. Animate framing wrappers inside `overflow-hidden`, never raw `<img>`.
4. **Micro-UI & Contrast:**
   - Inline tags (below headings/metadata rails only) MUST use `inline-flex w-fit` (never `w-full`).
   - Inputs matching parent backgrounds MUST enforce visible `border border-border-subtle` + `focus-visible:ring-2`.
   - Touch targets >= `44x44px` (`min-h-12` on primary CTAs); ONE visually dominant primary CTA style per viewport (Von Restorff).
   - **OKLCH Contrast Law:** Maintain `>= 50%` OKLCH Lightness (`L`) delta between primary ink and canvas, verified against WCAG AA (`>= 4.5:1` body, `>= 3:1` UI).

---

## III. HARDWARE ADAPTATION & MOBILE DEGRADATION

1. **Banned Scroll Listeners:** NEVER use `window.addEventListener("scroll", ...)` or reactive `window.scrollY`. Start scale reveals from `scale(0.96)` (never `scale(0)`).
2. **Low-End Device Hardware Heuristic:** For interactive islands or blur-heavy floating chrome, swap heavy `backdrop-blur-*` for solid tokens and clamp transitions to `<= 150ms` when true:
   ```javascript
   const isLowEndDevice =
     typeof navigator !== "undefined" && (
       (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2) ||
       (navigator.deviceMemory === undefined && navigator.hardwareConcurrency <= 4)
     );
   ```
3. **Mobile-First Spatial Degradation (`320px–375px`):** Use `min-h-[90svh]` (or `min-h-dvh` for full-bleed cinematic presets; NEVER `h-screen`). Scale tall squares cleanly (`aspect-video md:aspect-square`). Avoid negative absolute offsets (`-left-10`) that cause horizontal overflow. Log single-line milestones (`✅ [Component] implemented.`).
