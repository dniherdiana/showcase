# 🎨 DESIGN SYSTEM CONTRACT & TAILWIND V4 CONSTITUTION (V4.0)

**Single Source of Truth for `src/styles/global.css` · Zero Hardcoded Component Values · 100% Native Tailwind v4**

All `gemini-cli` sessions (`Neon high`, `Neon medium`, `Hydrogen high`) MUST strictly enforce this constitution whenever authoring `DESIGN.md`, `src/styles/global.css`, or any component in `src/components/`.

---

## 🚫 1. THE ANTI-V3 CONSTITUTION (BANNED VS MANDATORY SYNTAX)

Tailwind v4 is CSS-first. Any legacy v3 pattern triggers compiler warnings or breaks build consistency:

| Category | ❌ STRICTLY FORBIDDEN (Legacy v3 / Slop) | ✅ STRICTLY MANDATORY (Native v4) | Rationale |
| :--- | :--- | :--- | :--- |
| **CSS Entry Point** | `@tailwind base;`<br>`@tailwind components;`<br>`@tailwind utilities;` | `@import "tailwindcss";` | Legacy `@tailwind` directives are deprecated in v4. |
| **Config File** | `tailwind.config.js` / `.ts` / `.mjs` / `.cjs` | Pure CSS `@theme` inside `src/styles/global.css` | CSS-first configuration eliminates config ambiguity. |
| **Color Opacity** | `bg-opacity-50`, `text-opacity-80`<br>`bg-black/[0.5]`, `border-white/[0.08]` | Native integer slash:<br>`bg-black/50`, `text-white/80`, `border-white/8` | Eliminates deprecated opacity classes and decimal brackets. |
| **CSS Variables** | `bg-[var(--bg-canvas)]`<br>`text-[var(--text-main)]` | Native parenthesis shorthand:<br>`bg-(--bg-canvas)`, `text-(--text-main)` | Native Tailwind v4 variable syntax. |
| **Variable Opacity** | `bg-[var(--accent-brand)]/50` | `bg-(--accent-brand)/50` | Clean opacity modifier directly on v4 variable syntax. |
| **Linear Gradients** | `bg-gradient-to-r`, `bg-gradient-to-b` | `bg-linear-to-r`, `bg-linear-to-b` | Renamed in Tailwind v4. |
| **Layout Spacing** | `space-y-4`, `space-x-6` | `flex flex-col gap-4`, `flex gap-6`, `grid gap-6` | Native CSS `gap` avoids fragile child margin selectors. |
| **Flex & Misc** | `flex-shrink-0`, `flex-grow`<br>`shadow-sm`, `outline-none` | `shrink-0`, `grow`<br>`shadow-xs`, `outline-hidden` | Official Tailwind v4 utility renames. |
| **Aspect Ratio** | `@tailwindcss/aspect-ratio`<br>`aspect-[16/9]`, `aspect-[1/1]` | `aspect-video`, `aspect-square`, `aspect-4/3`, `aspect-16/10` | Native v4 aspect utilities prevent arbitrary bracket lint failures. |
| **Transitions** | `transition-all` | Explicit properties:<br>`transition-[transform,opacity,border-color]` | Prevents layout thrashing and accidental property transitions. |
| **Custom Utilities** | Ad-hoc overrides inside `@layer utilities` | Native `@utility name { ... }` or semantic CSS classes in `global.css` | Native Tailwind v4 utility registration & predictable cascade. |
| **Plugins** | `plugins: [require('@tailwindcss/typography')]` | `@plugin "@tailwindcss/typography";` in CSS | Native v4 CSS plugin loading. |
| **Hardcoded Brackets** | Inline ad-hoc classes inside components:<br>`text-[54px]`, `py-[96px]`, `bg-[#0e0e11]`, `max-w-[65ch]` | **BANNED IN COMPONENTS.** Register preset values in `@theme` / `:root` and use `max-w-prose`. | Single-file theming; zero drift across pages. |

---

## 🏛️ 2. CENTRALIZED `src/styles/global.css` ARCHITECTURE

All colors, fluid typography curves, spacing tokens, preset radii, chromatic shadows, and motion tokens MUST live inside `src/styles/global.css`. *(Replace the example non-blacklisted font names below with the exact display/body pairing locked in `DESIGN.md`.)*

