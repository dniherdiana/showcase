# ANIMATION_LIBRARY & MICRO-INTERACTIONS

This file serves as the custom animation engine library. 
You (Developer) may insert CSS utility classes, Lenis Smooth Scroll scripts, or animation wrapper components here.

================================================================================
I. ANIMATION USAGE RULES FOR AI (STAGE 3 / 3.5)
================================================================================
If the user instructs "Apply animation from ANIMATION_LIBRARY", the AI MUST:
1. Read the animation class definitions below.
2. Insert animation classes ONLY on appropriate elements (Headings, Bento Cards, Buttons, Image Wrappers).
3. Ensure the presence of a *stagger effect* (sequential delays) so elements do not appear simultaneously.
4. STRICTLY PROHIBITED from animating the `<main>` tag or parent containers as a whole; animations must occur at the child element level.

================================================================================
II. CUSTOM ANIMATION COLLECTION & BACKGROUND EFFECTS
================================================================================

The curated collection of animations and visual effects has been isolated into the `../06-ui-components/animations/` folder. When requested to apply a specific effect, refer to the following files:

## A. Background Effects (Astro Components)
- `06-ui-components/animations/background-effects/HeroParallaxOverlay.astro` : Parallax overlay for the Hero image.
- `06-ui-components/animations/background-effects/InteractiveBgGlowing.astro` : Interactive glow effect tracking the cursor.
- `06-ui-components/animations/background-effects/ParticleBackground.astro` : Subtle particle background.

## B. CSS Reveal & Scroll Animations
- `06-ui-components/animations/css-animations/reveal.css` & `global-reveal.css` : Core CSS files for IntersectionObserver reveal animations (fade-up, fade-in).
- `06-ui-components/animations/css-animations/stats-scroll.css` : Specialized animation effects for numbers/stats during scroll.

## C. Component-Specific
- `06-ui-components/animations/components/Stats.astro` : Interactive running counter/number component. (Use data from `stats-data.md` if content reference is required).

## D. Micro-Transitions & Interactive Kinetics (transitions.dev)
The complete library of 32 zero-dependency, pure CSS micro-transitions is located in `06-ui-components/animations/transitions-dev/`:
- `_root.css`: Global semantic motion tokens (`:root { --duration-*: ...; --ease-*: ...; }`).
- `README.md`: Master catalog mapping interaction types to recipe files.
- `01-card-resize.md` to `32-banner-stacking.md`: Modular CSS and HTML snippets for micro-interactions (Card resize, Number pop-in, Notification badge, Text swap, Menu dropdown, Modal, Panel reveal, Page side-by-side, Icon swap, Success check, Avatar group hover, Error shake, Accordion, etc.).

*(Developer & AI: When building interactive elements such as burger buttons, dropdown menus, form errors, modals, and accordions, the AI MUST reference and implement the appropriate micro-transition recipes from this library rather than generic or abrupt CSS).*

================================================================================
III. EXCEPTIONS (ANTI-SLOP MOTION GATE)
================================================================================
- STRICTLY PROHIBITED from employing continuous floating animations (floating keyframes).
- STRICTLY PROHIBITED from animating long paragraph text (body text) as it compromises readability.
- All hover interactions MUST utilize the *cubic-bezier(0.2, 0, 0, 1)* curve (The Thunk Test) with a duration of 150-200ms.

================================================================================
IV. DETERMINISTIC MOTION TOKENS (PERFORMANCE STANDARD)
================================================================================
All CSS animations and interactive transitions MUST adhere to deterministic motion tokens:
1. **Durations:**
   - `fast`: `0.18s` (micro-interactions, button presses, tooltips)
   - `normal`: `0.35s` (card hovers, dialog entrances, accordion toggles)
   - `slow`: `0.60s` (full-page transitions, layout reconfigurations)
2. **Easing Curves:**
   - `smooth`: `cubic-bezier(0.22, 1, 0.36, 1)` (fluid natural reveals, hero entrances)
   - `sharp`: `cubic-bezier(0.4, 0, 0.2, 1)` (tactile exits, snappy closures)
   - `thunk`: `cubic-bezier(0.2, 0, 0, 1)` (tactile buttons, physical feel)
3. **Distance Scale:**
   - `sm`: `8px` (subtle hover lifts)
   - `md`: `16px` (standard content fade-ups)
   - `lg`: `24px` (dominant hero entries)

================================================================================
V. LOW-END DEVICE ADAPTATION & ACCESSIBILITY (HARDWARE HEURISTIC)
================================================================================
1. **Accessibility (`prefers-reduced-motion`):**
   - In CSS: Wrap motion under `@media (prefers-reduced-motion: no-preference)`.
   - When reduced motion is active, set duration to 0s and transform to none.
2. **Hardware Concurrency & Memory Throttling:**
   For interactive islands or canvas effects, inspect client capabilities:
   ```javascript
   const isLowEnd =
     typeof navigator !== "undefined" && (
       (navigator.deviceMemory !== undefined && navigator.deviceMemory <= 2) ||
       (navigator.deviceMemory === undefined && navigator.hardwareConcurrency <= 4)
     );
   ```
   If `isLowEnd` is true:
   - Disable computationally intensive CSS filters (`backdrop-blur-*`, heavy `drop-shadow`).
   - Clamp all transition durations to max 0.15s or disable continuous physics.

================================================================================
VI. MODERN MOTION PACKAGE INTEGRITY (REACT / NEXT.JS / ASTRO REACT ISLANDS)
================================================================================
- Modern ecosystem (React 19 / Next.js 15): STRICTLY use `import { motion, AnimatePresence } from "motion/react"`.
- Legacy ecosystem: `import { motion, AnimatePresence } from "framer-motion"`.
- STRICT BAN ON MIXING: Never import from both in the same codebase; doing so breaks `AnimatePresence` scheduler and causes silent hydration failure.


### Y. CODE-DRIVEN MOTION & KINETIC TYPOGRAPHY (NO AFTER EFFECTS NEEDED)
You must apply advanced motion design directly via CSS/JS without relying on external video tools.
1. **Kinetic Marquee:** Use infinite CSS animations (`@keyframes marquee`) for text rails or logos to create a sense of continuous movement.
2. **Reveal on Scroll (Intersection Observer):** Elements should not just appear; they must elegantly fade up or scale in (`opacity-0 translate-y-4` to `opacity-100 translate-y-0 duration-700`) as they enter the viewport.
3. **Parallax Depth:** Apply slight `translate-y` transforms based on scroll position to hero images or background elements to create spatial depth.


3. **The Physics Curve (Mass & Spring Simulation):**
   Never use default Tailwind transitions (like `ease-in-out`) which feel cheap and linear. ALL state transitions (hover, active, reveals) MUST use a custom cubic bezier that simulates real-world mass:
   `transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]`
