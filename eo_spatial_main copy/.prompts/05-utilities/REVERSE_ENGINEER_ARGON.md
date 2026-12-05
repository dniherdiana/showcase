# 🔬 UTILITY 07: ARGON DESIGN PHYSICS DECONSTRUCTOR (AWWWARDS / FRAMER / WEBFLOW | V4.0 FINAL)

- **Model (`gemini-cli`):** `Gemini 4 Argon (high)`
- **Role:** Studio R&D Only: Extracts abstract craft principles from high-end references and synthesizes an **original, non-derivative V4.0 Anti-Clone Taste Preset** 100% compatible with `04_UTIL_THEME_GENERATOR.mjs` and `PRESET_SHOWROOM/sync_showroom_v4.mjs`.
- **Hard Boundary:** NEVER writes client `src/` production code. STOP immediately after saving the preset artifact.

---

## 💻 READY-TO-RUN PROMPT (`gemini-cli` | `Gemini 4 Argon high`)

```text
Read ONLY these files:
1. `GEMINI.md` (Root V4.0 studio rules)
2. `.prompts/04-directives/DESIGN_SYSTEM_CONTRACT.md` (Tailwind v4 `@theme` & WCAG contract)
3. `.prompts/04-directives/02_TASTE_PRESETS.md` (Read ONLY §01 Universal Rules, §01.8 Font Blacklist, and the last 5 rows of §02.1 Matrix to determine the next Preset ID; DO NOT read existing preset files)

INPUT REFERENCE(S):
- Screenshot(s) / Reference Notes / URL: [Lampiran @screenshot-desktop.png @screenshot-mobile.png ATAU URL / deskripsi detail situs referensi]
- Target Vibe / Studio Direction: [Misal: Editorial B2B industrial, quiet architectural luxury, tactile craft brand]
- Target Preset ID: [Misal: 73]

PRIME DIRECTIVE | EXTRACT THE PHYSICS, NEVER CLONE THE DESIGNER:
I do NOT want a lookalike, clone, or visual twin of the reference website.
Treat the reference strictly as an engineering study to extract *why* it feels high-craft, then synthesize an original V4.0 Anti-Clone Taste Preset.

PHASE 1 | FORENSIC PRINCIPLE EXTRACTION (ABSTRACT MECHANICS ONLY):
Analyze the reference and document ONLY structural physics (zero copying of copy, logos, illustrations, or literal assets):
1. Spatial Tension & Density Rhythm: How does it alternate `Calm -> Visual Peak -> Calm`? What is the visual-to-text ratio above the fold vs mid-scroll?
2. Grid & Alignment Grammar: Asymmetric column ratios (e.g., 5/7, 4/8, ledger rows, offset baselines), border/hairline discipline vs surface luminance stepping.
3. Typographic Mechanics: Display-to-body scale ratio, tracking tightness on display headlines, weight contrast, and line-length restraint (`max-w-prose`).
4. Depth & Material Physics: Matte surfaces vs layered chromatic shadows, corner radius philosophy (`0px` sharp vs `8px` architectural vs pill controls).
5. Motion Pacing (De-Bloat Framer/Webflow): Extract what makes its motion feel refined, then strip out heavy WebGL, continuous scroll-jacking, `animate-pulse`, and LCP-blocking `opacity: 0` hero fades.

PHASE 2 | MANDATORY ORIGINALITY MUTATION & V4.0 COMPLIANCE FIREWALL:
Enforce ALL FIVE rules before generating the preset:
1. PALETTE MUTATION: Do NOT copy the reference's literal HEX colors. Preserve only contrast polarity (light/dark) and chroma restraint, then synthesize a fresh OKLCH palette (shifted hue/temperature) mathematically verified for WCAG AA (`>= 4.5:1` body, `>= 3:1` display/UI).
2. DUAL OFF-BLACKLIST TYPOGRAPHY: Do NOT copy the reference's exact font family. Provide TWO distinct off-blacklist Google Fonts / Fontshare pairings (`typography` AND `typography_alt`) within the same typographic archetype. STRICTLY ZERO: `Inter`, `Roboto`, `Plus Jakarta Sans`, `DM Sans`, `Geist`, `Space Grotesk`, `Poppins`, `Montserrat`, `Helvetica`, `Arial`, `SF Pro`.
3. 3-VARIANT TOPOLOGY POOL (ANTI-CLONE): Never mirror the reference's literal Hero layout or lock a rigid 3-column grid. Synthesize 3 distinct, archetype-faithful layouts inside `hero_topology_pool` so two same-industry clients never share a silhouette.
4. HARD ANTI-SLOP PURGE: ZERO em-dashes (`\u2014`) or en-dashes (`\u2013`) anywhere in the `.md` file (use commas, colons, or `"to"`), ZERO `backdrop-blur`/`backdrop-filter` on content cards, ZERO `animate-pulse`, ZERO eyebrows above headings, ZERO decorative `01/02` boxes, ZERO top hamburger menus.
5. PURE TAILWIND V4 + MOBILE NATIVE SCROLL: Pure `@theme` tokens, Desktop-only Lenis, Mobile strictly native scroll across all 3 Tiers.

PHASE 3 | OUTPUT ARTIFACT (`preset_[NEXT_ID].md`, EXACT V4.0 SCHEMA):
Save to `.prompts/04-directives/taste-presets/preset_[NEXT_ID].md` using this EXACT bare YAML frontmatter schema (100% compatible with `04_UTIL_THEME_GENERATOR.mjs` and `PRESET_SHOWROOM/sync_showroom_v4.mjs`):

```yaml
---
id: "[NEXT_ID]"
name: "[Original Preset Name, never named after the reference site]"
archetype: "[Macro Archetype]"
feeling: "[3 to 4 concrete mood keywords]"
brand_suitability: ["Industry 1", "Industry 2", "Industry 3"]
hero_topology: "[Primary Original Hero Topology]"
hero_topology_pool:
  - "[Variant #1: Primary layout silhouette]"
  - "[Variant #2: Alternate layout silhouette for same-industry differentiation]"
  - "[Variant #3: Third archetype-faithful silhouette]"
