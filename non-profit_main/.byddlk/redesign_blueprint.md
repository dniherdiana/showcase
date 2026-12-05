# Redesign Blueprint | Yayasan Bumi Bersama (V4.0)

## 1. Legacy Debt Purge Checklist

- [x] Replace malformed `<!usr/bin/env html>` in `src/layouts/Layout.astro` with `<!doctype html>`, strip `<meta name="generator">`, add `<link rel="canonical">`, `og:image`, `theme-color`, skip link, and `safeJsonLd`.
- [x] Replace top-right mobile hamburger drawer (`#mobile-menu-btn` / `#mobile-menu`) in `src/components/Navbar.astro` with Bottom Dynamic Capsule (`id="mobile-nav-container"`) + `pb-24 md:pb-0` on `<main>`.
- [x] Replace blacklisted `'Plus Jakarta Sans'` font in `src/styles/global.css` with Preset 29 pairing (`Outfit`, `Quicksand`, `Red Hat Mono`).
- [x] Purge all Tailwind v3 utilities (`space-y-*`, `shadow-sm`, `outline-none`, `bg-gradient-to-*`, `flex-grow`, `transition-all`) and ad-hoc brackets.
- [x] Replace all 12+ external `images.unsplash.com` URLs and raw `<img>` tags with static ES imports from `src/assets/images/` rendered via Astro `<Image />` (or `getImage()` projected assets for interactive Svelte islands).
- [x] Migrate all Svelte components from Svelte 4 (`export let`, `$:`, `on:*`) to Svelte 5 Runes (`$props()`, `$state()`, `$derived()`, native `onclick`/`oninput`/`onsubmit`, keyed `{#each}`).
- [x] Convert `FaqAccordion` from Svelte island to 0-JS native `<details>` `.astro` component so total `.svelte` islands drop from `5/4` to `4/4`.
- [x] Purge all eyebrows above `<h1>`–`<h3>`, pill badges, `animate-pulse`/`animate-ping` dots, `01`/`02` numbered boxes, em/en-dashes (`—`/`–`), `example.com` strings, and `[PERLU DATA CLIENT]` blinking tags.
- [x] Decouple page copy/data into sibling `src/components/[pageName]Page/*.data.js` modules while preserving 100% of verified client operational numbers (`2012`, `145` villages, `18,000+` beneficiaries, `96%` direct allocation, `80+` partners, `540` initiatives, `320` volunteers, `34` solar hubs, `120,000+` saplings, `45,000` mangroves, leadership & village stories).
- [x] Add `public/robots.txt`, `src/pages/sitemap.xml.ts`, and `public/_headers` (Cloudflare Pages security headers without `X-XSS-Protection`).

## 2. Physical DOM Skeletons Per Route

- `/`: `BOTANICAL_MASK_BLEED` Hero (`7/5` text + organic curved mask `<Image />` bleed, inline metrics hairline) -> `#172a21` 4-metric ledger band -> `5/7` Sticky Documentary Spotlight (`Pak Wayan Karta`) -> Asymmetric `7/5` + `6/6` Program Pillar Showcase -> `BeforeAfterSlider` island (`Desa Sambangan Watershed`) -> 4-column Hairline Field Pathway -> `5/7` Transparency Ledger + `DonationCalculator` island -> Partner Strip -> Native `<details>` `FaqAccordion` -> Forest CTA band.
- `/about`: `SOFT_CANOPY_SPLIT` Hero + Philosophy Block -> Alternating Organic-Masked Milestone Timeline (`2012–2026`) -> 3-column Leadership & Community Elders Grid -> `#172a21` `#transparency` Allocation & Annual Reports Ledger.
- `/programs`: Full-width Typographic Domain Hero + Anchor Ledger -> `ProgramFilter` Svelte 5 island -> Comparative 5-Pillar Resource Allocation Table (`tabular-nums`) -> 5-Step Community Co-Design Ledger.
- `/impact-stories`: Dark Atmospheric Canopy Header (`ILLUSTRATED_ORGANIC_BLOB_MASK`) -> Alternating Documentary Case Studies (`Pak Wayan Karta`, `Ibu Siti Aminah`, `Bagus & Coastal Youth Alliance`) -> Forest Charter Pull-Quote -> `BeforeAfterSlider` island (`Desa Bedugul Buffer Zone`).
- `/get-involved`: Reversed `SOFT_CANOPY_SPLIT` Hero (Visual Left + Track Anchors Right) -> 3-column Involvement Tracks (Hairline editorial columns with stroke icons) -> Corporate ESG Partner Tiers Table (`$2,500`, `$7,500`, `$18,000`).
- `/news`: Compact Newsroom Header -> Featured `7/5` Press Release Spread -> 3-column Field Dispatch Grid -> Public Audit Repository Band.
- `/donate`: Split Allocation Manifesto Hero -> `7/5` `DonationCalculator` island + Bank Transfer & Donor Protection Ledger -> Native `<details>` `FaqAccordion`.
- `/contact`: Compact Hub Header -> `7/5` `ContactForm` island + Main Secretariat, Regional Field Stations (`Desa Sambangan`, `Teluk Hijau`), and Direct Channels.
