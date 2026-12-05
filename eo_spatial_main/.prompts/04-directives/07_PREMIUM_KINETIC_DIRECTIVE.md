# DIRECTIVE 07: LIGHTWEIGHT PURE CSS + DESKTOP LENIS RECIPES (V4.0)

*Inherits root motion laws from `GEMINI.md` (T1, T2 & UMKM = Desktop-only Lenis + Pure CSS ringan, ZERO GSAP; Mobile = Native Scroll; zero LCP `opacity: 0` fade; zero `transition-all`). For Tier 3 Brand Storytelling & Custom Scope, use `.prompts/STORYTELLING_GSAP_v4.md`.*

---

## 1. LENIS DESKTOP SMOOTH SCROLL + ANCHOR BINDING (`src/layouts/Layout.astro`)

```astro
<script>
  import Lenis from "lenis";

  const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  const isDesktop = window.innerWidth >= 768 && !isTouchDevice;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Desktop-only Lenis + smooth #hash anchor scrolling
  if (isDesktop && !prefersReducedMotion) {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 0
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    document.addEventListener("click", (e) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -96 });
    });
  }

  // 2. Opt-in safe below-the-fold [data-reveal] observer (never traps content invisible)
  if (!prefersReducedMotion) {
    document.documentElement.classList.add("reveal-ready");
    const revealEls = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (revealEls.length > 0 && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "true");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.setAttribute("data-reveal", "true"));
    }
  }
</script>
```

### Mandatory DOM Harmony Rules (CSS + Lenis)
- **Sticky-Safe Sections:** Use `overflow-x-clip` on `<main>` and `<section>` wrappers (NEVER `overflow-hidden` over `position: sticky`).
- **Anchor Clearance:** Add `scroll-mt-24` to every `<section id="...">`.
- **Inner Scroll Containment:** Add `data-lenis-prevent overscroll-contain` to every `<dialog>`, drawer, or scrollable sidebar so desktop wheel scroll never bleeds to the page behind.
- **Performance Isolation:** Apply `content-visibility: auto; contain-intrinsic-size: auto 900px;` only to lower-page wrapper blocks that do NOT contain cross-section `sticky` elements.

---

## 2. SAFE BELOW-THE-FOLD REVEAL + 2-LAYER OVERSCAN IMAGE REVEAL (`animations.css`)

```css
/* src/styles/animations.css */
@media (prefers-reduced-motion: no-preference) {
  /* Opt-in below-the-fold reveal (NEVER attach to Hero above-the-fold) */
  html.reveal-ready [data-reveal]:not([data-reveal="true"]) {
    opacity: 0;
    transform: translateY(18px);
  }
  [data-reveal] {
    transition-property: opacity, transform;
    transition-duration: var(--duration-reveal, 700ms);
    transition-timing-function: var(--ease-editorial, cubic-bezier(0.16, 1, 0.3, 1));
    transition-delay: calc(var(--reveal-i, 0) * 65ms);
  }
  [data-reveal="true"] {
    opacity: 1;
    transform: translateY(0);
  }

  /* Cinematic Clip-Path Reveal */
  html.reveal-ready .clip-reveal:not([data-reveal="true"]) {
    clip-path: inset(100% 0 0 0);
  }
  .clip-reveal {
    clip-path: inset(0 0 0 0);
    transition: clip-path 850ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .clip-reveal-media {
    transform: scale(1.12);
    transition: transform 1050ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .clip-reveal[data-reveal="true"] .clip-reveal-media { transform: scale(1); }
}
```

```astro
---
import { Image } from "astro:assets";
import showcaseImg from "../../assets/images/showcase.webp";
---
<!-- 2-Layer Overscan Frame: prevents edge gaps during clip-reveal or CSS parallax -->
<figure class="clip-reveal overflow-hidden aspect-16/10 ring-1 ring-white/10" data-reveal>
  <div class="clip-reveal-media parallax-slow h-[116%] -mt-[8%] w-full">
    <Image alt={data.imageAlt} class="h-full w-full object-cover" sizes="(max-width: 768px) 100vw, 60vw" src={showcaseImg} />
  </div>
</figure>
```

