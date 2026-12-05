# V4.0 Redesign & Post-Rebuild Audit Log

## Scope

- Upgraded [non-profit_main](file:///home/dni/DevHub/Showcase/non-profit_main) through `REDESIGN_v4.md` (Step 1 Blueprint -> Step 2 Total DOM Mutation & V4 Rebuild -> Step 3 Security, SEO & Build Gates).
- Target Preset: **Preset 29 — Organic Modern** (`BOTANICAL_MASK`) preserving Yayasan Bumi Bersama's parchment (`#f7f6f0`) and highland forest (`#1e3a2b` / `#172a21`) identity with WCAG-calibrated terracotta CTA (`#b54b25`).

## Key Fixes Applied

- Replaced malformed `<!usr/bin/env html>`, missing canonicals, missing `og:image`, and missing `robots.txt` / `sitemap-0.xml` / `404.astro` / `public/_headers`.
- Replaced top hamburger drawer with Bottom Dynamic Capsule (`id="mobile-nav-container"`) and `pb-24 md:pb-0` clearance.
- Migrated all interactive components to Svelte 5 Runes (`$props()`, `$state()`, `$derived()`, native events, keyed `{#each}`) and converted static FAQs to 0-JS `<details>` (`4/4` islands ceiling met).
- Replaced 12+ external Unsplash image URLs and raw `<img>` tags in `.astro` with 8 cohesive local images in `src/assets/images/` optimized via Astro `<Image />` and `getImage()`.
- Removed all Tailwind v3 utilities, blacklisted `'Plus Jakarta Sans'`, eyebrows above headings, em/en-dashes, `example.com` strings, and blinking `[PERLU DATA CLIENT]` placeholders.
- Added `publicHoistPattern: ["*sharp*"]` in `pnpm-workspace.yaml` so Astro's build prerender chunks resolve the installed `sharp@0.35.3` package cleanly.

## Final Verification Status

- `vp check`: PASS (0 warnings, 0 errors)
- `vp run build` (`astro build`): PASS (9 pages + `sitemap-0.xml`, 0 errors, 0 warnings)
- `audit-code-security.mjs`: PASS (`4/4` islands, `0` errors, `0` warnings, `23.7 KB` gzip JS)
- `google-seo-shield/scripts/audit-dist.mjs ./dist --strict-launch`: PASS (`0` errors, `0` warnings)
