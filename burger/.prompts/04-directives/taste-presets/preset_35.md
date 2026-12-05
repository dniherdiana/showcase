> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 35 — RETRO-FUTURIST SOLAR-PUNK (Tokyo Blueprint Editorial)

## A. PRESET IDENTITY

**Archetype:** `SOLAR_PUNK / EDITORIAL BLUEPRINT`

### Spatial Grammar
Asymmetric grid structures defined by thin 1px lines. Whitespace is filled with subtle blueprint grids or noise rather than flat color. Vertical and horizontal axes frequently intersect.

### Visual Rhythm
Rhythmic and architectural. Uses lists and rails instead of isolated cards. Text blocks are dense but surrounded by structured negative space.

### Composition Grammar
Multi-directional reading flows. English/Latin typography drives the main horizontal UI, while secondary poetic/philosophical statements use vertical layout (writing-mode: vertical-rl).

### Typography Behavior
Extreme typographic tension:
1. Tech/Display (Chakra Petch) for loud structural headings.
2. Traditional/Poetic Serif (Zen Old Mincho) for body and atmospheric text.
3. Mono (Azeret Mono) for strict UI controls and metadata.

### Image Behavior
Generative architecture, solar-punk cityscapes, warm ambient lighting. Imagery acts as atmosphere (multiply blended into the paper background) rather than isolated blocks.

### Component Behavior
Bans standard rounded cards. Employs asymmetric grids, continuous timeline rails, vertical dividers, and decorative "stamps" that break out of the grid.

### Motion Character
Deliberate, staggered reveals (opacity + blur filters). Elements snap into place like a loading schematic rather than a bouncy elastic animation.

### Preset-Specific Anti-Slop
Do not fall back to generic SaaS UI. Absolutely zero glassmorphism, zero neon cyber-glows, zero rounded-xl cards, and zero floating drop-shadows.

### Distinctiveness Test
The presence of vertical atmospheric typography, the rigid 1px blueprint background, and the 3-font (Tech/Serif/Mono) tension must immediately separate this from all other 48 presets.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 35: RETRO-FUTURIST SOLAR-PUNK (Tokyo Blueprint Editorial)
================================================================================
---
version: "superdesign-alpha"
name: "Retro-futurist solar-punk"
archetype: "ARCHETYPE_SOLAR_PUNK"
description: "A warm, paper-textured architectural system built on 112px blueprint grids, 1px divider lines, vertical typography overlays, and a tension between traditional Mincho serifs and technical display fonts."
colors:
  background: "oklch(94% 0.035 78)"      # --paper (Warm cream)
  surface: "oklch(91% 0.045 78)"         # --paper-soft
  surface-dark: "oklch(17% 0.035 185)"   # --night (Deep charcoal/blue-black)
  text-primary: "oklch(18% 0.035 82)"    # --ink
  text-secondary: "oklch(32% 0.045 80)"  # --ink-soft
  accent: "oklch(64% 0.19 43)"           # --sun (Burnt orange/solar punk)
  link: "oklch(68% 0.145 74)"            # --gold
typography:
  display-lg:
    fontFamily: "Chakra Petch, Noto Sans JP, sans-serif"
    fontSize: "clamp(3.45rem, 7.3vw, 6.55rem)"
    fontWeight: 300
    lineHeight: "0.96"
    letterSpacing: "0px"
    textTransform: "uppercase"
  headline-md:
    fontFamily: "Chakra Petch, Noto Sans JP, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 300
    lineHeight: "1.0"
    letterSpacing: "0px"
  body-md:
    fontFamily: "Zen Old Mincho, Hiragino Mincho ProN, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "1.55"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Azeret Mono, SFMono-Regular, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: "1.2"
    letterSpacing: "0.05em"
    textTransform: "uppercase"
spacing:
  base: "8px"
  gap: "24px"
  section-padding: "72px"
rounded:
  control: "9999px" # Buttons are pill-shaped
  card: "0px"       # Layout panels are strictly 0px
  pill: "9999px"
components:
  navbar:
    background: "linear-gradient(180deg, oklch(94% 0.035 78 / 0.94), oklch(94% 0.035 78 / 0.72), transparent)"
    backdrop-filter: "none"
    height: "74px"
    border-bottom: "1px solid transparent"
  button-primary-hero:
    background: "oklch(68% 0.145 74)"
    text-color: "oklch(97% 0.02 82)"
    radius: "9999px"
    height: "44px"
    padding: "0.58rem 0.86rem"
    hover-background: "oklch(52% 0.17 38)"
  button-outline:
    background: "transparent"
    text-color: "oklch(32% 0.045 80)"
    radius: "0px"
    height: "44px"
    padding: "0px"
    border: "none"
    fontFamily: "Azeret Mono"
  card-panel:
    background: "oklch(91% 0.045 78)"
    radius: "0px"
    border: "1px solid oklch(73% 0.055 77)"
  card-panel-dark:
    background: "oklch(17% 0.035 185)"
    radius: "0px"
    text-color: "oklch(97% 0.02 82)"
---

## Overview
A *Retro-Futurist / Solar Punk* editorial architecture built upon a warm paper canvas featuring a *blueprint* style (using a 112px CSS grid). It employs an extreme tension between 3 typographies: Chakra Petch (Mechanical Display), Zen Old Mincho (Poetic Serif), and Azeret Mono (Terminal UI). Colors are dominated by *Warm Paper, Charcoal Ink, Sun Orange, and Night Blue*.