depth_model: "[FLAT_HAIRLINE | CHROMATIC_SHADOW | LUMINANCE_STEP]"
layout_symmetry: "[e.g., ASYMMETRIC_7_5 | EDITORIAL_LEDGER | MONOLITHIC_OFFSET]"
rounded:
  card: "[0px | 8px | 16px]"
  button: "[0px | 8px | 9999px]"
motion_intensity: "[1 to 10 + restraint note]"
typography:
  display: "\"[Original Off-Blacklist Display Font 1]\", serif/sans-serif"
  body: "\"[Original Off-Blacklist Body Font 1]\", system-ui, sans-serif"
  mono: "\"[Mono Font 1]\", ui-monospace, monospace"
typography_alt:
  display: "\"[Original Off-Blacklist Display Font 2]\", serif/sans-serif"
  body: "\"[Original Off-Blacklist Body Font 2]\", system-ui, sans-serif"
  mono: "\"[Mono Font 2]\", ui-monospace, monospace"
colors:
  surface-ground: "oklch(...)"
  surface-panel: "oklch(...)"
  surface-hover: "oklch(...)"
  ink-primary: "oklch(...)"
  ink-muted: "oklch(...)"
  brand-accent: "oklch(...)"
  brand-accent-text: "oklch(...)"
  border-subtle: "oklch(... / 0.12)"
brand_override_contract: "Preserve polarity and depth_model; allow client brand hue to override brand-accent and surface tint while enforcing WCAG AA >= 4.5:1."
tier_suitability:
  tier1_umkm: "[Yes/Conditional/No + brief note: Desktop Lenis + light gallery only, zero GSAP]"
  tier2_bisnis: "[Yes/Conditional/No + exact Pure CSS techniques, zero GSAP]"
  tier3_storytelling: "[Yes/Conditional/No + exact Protected GSAP desktop scroll moments, Mobile Native Scroll]"
---
```

Below the YAML frontmatter in `preset_[NEXT_ID].md`, include ONLY:
1. **Abstract Craft Principles Learned** (3 to 5 concise bullets on spacing, scale, and visual tension; zero reference brand names, zero em/en-dashes).
2. **WCAG AA Contrast Proof Table** (mathematically verified ratios for `surface-ground` and `surface-panel` vs `ink-primary`, `ink-muted`, `brand-accent`).
3. **§02.1 Matrix Row Snippet** (matching the exact `HERO_TOPOLOGY_POOL (3 Variants)` column format in `02_TASTE_PRESETS.md`).

PHASE 4 | SELF-VERIFICATION:
- Confirm zero em/en-dashes, zero blacklisted fonts, zero `backdrop-blur` or `animate-pulse` in `preset_[NEXT_ID].md`.
- Dry-run `node .prompts/05-utilities/04_UTIL_THEME_GENERATOR.mjs` on `preset_[NEXT_ID].md` to confirm clean Tailwind v4 `@theme` output.

🛑 STOP IMMEDIATELY AFTER SAVING AND VERIFYING `preset_[NEXT_ID].md`. Do NOT edit client `src/` files.
```
