# UI PATTERN 02: STICKY STACKING CARDS (V4.0 — PURE CSS)

- **Allowed Tiers:** `Tier 2 (Bisnis)` · `Tier 3 (Bisnis + Storytelling)`
- **Forbidden In:** `Tier 1 (UMKM)` *(prioritize fast product scanning over stacked scroll choreography)*
- **Motion Stack:** 100% Pure CSS `position: sticky` (Zero GSAP, Zero JS)
- **Obey `GEMINI.md` first.**

## 1. Mechanism
Vertical stack where each card pins progressively lower using native CSS `sticky` and a calculated `top` offset, revealing layered headers as the user scrolls.

## 2. Astro 5 + Tailwind v4 Structure
Consume semantic tokens from `global.css` (`DESIGN.md`) — zero hardcoded `bg-white`, `shadow-sm`, or `transition-all`:

```astro
---
/* byDDLK V4 Pattern | Sticky Stacking Cards | Tier 2/3 */
interface StackItem {
  title: string;
  description: string;
}
interface Props {
  items: StackItem[];
}
const { items } = Astro.props;
---

<div class="relative flex flex-col gap-6 pb-12">
  {items.map((item, idx) => (
    <article
      class="sticky bg-surface-panel text-ink-primary rounded-card border border-border-subtle p-6 md:p-8 shadow-l1 transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
      style={`top: calc(5.5rem + ${idx * 16}px);`}
    >
      <h3 class="font-display text-xl md:text-2xl font-semibold text-ink-primary">
        {item.title}
      </h3>
      <p class="mt-3 max-w-prose text-ink-muted leading-relaxed">
        {item.description}
      </p>
    </article>
  ))}
</div>
```

## 3. Hard Layout Rules
- Never place `overflow-hidden` or `overflow-clip` on any ancestor wrapper (breaks native CSS `sticky`; use `overflow-x-clip` ONLY on section/`<main>` horizontal guards per `GEMINI.md`).
- Keep `pb-12` on the stack wrapper so the final card releases cleanly at the section boundary.
- Respect the active Preset's `rounded-card` and depth model (omit `shadow-l1` on flat hairline presets).