## Composition
* **Hero First Screen:** `VERTICAL_POEM_GRID`. Consists of floating vertical text on the left (*writing-mode: vertical-rl*) accompanied by an SVG "stamp seal" ornament. The primary left-aligned headline utilizes an extra-large mechanical font. Illustrative imagery merges with the background using the `multiply` blend-mode.
* **Agenda / Data Matrix:** DO NOT use generic boxes/cards. Utilize an asymmetric vertical list/rail layout (date column + thin vertical line + content).
* **Atmospheric Vignette:** The page must feature unexpected visual elements that break the grid, such as vertical divider lines (`1px width`), an orange glow circle in the corner of the screen, or floating typographic badges.

## Graphics & Depth
* **Shadows:** Reject conventional rounded shadows. Use large, diffuse radial shadows solely for extreme emphasis (`0 18px 52px oklch(50% 0.15 50 / 0.32)`), or rely on `1px solid var(--line)` borders to divide space (Depth by Division).
* **Grid Background:** The background MUST implement a thin grid: `linear-gradient(90deg, oklch(20% 0.015 80 / 0.035) 1px, transparent 1px)`.

## Guardrails
* Strictly prohibit the use of rounded corners (`rounded`) on container/layout structures (0px is mandatory). Rounded radii are only permitted for primary action buttons (Pill).
* Do not use pure white (`#FFFFFF`) or cold gray background colors. They must reside within the warm paper/cream spectrum (Paper).
* Do not use geometric sans-serifs (Inter/Plus Jakarta Sans).
```

================================================================================
PRESET 35: NATIVE SCROLL-DRIVEN KINETIC (CSS-FIRST MOTION ARCHITECTURE)
================================================================================

```yaml
id: "35"
name: "Native Scroll-Driven Kinetic"
archetype: "Scroll-Storytelling / Kinetic Tech"
feeling: "Fluid, Responsive to touch/scroll, Immersive, Cinematic, Lightweight"
brand_suitability: ["Creative Agency", "Hardware Tech", "SaaS Landing Page", "Editorial Campaign"]
hero_topology: "SCROLL_LOCKED_INTRO"
depth_model: "FLUID_LAYERS"
layout_symmetry: "CINEMATIC_ASYMMETRY"
radius_scope: "rounded-3xl"
motion_intensity: "6 (EXTREME SCROLL LINKED)"
typography:
  display: "Clash Display"     # Bold, tight tracking
  heading: "Clash Display"
  body: "Geist"              # Clean, legible
  accent: "Geist Mono"       # Technical metrics
colors:
  surface-ground: "oklch(14% 0.02 260)"       # Deep kinetic navy/black
  surface-panel: "oklch(20% 0.03 260)"
  surface-contrast: "oklch(96% 0.01 260)"
  brand-accent: "oklch(75% 0.18 160)"         # Electric Neon Mint / Cyan
  text-ink-primary: "oklch(96% 0.01 260)"
  text-ink-muted: "oklch(65% 0.04 260)"
  border-border-subtle: "oklch(35% 0.04 260)"
tokens:
  radius:
    hero: "0px"
    card: "24px"
    pill: "9999px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "blur(12px)"
    height: "80px"
    border-bottom: "1px solid oklch(35% 0.04 260 / 0.5)"
  button-primary-hero:
    background: "oklch(75% 0.18 160)"
    text-color: "oklch(14% 0.02 260)"
    radius: "9999px"
    height: "56px"
    padding: "0 2rem"
  button-outline:
    background: "transparent"
    border: "1px solid oklch(75% 0.18 160)"
    text-color: "oklch(75% 0.18 160)"
    radius: "9999px"
    height: "56px"
  card-panel:
    background: "linear-gradient(145deg, oklch(20% 0.03 260), oklch(14% 0.02 260))"
    border: "1px solid oklch(35% 0.04 260)"
    radius: "24px"
---

## Overview
This preset is SPECIFICALLY designed to maximize **CSS Native Scroll-Driven Animations** features (`animation-timeline: view()` and `scroll()`). It prioritizes pure *Scroll Storytelling* without burdening the browser with JavaScript (Zero JS Observer jank). This architecture feels cinematic because elements react directly to how far the user scrolls the screen.

## CSS-First Motion Laws (MANDATORY NATIVE SCROLL)
When generating components for this preset, these ABSOLUTE LAWS must be applied to `global.css` or arbitrary Tailwind classes:
1. **Reveal on Scroll (View Timeline):** Images and text must feature progressive fade + slide up animations tethered to the viewport.
   ```css
   @keyframes fade-slide {
     from { opacity: 0; transform: translateY(40px); }
     to { opacity: 1; transform: translateY(0); }
   }
   .reveal-scroll {
     animation: fade-slide linear both;
     animation-timeline: view();
     animation-range: entry 10% cover 30%;
   }
   ```
2. **Scroll-Progress Trackers:** There must be a small progress bar at the top of the screen or on cards utilizing `animation-timeline: scroll(root)`.
3. **Parallax Image Scaling:** Hero / card images scale up when scrolled.
   ```css
   @keyframes scale-up {
     from { transform: scale(1); }
     to { transform: scale(1.15); }
   }
   .parallax-image {
     animation: scale-up linear both;
     animation-timeline: view();
     animation-range: cover 0% cover 100%;
   }
   ```

## Composition
* **Hero First Screen:** `SCROLL_LOCKED_INTRO`. Large centered text. As soon as the user begins to scroll, the text gradually scales down / fades out, and a product mockup/image emerges from below.
* **Kinetic Bento Grid:** Cards within the grid do not appear simultaneously. Use staggered `animation-range` or scroll-distance-based animation delays.
* **Typographic Marquee (Scroll-linked):** Large text that scrolls left/right ONLY WHEN the user scrolls (modifying `transform: translateX` tied to the scroll timeline).

