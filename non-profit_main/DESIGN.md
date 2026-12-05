# DESIGN.md — Yayasan Bumi Bersama V4.0 Architecture

- **Client:** Yayasan Bumi Bersama (`bumibersama.org`)
- **Locked Preset:** **Preset 73: Archival Fieldwork Monolith** (`CIVIC_ARCHIVAL_FIELDWORK`), synthesized via `REVERSE_ENGINEER_ARGON.md` from `https://royalsites.ie/?ref=siteinspire`.
- **Architecture:** Astro 5 + Vite+ 1.8.0 + Tailwind CSS v4 (`@theme` CSS-first) + Svelte 5 Runes (`4/4` islands) + Protected Tier 3 GSAP (`SplitText` `aria: "none"`, `ScrollTrigger`, `curtain-stage`, `magnetic-cta`) + Desktop-only `Lenis` (`window.innerWidth >= 768 && !touch`).
- **Color Palette (Brand Sovereignty + Archival Limestone):**
  - Ground Canvas: `#f7f6f0` (`oklch(97.5% 0.008 98)`)
  - Secondary Limestone Wash: `#eceae0` (`oklch(93.8% 0.015 100)`)
  - Mineral Sage Wash: `#e4ebe5`
  - Primary Ink / Forest: `#193024` / `#13241b`
  - Primary Accent CTA: `#b54b25` (hover `#963b1a`, accent amber `#f2c464` on dark bands)
- **Typography (Off-Blacklist):**
  - Display: `"Jost"` (`300`, `400`, `500`, `600`)
  - Body: `"Hanken Grotesk"` (`400`, `500`, `600`)
  - Mono: `"IBM Plex Mono"` (`400`, `500`)
- **Spatial Grammar:**
  - `rounded-card: 0px` for sharp unframed photographic plates and borderless architectural bands (`0` section divider rules).
  - `rounded-button: 9999px` capsule triggers and interactive pills.
  - Strict Heading-First hierarchy across all 4 consolidated routes (`/`, `/about/`, `/programs/`, `/donate/`).
  - Floating desktop header bar (`hidden md:block`) + locked mobile Bottom Dynamic Capsule (`id="mobile-nav-container"`).
