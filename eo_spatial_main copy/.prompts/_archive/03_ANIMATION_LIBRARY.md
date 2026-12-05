# ANIMATION LIBRARY & MICRO-INTERACTIONS (V4.0)

**Obey `GEMINI.md` first.** This directive catalogs the studio's local animation modules and enforces deterministic, GPU-only motion tokens across Astro 5 + Svelte 5 + Tailwind v4.

---

## I. USAGE RULES (STAGE 3 & 3.5)

When applying animations from this library:
1. Apply animation classes strictly at the **child element level** (Headings, Media Frames, Buttons, Bento Cards). NEVER animate `<main>` or full-page root wrappers.
2. Apply deliberate staggered delays (`45ms–120ms`) so sibling elements enter with rhythmic pacing.
3. **LCP Safeguard:** NEVER animate `opacity` from `0` to `1` on above-the-fold Hero elements (Hero image or `<h1>`). Use pure `transform` or `clip-path` only.
4. **Tier-Split Gate:** Tier 1/2 & Katalog UMKM use Desktop Lenis + Pure CSS (**Zero GSAP**). Tier 3 Interactive uses Desktop Lenis + **Protected GSAP** (`gsap-cwv-optimizer`).

---

## II. LOCAL ANIMATION COLLECTION (`../06-ui-components/animations/`)

### A. Background & Atmospheric Effects (Astro Components)
- `06-ui-components/animations/background-effects/HeroParallaxOverlay.astro`: Subtle parallax overlay for Hero media.
- `06-ui-components/animations/background-effects/InteractiveBgGlowing.astro`: Subtle interactive glow *(use ONLY when explicitly required by a dark/tech Preset)*.
- `06-ui-components/animations/background-effects/ParticleBackground.astro`: Lightweight particle canvas *(must obey Low-End Device Heuristic below)*.

### B. CSS Reveal & Scroll Animations
- `06-ui-components/animations/css-animations/reveal.css` & `global-reveal.css`: Core CSS for below-the-fold `IntersectionObserver` reveals.
- `06-ui-components/animations/css-animations/stats-scroll.css`: Scroll-triggered number/stat entrance effects.

### C. Component-Specific
- `06-ui-components/animations/components/Stats.astro`: Running counter component (always paired with `tabular-nums`).

### D. Zero-Dependency Micro-Transitions (`transitions-dev`)
32 pure CSS micro-transition recipes live in `06-ui-components/animations/transitions-dev/`:
- `_root.css` & `README.md`: Semantic motion tokens and master recipe index.
- `01-card-resize.md` to `32-banner-stacking.md`: Modular CSS patterns for dropdowns, modals, panel reveals, icon swaps, error shakes, accordions, and card transitions.
*(Reference these recipes for UI state changes instead of writing abrupt or generic CSS.)*

---

## III. CALIBRATED MOTION TOKENS (SINGLE STANDARD)

Never use `transition-all` or default linear/`ease-in-out` curves. Always specify exact properties (`transition-[transform,opacity,border-color]`):

| Motion Layer | Duration | Easing Curve | Distance / Physics | Usage |
| :--- | :---: | :--- | :--- | :--- |
| **UI Micro-Interactions** | `150ms–250ms` | `cubic-bezier(0.2, 0, 0, 1)` *(Thunk)* | `translateY(-1px)`, `active:scale-97`, `scale(0.96 → 1)` | Buttons, links, card hovers, dropdowns, modals, toggles |
| **Editorial Scroll Reveal** *(Below-the-Fold)* | `600ms–800ms` | `cubic-bezier(0.16, 1, 0.3, 1)` *(Expo Out)* | `translateY(20px–30px)` | Section headings, media wrappers, bento reveals |
| **Tactile Exit / Close** | `180ms–220ms` | `cubic-bezier(0.4, 0, 0.2, 1)` *(Sharp)* | `scale(1 → 0.97)` | Dismissing modals, drawers, toasts |

### Anti-Slop Motion Bans
- **FORBIDDEN:** Continuous floating keyframes, decorative `animate-pulse`, pinging radar dots, wiggling icons, or animating long body paragraphs.
- **Marquees:** Do NOT inject infinite scrolling marquees by default; use ONLY if explicitly dictated by the active Preset grammar (e.g., maximalist/kinetic presets) and always pause on hover + `prefers-reduced-motion`.

---

## IV. ACCESSIBILITY & LOW-END DEVICE ADAPTATION

1. **Reduced Motion (Non-Negotiable):**
   Wrap all keyframes and transitions cleanly under `@media (prefers-reduced-motion: no-preference)` or neutralize them inside `@media (prefers-reduced-motion: reduce)` (`animation: none; transition-duration: 0.01ms; transform: none;`).
2. **Hardware Concurrency & Memory Heuristic:**
   For interactive islands, blur-heavy overlays, or canvas effects:
   ```javascript
   const isLowEndDevice =
     typeof navigator !== "undefined" && (
       (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2) ||
       (navigator.deviceMemory === undefined && navigator.hardwareConcurrency <= 4)
     );
   ```
   When `isLowEndDevice` is true:
   - Replace heavy `backdrop-blur-*` and `drop-shadow` filters with solid surface tokens.
   - Clamp UI transition durations to `<= 150ms` and disable continuous canvas/particle loops.