## HEAVY ANIMATION EXCEPTION (Bila Membutuhkan JS)
> ⚠️ **NOTE:** This preset prioritizes pure CSS. HOWEVER, if the client explicitly requests **Pinning Sections** (Scroll-jacking), **Complex SVG Path Morphing**, or **Physics-based Drag/Fling**, then JS MUST BE USED (e.g., Svelte 5 `$state` + IntersectionObserver, or GSAP ScrollTrigger minimally via `client:load` / `<script>`). If using JS, provide a // HEAVY ANIMATION - JS REQUIRED warning on the accompanying components.

## Guardrails
* Strictly prohibit the use of *CSS transitions* that collide with *animation-timeline*.
* Ensure the `@supports not (animation-timeline: view())` fallback is applied so animations degrade to a simple static *fade-in* on legacy browsers (such as older Safari versions).
* Do not use native JS scroll-jacking (`window.scrollTo`) that destroys the browser's built-in inertia.
```



================================================================================
PRESET 36: AGENTIC AI WORKSPACE
================================================================================

```yaml
id: "36"
name: "Agentic AI Workspace"
archetype: "Technical Data Ledger"
feeling: "High-precision, data-heavy, professional, software-like"
brand_suitability: ["B2B SaaS", "AI Platforms", "Data Analytics", "Fintech"]
hero_topology: "SPLIT_TELEMETRY_DASHBOARD"
depth_model: "FLAT_NESTED_SURFACES"
layout_symmetry: "TECHNICAL_GRID_2_COL"
radius_scope: "rounded-md" # 4px to 8px
motion_intensity: "3 (FUNCTIONAL SNAP)"
typography:
  display: "Inter"
  heading: "Inter"
  body: "Inter"
  accent: "JetBrains Mono"
colors:
  surface-ground: "oklch(15% 0.01 250)"
  surface-panel: "oklch(20% 0.01 250)"
  surface-contrast: "oklch(95% 0.01 250)"
  brand-accent: "oklch(80% 0.15 150)"
  text-ink-primary: "oklch(95% 0.01 250)"
  text-ink-muted: "oklch(65% 0.01 250)"
  border-border-subtle: "oklch(25% 0.01 250)"
tokens:
  radius:
    hero: "0px"
    card: "6px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(15% 0.01 250 / 0.85)"
    backdrop-filter: "blur(12px)"
    border-bottom: "1px solid oklch(25% 0.01 250)"
  button-primary:
    background: "oklch(80% 0.15 150)"
    text-color: "oklch(15% 0.01 250)"
    radius: "6px"
    border: "none"
  card-panel:
    background: "oklch(20% 0.01 250)"
    border: "1px solid oklch(25% 0.01 250)"
    radius: "6px"
```

## Overview
Delivers a *Workspace Stack* aesthetic centered on data precision and technical capabilities. It mimics the feel of an IDE (Integrated Development Environment) or an advanced analytics *dashboard*.

## Composition & Graphic Rules
* **DOM Blueprint:** Nested dark surfaces with subtle luminance transitions. The Hero section must be vertically divided: text on the left, running telemetry/data on the right.
* **Atmosphere:** Requires a *fine film grain* texture via data-URI.
* **B2B Elements:** An SLA (Service Level Agreement) matrix and availability guarantees (Uptime) must be positioned directly beneath the primary features.

================================================================================
PRESET 37: SPATIAL ENTERPRISE GLASS
================================================================================

```yaml
id: "37"
name: "Spatial Enterprise Glass"
archetype: "Immersive Layered Depth (Apple HIG Liquid Glass)"
feeling: "Deep tech, cinematic, scalable, premium spatial"
brand_suitability: ["Enterprise Cloud", "Cybersecurity", "Next-Gen Infrastructure"]
hero_topology: "SPATIAL_OVERLAP_CENTER"
depth_model: "HIG_LIQUID_GLASS"
layout_symmetry: "FLUID_ASYMMETRY"
radius_scope: "rounded-3xl"
motion_intensity: "5 (SMOOTH PARALLAX)"
typography:
  display: "SF Pro Display, system-ui, Inter, sans-serif"
  heading: "SF Pro Display, system-ui, Inter, sans-serif"
  body: "SF Pro Text, system-ui, Inter, sans-serif"
  accent: "SF Pro Mono, ui-monospace"
colors:
  surface-ground: "oklch(15% 0.02 260)" # Deep dark ground
  surface-panel: "oklch(25% 0.02 260 / 1.0)" # OPAQUE for content layers!
  brand-accent: "oklch(60% 0.20 260)"
tokens:
  radius:
    hero: "24px"
    card: "16px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(15% 0.02 260 / 0.65)" # Translucency only for functional layer
    backdrop-filter: "blur(32px) saturate(150%)"
    border-bottom: "1px solid oklch(100% 0 0 / 0.1)"
  button-primary:
    background: "oklch(100% 0 0 / 0.15)"
    backdrop-filter: "blur(20px) saturate(120%)"
    text-color: "oklch(100% 0 0)"
    radius: "9999px"
    border: "1px solid oklch(100% 0 0 / 0.2)"
  card-panel:
    background: "oklch(25% 0.02 260 / 1.0)" # STRICT HIG RULE: Content layer must be opaque
    border: "1px solid oklch(100% 0 0 / 0.08)"
    radius: "16px"
    shadow: "0 10px 30px rgba(0,0,0,0.4)"