```css
/* byDDLK V4 DNA | Single Source of Truth | Tailwind CSS v4 */

@import "tailwindcss";
@import "./animations.css";

/* --------------------------------------------------------------------------
   1. TAILWIND V4 @THEME TOKENS (Off-Blacklist Font Pairing & Semantic Palette)
   -------------------------------------------------------------------------- */
@theme {
  /* Typography: Replace with locked non-blacklisted pairing from DESIGN.md */
  --font-display: "Fraunces", Georgia, serif;
  --font-body: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  /* Semantic Color Registry */
  --color-surface-ground: var(--bg-canvas);
  --color-surface-panel: var(--bg-surface);
  --color-surface-hover: var(--bg-surface-hover);
  --color-ink-primary: var(--text-main);
  --color-ink-muted: var(--text-muted);
  --color-brand-accent: var(--accent-brand);
  --color-brand-accent-text: var(--accent-brand-text);
  --color-border-subtle: var(--border-subtle);

  /* Preset Radius Scope (Governed strictly by chosen Preset) */
  --radius-card: var(--preset-radius-card);
  --radius-button: var(--preset-radius-button);

  /* Chromatic Elevation Tokens (Brand-tinted, never flat gray shadow-lg) */
  --shadow-l1: 0 1px 2px oklch(0.15 0.02 250 / 0.08);
  --shadow-l2: 0 10px 30px -10px oklch(0.15 0.04 250 / 0.16), 0 1px 3px oklch(0.15 0.02 250 / 0.08);
}

/* --------------------------------------------------------------------------
   2. ROOT DESIGN TOKENS (SYNTAX EXAMPLE — DO NOT HARDCODE DARK POLARITY ON BRIGHT CLIENTS)
   Replace palette polarity (prefer clean light canvas for local services/clinics/UMKM unless dark requested)
   and set --font-size-hero strictly per 02_STAGE_DESIGN_DNA.md Tier Matrix:
   Tier 1: clamp(1.85rem, 3.2vw, 3.25rem) | Tier 2: clamp(2.1rem, 4.2vw, 4.25rem) | Tier 3: clamp(2.5rem, 6.5vw, 7.5rem)
   -------------------------------------------------------------------------- */
:root {
  /* Semantic Palette (OKLCH / HEX derived from Client Brand or Preset) */
  --bg-canvas: oklch(0.14 0.008 260);
  --bg-surface: oklch(0.19 0.01 260);
  --bg-surface-hover: oklch(0.23 0.012 260);
  --border-subtle: oklch(0.95 0.005 260 / 0.1);
  --text-main: oklch(0.96 0.005 260);
  --text-muted: oklch(0.74 0.01 260);
  --accent-brand: oklch(0.68 0.16 45);
  --accent-brand-text: oklch(0.14 0.01 45);

  /* Fluid Editorial Typography (375px safe -> commanding desktop scale) */
  --font-size-hero: clamp(2.25rem, 5.5vw, 4.75rem);
  --line-height-hero: 1.05;
  --font-size-h2: clamp(1.75rem, 3.6vw, 3rem);
  --line-height-h2: 1.12;
  --font-size-body: 1.0625rem;
  --line-height-body: 1.6;

  /* Spatial & Geometry Tokens */
  --space-section-py: clamp(3.75rem, 7vw, 7.5rem);
  --preset-radius-card: 0px;       /* Match chosen Preset RADIUS_SCOPE */
  --preset-radius-button: 9999px;  /* Match chosen Preset button shape */

  /* Calibrated Motion Tokens (UI Micro vs Editorial Scroll Reveal) */
  --duration-ui: 180ms;
  --ease-thunk: cubic-bezier(0.2, 0, 0, 1);
  --duration-reveal: 700ms;
  --ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);
}

/* --------------------------------------------------------------------------
   3. BROWSER SURFACES & CRAFT FLOOR
   -------------------------------------------------------------------------- */
::selection {
  background-color: color-mix(in oklch, var(--accent-brand) 25%, transparent);
  color: var(--text-main);
}

input, textarea, select {
  caret-color: var(--accent-brand);
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

/* --------------------------------------------------------------------------
   4. CENTRALIZED SEMANTIC HOOKS (Consumed by .astro & .svelte components)
   -------------------------------------------------------------------------- */
.hero-headline {
  font-family: var(--font-display);
  font-size: var(--font-size-hero);
  line-height: var(--line-height-hero);
  color: var(--text-main);
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.section-headline {
  font-family: var(--font-display);
  font-size: var(--font-size-h2);
  line-height: var(--line-height-h2);
  color: var(--text-main);
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.section-wrapper {
  padding-top: var(--space-section-py);
  padding-bottom: var(--space-section-py);
}

.btn-thunk {
  transition-property: transform, background-color, border-color, box-shadow;
  transition-duration: var(--duration-ui);
  transition-timing-function: var(--ease-thunk);
}
.btn-thunk:hover { transform: translateY(-1px); }
.btn-thunk:active { transform: translateY(1px) scale(0.97); }
```

---

## 🛡️ 3. COMPONENT CONSUMPTION LAW

Components in `src/components/` MUST consume centralized semantic utilities and native v4 variable syntax — NEVER raw hex or pixel brackets:

```astro
<!-- ✅ CORRECT: Pure Tailwind v4 + Centralized Design Tokens -->
<section class="section-wrapper bg-surface-ground text-ink-primary">
  <div class="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
    <h1 class="hero-headline font-semibold max-w-[680px]">
      {data.headline}
    </h1>
    <p class="mt-6 max-w-prose text-ink-muted leading-relaxed">
      {data.subhead}
    </p>
    <div class="mt-8 flex flex-wrap gap-4">
      <a
        href={data.ctaHref}
        class="btn-thunk inline-flex min-h-12 items-center px-7 bg-brand-accent text-brand-accent-text font-medium rounded-button focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
      >
        {data.ctaLabel}
      </a>
    </div>
  </div>
</section>
```