---

## 3. TYPOGRAPHY KINETIC MASKING (ZERO-BLINK SSR · BELOW-THE-FOLD / DISPLAY SAFE)

Pre-render word spans at Astro build time (never split DOM via client JS in SSR/MPA) and animate strictly via pure `transform` (keep `opacity: 1` at all times; reserve for below-the-fold `<h2>` chapter reveals or ensure Hero `<h1>` paints immediately without `pb-1` descender clipping — use `pb-2` when display fonts have deep descenders):

```astro
<h2 class="section-headline font-semibold">
  {words.map((word, idx) => (
    <span class="inline-block overflow-hidden align-top mr-[0.24em] last:mr-0 pb-2">
      <span class="kinetic-word inline-block" style={`--w-idx: ${idx};`}>{word}</span>
    </span>
  ))}
</h2>
```

```css
@media (prefers-reduced-motion: no-preference) {
  @keyframes kineticWordSlide {
    0% { transform: translateY(115%); }
    100% { transform: translateY(0); }
  }
  .kinetic-word {
    animation: kineticWordSlide 750ms cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: calc(var(--w-idx, 0) * 40ms + 60ms);
    will-change: transform;
  }
}
```

---

## 4. PURE CSS SCROLL-DRIVEN PARALLAX (ZERO JS)

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    @keyframes parallax-y {
      from { transform: translateY(-8%); }
      to { transform: translateY(8%); }
    }
    .parallax-slow {
      animation: parallax-y linear both;
      animation-timeline: view();
      animation-range: entry-crossing 0% exit-crossing 100%;
    }
  }
}
```

---

## 5. FREQUENCY GATE, `linear()` SPRING EASING & MOTION ANTI-SLOP

1. **Purposeful Frequency Gate & Child-Level Targeting:** Apply animation classes strictly at the child element level (never `<main>` or root wrappers), with staggered sibling delays (`45ms–120ms`). Utility actions = `150–250ms` (`cubic-bezier(0.2, 0, 0, 1)`, zero overshoot); editorial reveals = `600–800ms` (`cubic-bezier(0.16, 1, 0.3, 1)`); tactile exit/close = `180–220ms` (`cubic-bezier(0.4, 0, 0.2, 1)`).
2. **Pure CSS `linear()` Spring Easing:** When an expressive element needs tactile spring deceleration without JS libraries, define a CSS `linear()` token in `src/styles/animations.css` guarded by `@media (prefers-reduced-motion: reduce)`.
3. **Motion Anti-Slop Bans:** Zero `animate-pulse`/pinging dots, zero `filter: blur()` uniform card entrances, zero indiscriminate `hover:scale-105` on every card, zero stagger-spam on static `<h1>`/`<p>`/`<nav>`, and zero default marquees (use only if explicitly required by Preset, always paused on hover + reduced-motion).

## 6. VERIFIED LOCAL UI PATTERN INDEX (`.prompts/06-ui-patterns/`)
Use ONLY JIT-loaded `.prompts/06-ui-patterns/` recipes when matched to the active Tier in `DESIGN.md`:
- `02_STICKY_STACKING_CARDS.md` *(Tier 2 / Tier 3 editorial stacking)*
- `03_STICKY_ROTATING_BADGE.md` *(Tier 2 / Tier 3 desktop-only `hidden md:block`)*
- `04_PURE_CSS_CASE_STUDY_SPLIT.md` *(Tier 2 / Tier 3 zero-JS split showcase)*
- `05_STORE_NOTICE_SCHEMA_PATTERN.md` *(Tier 1 UMKM Store Notice + `FAQPage` JSON-LD)*