```

## Overview
Executes the *Immersive Modern* aesthetic heavily constrained by the **Apple HIG Liquid Glass** specifications. Blurs and translucency are strictly reserved for functional control layers (navbars, toolbars) floating over chromatic glows, while content remains grounded in solid, opaque materials for maximum legibility.

## Composition & Graphic Rules
* **Strict Liquid Glass Math:** Navbars and sticky headers must use heavy blur (`backdrop-blur-2xl`), semi-transparency (`bg-black/60`), and saturation boost (`backdrop-saturate-150`).
* **Content Legibility Guardrail:** Do NOT apply glassmorphism or `backdrop-blur` to content cards, lists, or reading surfaces. The content layer must use standard opaque materials (e.g., solid `#1C1C1E`) to ensure WCAG accessibility and prevent visual fatigue.
* **Spatial Overlap:** Elements MUST penetrate section boundaries (negative margins, high z-index) to appear spatially integrated (bleeding edges).
* **Alpha Layering:** There must be a chromatic *glow* (radial gradient) from the brand color positioned dynamically behind the glass functional elements to activate the blur.

================================================================================
PRESET 38: INTERACTIVE 3D TEARDOWN
================================================================================

```yaml
id: "38"
name: "Interactive 3D Teardown"
archetype: "Heavy Industrial Hardware"
feeling: "Industrial, structural, hyper-informative, rugged"
brand_suitability: ["Hardware Tech", "Automotive", "Manufacturing", "Robotics"]
hero_topology: "MONOLITHIC_CENTER_STAGE"
depth_model: "TECHNICAL_ISOMETRIC"
layout_symmetry: "SYMMETRICAL_MATRIX"
radius_scope: "rounded-none" # Or very tight md
motion_intensity: "7 (3D SCROLL SCRUBBING)"
typography:
  display: "Roboto, Helvetica Neue"
  heading: "Roboto, Helvetica Neue"
  body: "Roboto"
  accent: "Space Grotesk"
colors:
  surface-ground: "oklch(96% 0.01 200)" # Concrete gray
  surface-panel: "oklch(100% 0 0)"
  brand-accent: "oklch(60% 0.18 40)" # Safety Orange
```

## Overview
Positions technical objects as the center point of a solar system. A highly functional, industrial design that is transparent regarding technical specifications without unnecessary ornamentation.

## Composition & Graphic Rules
* **Monolithic Center:** A single product object (hardware/3D) resides at the center of the screen. Content orbits it or is positioned beneath it in the form of a specification matrix table.
* **Zero Decorative Numbers:** Do not use giant decorative number texts (01, 02). Focus strictly on hard specifications. Lucide/Astro icons (Cpu, HardDrive, etc.) are mandatory.
* **B2B Elements:** Technical FAQs (load limits, ISO certifications) are mandatory at the bottom.

================================================================================
PRESET 39: MONOLITHIC B2B BRUTALISM
================================================================================

```yaml
id: "39"
name: "Monolithic B2B Brutalism"
archetype: "Avant-garde Brutalism"
feeling: "Decisive, authoritative, bold, transparent"
brand_suitability: ["B2B Services", "Venture Capital", "Disruptive Startups"]
hero_topology: "MASSIVE_TYPOGRAPHY_AXIS"
depth_model: "HARDSIDE_FLAT"
layout_symmetry: "HARD_ASYMMETRY"
radius_scope: "rounded-none" # 0px Absolute
motion_intensity: "8 (SNAP THUNK PHYSICS)"
typography:
  display: "Space Grotesk, Arial Black" # Heavy, condensed
  heading: "Space Grotesk"
  body: "Space Grotesk"
  accent: "IBM Plex Mono"
colors:
  surface-ground: "oklch(98% 0 0)" # Pure White
  surface-panel: "oklch(15% 0 0)" # Solid Black
  brand-accent: "oklch(55% 0.22 25)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "0px"
components:
  navbar:
    background: "oklch(98% 0 0)"
    backdrop-filter: "none"
    border-bottom: "2px solid oklch(15% 0 0)"
  button-primary:
    background: "oklch(55% 0.22 25)"
    text-color: "oklch(98% 0 0)"
    radius: "0px"
    border: "2px solid oklch(15% 0 0)"
  card-panel:
    background: "oklch(98% 0 0)"
    border: "2px solid oklch(15% 0 0)"
    radius: "0px" # Bold Red
```

## Overview
Measured visual brutality. It utilizes hard elements, solid color blocks, zero gradients, and zero rounded radii to project absolute business authority.

## Composition & Graphic Rules
* **0px Radius:** NO elements are permitted to be rounded. Buttons, images, and boxes must have 90-degree corners.
* **Typography as Graphic:** Bold Uppercase typography is utilized as a primary graphic object, not merely as a reading tool.
* **The Thunk Test:** Transition animations must not use slow *fade-ins*. Elements must shift or appear instantly and aggressively (150ms duration). Hard shadows (`shadow-[4px_4px_0px_#000]`).

================================================================================
PRESET 40: MUSEUM CURATORIAL ARCHIVE
================================================================================

```yaml
id: "40"
name: "Museum Curatorial Archive"
archetype: "Editorial Slow Pacing"
feeling: "Highly curated, quiet, historic, elegant"
brand_suitability: ["Luxury Fashion", "Art Galleries", "Boutique Hospitality"]
hero_topology: "CENTER_PORTRAIT_FOCUS"
depth_model: "FLAT_EDITORIAL"
layout_symmetry: "BREATHING_ASYMMETRY"
radius_scope: "rounded-none"
motion_intensity: "2 (SLOW FADES)"
typography:
  display: "Playfair Display, Cormorant Garamond"
  heading: "Playfair Display"
  body: "Inter, Helvetica"
  accent: "Cormorant Garamond Italic"
colors:
  surface-ground: "oklch(97% 0.02 80)" # Sepia/Cream
  surface-panel: "oklch(100% 0 0)"
  brand-accent: "oklch(30% 0.05 40)" # Deep Brown/Rust
```

## Overview
The scroll speed is forced to be psychologically slow thanks to the exceptionally large vertical whitespace (`py-24` and above). Objects are exhibited like museum artifacts. Serif typography dominates elegantly.

