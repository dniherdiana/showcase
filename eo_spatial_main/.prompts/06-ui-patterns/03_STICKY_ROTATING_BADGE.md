# UI PATTERN 03: DESKTOP FLOATING ROTATING STAMP (V4.0 — PURE CSS)

- **Allowed Tiers:** `Tier 2 (Bisnis)` · `Tier 3 (Bisnis + Storytelling)` *(Selective — creative/editorial presets only)*
- **Forbidden In:** `Tier 1 (UMKM)` & **ALL Mobile Viewports** *(strictly desktop `hidden md:block` so it NEVER collides with the Mobile Bottom Dynamic Capsule)*
- **Motion Stack:** 100% Pure CSS GPU rotation (Zero GSAP, Zero JS)
- **Obey `GEMINI.md` first.**

## 1. Astro 5 + Tailwind v4 Structure
Uses props (zero hardcoded studio name), `lucide-astro` icon (zero emoji), semantic `@theme` tokens, and `hidden md:block` isolation:

```astro
---
/* byDDLK V4 Pattern | Desktop Rotating Stamp | Tier 2/3 */
import { ArrowUpRight } from "lucide-astro";

interface Props {
  href?: string;
  ariaLabel: string;
  ringText: string; // e.g., "· START A PROJECT · STUDIO NAME ·"
}

const { href = "#contact", ariaLabel, ringText } = Astro.props;
---

<aside class="hidden md:block fixed bottom-6 right-6 z-40">
  <a
    href={href}
    aria-label={ariaLabel}
    class="group btn-thunk relative flex h-24 w-24 items-center justify-center rounded-full bg-surface-panel border border-border-subtle text-ink-primary shadow-l2 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
  >
    <ArrowUpRight class="relative z-10 h-5 w-5 text-brand-accent transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>

    <svg
      class="agency-rotating-stamp pointer-events-none absolute inset-0 h-full w-full p-2 text-ink-muted fill-current"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <path
        id="stampCirclePath"
        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
        fill="transparent"
      />
      <text font-size="9.5" letter-spacing="2.2" class="font-mono uppercase">
        <textPath href="#stampCirclePath" startOffset="0%">
          {ringText}
        </textPath>
      </text>
    </svg>
  </a>
</aside>
```

## 2. CSS Core (`src/styles/animations.css`)
```css
@media (prefers-reduced-motion: no-preference) {
  @keyframes spin-stamp {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .agency-rotating-stamp {
    animation: spin-stamp 22s linear infinite;
    transform-origin: center center;
    will-change: transform;
  }
  .group:hover .agency-rotating-stamp {
    animation-play-state: paused;
  }
}
```