================================================================================
PRESET 41: HERITAGE PRINT MONOGRAPH
================================================================================

```yaml
id: "41"
name: "Heritage Print Monograph"
archetype: "Magazine Column Structure"
feeling: "Academic, literary, structured, print-inspired"
brand_suitability: ["Publishing", "Think Tanks", "Legal Firms", "Architects"]
hero_topology: "SPLIT_EDITORIAL_GRID"
depth_model: "FLAT_PRINT"
layout_symmetry: "8/4_ASYMMETRIC_GRID"
radius_scope: "rounded-none"
motion_intensity: "1 (STATIC ELEGANCE)"
typography:
  display: "Lora, Merriweather"
  heading: "Lora"
  body: "PT Serif"
  accent: "Inter (Caps)"
colors:
  surface-ground: "oklch(96% 0.01 100)" # Off-white paper
  surface-panel: "oklch(90% 0.02 100)"
  brand-accent: "oklch(15% 0.01 260)" # Ink black
```

## Overview
Transfers the layout structure of vintage print magazines into the DOM. Utilizes an 8/4 asymmetric column structure. The 4-span column is not filled with giant images, but rather functions as marginalia (margin footnotes), citation references, or sub-chapter navigation.

================================================================================
PRESET 42: OBSIDIAN CINEMATIC NOIR
================================================================================

```yaml
id: "42"
name: "Obsidian Cinematic Noir"
archetype: "Deep Dark Contrast"
feeling: "Dramatic, cinematic, premium, intense"
brand_suitability: ["Premium Entertainment", "Luxury Automotive", "High-End Agencies"]
hero_topology: "FULL_BLEED_CINEMATIC"
depth_model: "RADIAL_ILLUMINATION"
layout_symmetry: "CENTERED_DRAMA"
radius_scope: "rounded-2xl"
motion_intensity: "6 (PARALLAX ZOOM)"
typography:
  display: "Cinzel, Montserrat"
  heading: "Montserrat"
  body: "Inter"
  accent: "Cinzel"
colors:
  surface-ground: "oklch(0% 0 0)" # Pitch Black
  surface-panel: "oklch(10% 0 0)"
  brand-accent: "oklch(70% 0.15 45)" # Gold/Amber
```

## Overview
Submerged in absolute black. This darkness is broken by radial gradients that simulate cinematic spotlight illumination behind critical elements. Demands strict adherence to OKLCH calculations where Text must maintain a Luminance distance of > 50% from the Background.

================================================================================
PRESET 43: NEO-CLASSIC AVANT-GARDE
================================================================================

```yaml
id: "43"
name: "Neo-Classic Avant-Garde"
archetype: "Asymmetric Kinetic"
feeling: "Bold, experimental, high-fashion, flowing"
brand_suitability: ["Creative Studios", "Fashion Brands", "Boutique Perfume"]
hero_topology: "FREEFORM_TYPOGRAPHY_ART"
depth_model: "Z_INDEX_WEAVING"
layout_symmetry: "EXTREME_ASYMMETRY"
radius_scope: "rounded-full" # Pills and circles
motion_intensity: "7 (SCROLL TRIGGERED FLOW)"
typography:
  display: "Syne, Plus Jakarta Sans"
  heading: "Syne"
  body: "Plus Jakarta Sans"
  accent: "Syne Italic"
colors:
  surface-ground: "oklch(95% 0.01 300)" # Pearl white
  surface-panel: "oklch(20% 0.02 300)" # Charcoal
  brand-accent: "oklch(60% 0.25 320)" # Electric Fuchsia/Pink
```

## Overview
A rebellion against traditional grids. Mixes decorative Serif typography (*Syne*) with modern Sans. Utilizes kinetic elements such as running marquees and images that appear (parallax) subtly following the scroll direction, creating a non-static narrative.

================================================================================
PRESET 44: POP-CULTURE EDITORIAL MAXIMALISM
================================================================================

```yaml
id: "44"
name: "Pop-Culture Editorial Maximalism"
archetype: "Collage Stage / Chaotic-Grid Maximalism"
feeling: "Energetic, Bold, Playful, Gen-Z Cult Brand"
brand_suitability: ["Subscription Box", "E-commerce", "Book Club", "Youth Brand", "FMCG"]
hero_topology: "DIAGONAL_MAXIMALIST"
depth_model: "FLOATING_COLLAGE"
layout_symmetry: "FREEFORM_MAGAZINE"
radius_scope: "rounded-full" # Thick borders + Pills
motion_intensity: "6 (HOVER POP & ROTATE)"
typography:
  display: "Anton, Neue Haas Grotesk"
  heading: "Anton"
  body: "Nunito, Poppins"
  accent: "Caveat, Handwritten"
colors:
  surface-ground: "oklch(85% 0.18 90)" # Mustard Yellow
  surface-panel: "oklch(95% 0.01 250)" # Pure White
  surface-contrast: "oklch(70% 0.25 330)" # Hot Magenta
  brand-accent: "oklch(75% 0.18 200)" # Electric Cyan
  border-border-subtle: "oklch(15% 0.05 250)"
tokens:
  radius:
    hero: "0px"
    card: "24px"
    pill: "9999px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "none"
    border-bottom: "3px solid oklch(15% 0.05 250)"
  button-primary:
    background: "oklch(70% 0.25 330)"
    text-color: "oklch(95% 0.01 250)"
    radius: "9999px"
    border: "3px solid oklch(15% 0.05 250)"
  card-panel:
    background: "oklch(95% 0.01 250)"
    border: "3px solid oklch(15% 0.05 250)"
    radius: "24px" # Deep Black outline
```

## Overview
Design DNA that feels like a cult indie magazine printed on bubblegum. Not a single pixel is boring. Created with the principles of color-blocking and giant typography. Ground Truth reference: Aardvark Book Club.

## Composition & Graphic Rules
* **Floating Spatial Overflow:** Objects (such as 3D books/products) are not placed inside neat boxes, but are positioned absolute/floating penetrating the section borders between colors (Spatial Overlap).
* **Section Color Shifts:** Sections must not be only white. Backgrounds must alternate dramatically (Yellow -> White -> Cyan -> Magenta -> Yellow).
* **Giant Bold Diagonals:** Hero typography uses extremely large Extra Bold Sans fonts (`text-6xl`), slanted (italic/diagonal), with `leading-none`.
* **Thick Outlines:** Every card or pill button must have a solid black `border-2` or `border-3`, complemented by a hard shadow `shadow-[4px_4px_0px_#000]`.

================================================================================
PRESET 45: DARK AGENCY KINETIC EDITORIAL
================================================================================

```yaml
id: "45"
name: "Dark Agency Kinetic Editorial"
archetype: "Avant-Garde Motion Studio / Deconstructed Editorial"
feeling: "Mysterious, Prestigious, High-Craft, Dark full of intrigue"
brand_suitability: ["Creative Agency", "Branding Studio", "Motion Design House", "Luxury B2B"]
hero_topology: "FULL_BLEED_KINETIC_LINK"
depth_model: "FLAT_DARK_ROOM"
layout_symmetry: "MASONRY_DECONSTRUCTED"
radius_scope: "rounded-none" # 0px absolute
motion_intensity: "7 (MARQUEE & MASONRY GLIDE)"
typography:
  display: "Oswald, Helvetica Condensed Bold" # Tighter tracking
  heading: "Oswald"
  body: "Helvetica Light, Roboto Light"
  accent: "Playfair Display Italic" # Core Vision Graphic
colors:
  surface-ground: "oklch(10% 0 0)" # Absolute Black
  surface-panel: "oklch(15% 0 0)"
  surface-contrast: "oklch(95% 0 0)" # Pure White
  brand-accent: "oklch(60% 0.1 300)" # Thin Lavender
  border-border-subtle: "oklch(25% 0 0)" # Dark Grey Line
```

## Overview
An elite showreel style for world-class creative agencies that don't need to shout to prove their capabilities. Elements are chosen with high intention, without excessive decoration. The design relies on dramatic breathing room (whitespace) that immerses the user. Ground Truth reference: Hobro Digital.

## Composition & Graphic Rules
* **Deconstructed Grid:** The Portfolio section uses a masonry grid architecture that is consciously manipulated (random tile sizes: portrait, landscape, square) to destroy symmetrical boredom.
* **Giant Kinetic Marquee:** The list of services (What We Do) is not presented through static cards, but is animated as a horizontal Giant Ticker/Marquee across the screen, divided by a `border-bottom 1px solid` line.
* **Zero Decoration Policy:** 100% Black (`#0a0a0a`), White, and 1 Accent (Lavender). Zero colorfulness, zero decorative shadows, zero gradients (except transparent fine film grain noise).
* **Graphic Typography:** The "Core Vision" section is transformed into graphic artwork where giant Serif Italic text rules the full screen.

================================================================================
PRESET 46: FINTECH PRODUCT CLARITY
================================================================================

```yaml
id: "46"
name: "Fintech Product Clarity"
archetype: "SaaS Conversion Engine / Precision Commerce Platform"
feeling: "Trusted, modern, clean without being sterile. Enterprise yet approachable"
brand_suitability: ["Fintech", "Payment Gateway", "B2B SaaS", "API Platform", "Digital Banking"]
hero_topology: "CENTER_FLOAT_CONTEXT"
depth_model: "HAIRLINE_CARD_DEPTH"
layout_symmetry: "BENTO_ASYMMETRIC_GRID"
radius_scope: "rounded-xl" # 12px to 16px
motion_intensity: "3 (SUBTLE HOVER LIFT)"
typography:
  display: "Inter, Plus Jakarta Sans"
  heading: "Inter"
  body: "Inter"
  accent: "Inter Mono"
colors:
  surface-ground: "oklch(100% 0 0)"
  surface-panel: "oklch(96% 0.01 240)"
  surface-card: "oklch(100% 0 0)"
  brand-accent: "oklch(55% 0.20 255)"
  text-ink-primary: "oklch(10% 0.01 240)"
  text-ink-muted: "oklch(45% 0.01 240)"
  border-border-subtle: "oklch(90% 0.01 240)"
tokens:
  radius:
    hero: "0px"
    card: "14px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(100% 0 0 / 0.9)"
    backdrop-filter: "blur(8px)"
    border-bottom: "1px solid oklch(90% 0.01 240)"
  button-primary:
    background: "oklch(55% 0.20 255)"
    text-color: "oklch(100% 0 0)"
    radius: "9999px"
    border: "none"
  card-panel:
    background: "oklch(100% 0 0)"
    border: "1px solid oklch(90% 0.01 240)"
    radius: "14px"
    shadow: "0 1px 4px oklch(10% 0.01 240 / 0.06)"
```

## Overview
An enterprise-grade conversion architecture that positions SaaS products as instruments of trust. Every element feels visually "audited". Not a design that shouts, but a design that convinces through precision and consistency. Ground Truth reference: Lasso (uselasso.com).

## Composition & Graphic Rules
* **Hero Float Context:** The Hero is centered (`max-w-[720px]`) but flanked by small UI mockup elements floating on the left and right as functional context.
* **Bento Asymmetric Grid:** The features section uses a Bento Grid (varied card sizes: 2 large + 3 small). Large cards for core features (conversion), small cards for supporting features.
* **Giant Section Titles:** Headlines between sections range from `text-5xl` to `text-6xl`, always centered, functioning as dramatic separators replacing horizontal lines.
* **Pricing Decoy Anchor:** The pricing table must have one standout card (background `brand-accent`) as a psychological anchor so clients choose the middle tier.
* **Ghost Logo Footer:** A giant transparent/ghost logo becomes the closing graphic element above cinematic media (landscape photo/video).

================================================================================
PRESET 47: FRENCH INTERACTIVE PORTFOLIO
================================================================================

```yaml
id: "47"
name: "French Interactive Portfolio"
archetype: "Creative Director Showcase / Motion Portfolio"
feeling: "Playful yet precise, Personal yet professional. Feels like the handiwork of a design maestro with a subtle sense of humor"
brand_suitability: ["Creative Portfolio", "Interactive Designer", "Motion Studio", "Art Director", "Creative Agency"]
hero_topology: "EDITORIAL_SPLIT_FLOAT"
depth_model: "MAGAZINE_LAYER"
layout_symmetry: "LOOSE_EDITORIAL_GRID"
radius_scope: "rounded-none" # Mostly 0px
motion_intensity: "9 (FULL INTERACTIVE KINETIC)"
typography:
  display: "ABC Diatype, Aktiv Grotesk, Helvetica Neue"
  heading: "ABC Diatype"
  body: "Helvetica Neue, Inter"
  accent: "Courier New, IBM Plex Mono"
colors:
  surface-ground: "oklch(96% 0.01 80)"
  surface-panel: "oklch(92% 0.02 80)"
  surface-dark: "oklch(15% 0.01 80)"
  brand-accent: "oklch(50% 0.20 145)"
  text-ink-primary: "oklch(10% 0.01 80)"
  text-ink-muted: "oklch(40% 0.01 80)"
  border-border-subtle: "oklch(80% 0.02 80)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "4px"
components:
  navbar:
    background: "transparent"
    backdrop-filter: "none"
    border-bottom: "none"
    style: "Minimal floating nav, text only"
  button-primary:
    background: "oklch(10% 0.01 80)"
    text-color: "oklch(96% 0.01 80)"
    radius: "0px"
    border: "none"
  card-panel:
    background: "oklch(92% 0.02 80)"
    border: "none"
    radius: "0px"
    style: "Project tiles without borders, cutting to the edge"
```

## Overview
A creative portfolio that borrows the editorial energy of high-end French magazines (like Purple, Self Service) but touched with modern web interactivity. Each project tile functions as its own piece of art. Ground Truth reference: Leopar Peix (leoparpeix.com).

## Composition & Graphic Rules
* **Fluid Project Tiles:** The portfolio grid is NOT a symmetrical grid. Each tile has a different size and position (some full-bleed, some small side-by-side), reflecting the variety of projects handled.
* **Giant Display Type:** The Hero headline uses a giant Condensed Bold (`text-6xl max`), placed diagonally across rich media (photo/video mockups) without a separating background panel.
* **Stripped Navbar:** The Navbar only contains the name/logo on the left and 2-3 links on the right. Zero buttons, zero hover effects. The design trusts its appeal on the content, not the navigation.
* **Typography as Decoration:** Giant letters or words (like "Aa" or project year "2219") are used as background graphic elements, not as readable elements.
* **Archives Section:** The list of projects is in a dense horizontal table format (name + year + category) replacing the visual grid, providing a serious archival feel at the bottom.
* **Giant CTA Footer:** The page closes with an exceptionally large Call-to-Action (CTA) sentence that fills the entire viewport width, with no standard buttons.

================================================================================
PRESET 48: DARK NEON MERCH PUNK
================================================================================

```yaml
id: "48"
name: "Dark Neon Merch Punk"
archetype: "Underground Commerce / Concert Merch Storefront"
feeling: "Wild, Energetic, Underground, Collector. Feels like the coolest music festival merch booth. Dark, bold, and asks permission from no one"
brand_suitability: ["Music Merch", "Artist Brand", "Concert/Festival", "Streetwear", "Independent Creator", "Gaming"]
hero_topology: "DARK_STAGE_PRODUCT_FLOAT"
depth_model: "NEON_OUTLINE_GLOW"
layout_symmetry: "CHAOTIC_SCATTER_GRID"
radius_scope: "rounded-none" # 0px, hard edges
motion_intensity: "8 (SCATTER HOVER + TICKER)"
typography:
  display: "Impact, Bebas Neue, Anton"
  heading: "Impact, Bebas Neue"
  body: "Helvetica Neue, Inter"
  accent: "IBM Plex Mono"
colors:
  surface-ground: "oklch(8% 0.01 260)"
  surface-panel: "oklch(14% 0.01 260)"
  surface-contrast: "oklch(98% 0 0)"
  brand-accent-1: "oklch(85% 0.25 145)"
  brand-accent-2: "oklch(75% 0.28 60)"
  brand-accent-3: "oklch(70% 0.30 300)"
  brand-accent-4: "oklch(65% 0.30 20)"
  text-ink-primary: "oklch(98% 0 0)"
  text-ink-muted: "oklch(70% 0.01 260)"
  border-border-subtle: "oklch(25% 0.01 260)"
tokens:
  radius:
    hero: "0px"
    card: "0px"
    pill: "0px"
components:
  navbar:
    background: "oklch(8% 0.01 260 / 0.9)"
    backdrop-filter: "blur(8px)"
    border-bottom: "1px solid oklch(25% 0.01 260)"
  button-primary:
    background: "transparent"
    text-color: "oklch(98% 0 0)"
    radius: "0px"
    border: "2px solid oklch(98% 0 0)"
  card-panel:
    background: "oklch(14% 0.01 260)"
    border: "1px solid oklch(25% 0.01 260)"
    radius: "0px"
    glow: "0 0 20px oklch(85% 0.25 145 / 0.15)"
```

## Overview
An underground merchandise store that borrows the visual language of punk and music concerts. Dominated by absolute dark as a canvas, then "scribbled" with multi-color neon accents. Products are positioned not as sterile catalog photos, but as objects floating chaotically yet purposefully. Ground Truth reference: Magnet Lover (magnetlover.com).

## Composition & Graphic Rules
* **Dark Stage Ground:** ABSOLUTE dark background (`oklch(8%)`) like a concert stage. All elements "perform" on it like actors under spotlights.
* **Multi-Color Neon Accent Lines:** Thin multi-color lines (Neon Green, Yellow, Purple, Red) are used as decorative underliners or border highlights. Not a single brand color, but a complete festival palette.
* **Floating 3D Product Scatter:** Products (cards, stickers, photos) are tilted and stacked "randomly but orderly" using CSS `rotate` and `translate`. As if products were simply dropped from above and landed naturally.
* **Condensed Uppercase Brutalism:** All headings use giant uppercase fonts (Impact/Bebas Neue), very tight tracking (`tracking-[-1px]`), and maximum size (`text-6xl`). Text LEADS the page.
* **Horizontal Neon Ticker:** A horizontal walking marquee with campaign text (like `// MEMORIES / MERCH //`) uses an alternating combination of thin and bold fonts.
* **Giant Footer Logo:** The page closes with a giant brand name filling the entire screen width, paired with a multi-color neon line underneath as a visual "signature".
* **Zero Soft Aesthetics:** Strictly FORBIDDEN to use soft gradients, glassmorphism, or rounded shadows. The only permitted "effect" is a highly directional neon glow (`box-shadow: 0 0 20px color/15%`).

================================================================================
PRESET 49: PLAYFUL EDTECH ILLUSTRATION
================================================================================

```yaml
id: "49"
name: "Playful EdTech Illustration"
archetype: "Illustrated Learning Platform / Warm Educational Stage"
feeling: "Warm, inclusive, cheerful, empowering. Feels like a serious playground but not scary. Full of inviting, non-intimidating illustrative characters"
brand_suitability: ["EdTech", "Children Education", "Workforce Training", "E-Learning", "Non-Profit Education", "Tutoring Platform"]
hero_topology: "ILLUSTRATED_SCATTER_HERO"
depth_model: "FLAT_ILLUSTRATION_LAYER"
layout_symmetry: "ORGANIC_FREEFORM"
radius_scope: "rounded-2xl" # 16px to 24px, cards feel soft
motion_intensity: "6 (FLOATING ILLUSTRATION WOBBLE)"
typography:
  display: "Nunito, Poppins, Fredoka One"
  heading: "Nunito Black, Poppins Bold"
  body: "Nunito, Poppins"
  accent: "Fredoka One"
colors:
  surface-ground: "oklch(90% 0.15 145)"
  surface-warm: "oklch(95% 0.05 80)"
  surface-dark: "oklch(15% 0.01 260)"
  surface-pink: "oklch(82% 0.15 340)"
  brand-accent-green: "oklch(65% 0.22 145)"
  brand-accent-yellow: "oklch(85% 0.20 90)"
  brand-accent-blue: "oklch(60% 0.22 255)"
  brand-accent-red: "oklch(60% 0.25 25)"
  text-ink-primary: "oklch(15% 0.01 260)"
  text-ink-light: "oklch(98% 0 0)"
  border-border-subtle: "oklch(80% 0.10 145)"
tokens:
  radius:
    hero: "24px"
    card: "20px"
    pill: "9999px"
components:
  navbar:
    background: "oklch(90% 0.15 145)"
    backdrop-filter: "none"
    border-bottom: "none"
    style: "Flat navbar, logo on left, nav links on right, CTA pill"
  button-primary:
    background: "oklch(85% 0.20 90)"
    text-color: "oklch(15% 0.01 260)"
    radius: "9999px"
    border: "none"
    font-weight: "800"
  card-panel:
    background: "oklch(98% 0 0)"
    border: "none"
    radius: "20px"
    shadow: "0 8px 32px oklch(65% 0.22 145 / 0.20)"
```

## Overview
An educational platform that uses 2D character illustrations as its primary visual language. Strong primary colors (Green, Yellow, Red, Blue) are used boldly to create positive and inclusive energy. Academic content is presented visually through illustration cards that "fly" and stack, rather than dry data tables. Ground Truth reference: Maxima (maximalearn.com).

## Composition & Graphic Rules
* **Illustrated Hero Scatter:** The Hero MUST use 2D character illustrations positioned freeform (tilted, floating, stacked) on a solid color background. Not product photos and not videos.
* **Section Color Blocking:** Each main section uses a different solid background color (Bright Green, Warm Cream, Black, Pink) alternating to create a visual rhythm like a storybook.
* **Giant Kinetic Word Art:** Key conceptual words (like "learn") are displayed in giant sizes (`text-6xl` max) with differently colored letters and slightly tilted, serving as dramatic visual anchors.
* **Floating Cloud Elements:** Decorative cloud elements (simple SVGs) are placed randomly as texture overlays to reinforce the atmosphere of an imaginative children's world.
* **Card Stack 3D Tilt:** Content cards (courses, features) are tilted with varying CSS `rotate`, creating the illusion of a stack of papers scattered on a desk.
* **Bold Educational CTA:** CTA buttons use Extra Bold/Black fonts with high contrast colors (Yellow on Green, White on Black). CTA text must be empowering and enthusiastic.
* **Mascot Footer:** The page closes with a large brand mascot character alongside a giant typography logo, on a Pink background or the most festive brand color.

---

