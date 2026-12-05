# ⚡ UTILITY: RAPID 3-DIRECTION HTML PROTOTYPE (V4.0 — OPTIONAL CLIENT PITCH)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)`
**Purpose:** Optional pre-Stage-3 pitch artifact. Generates a single standalone `prototype_pitch.html` using **Tailwind CSS v4 Browser CDN** so a client can compare 3 distinct Taste Presets using their real Stage 1B copy before full Astro assembly.

---

## 💻 OPERATIONAL PROMPT (`gemini-cli`)

```text
Read `.byddlk/stage1b_copywriting.md` and ONLY the 3 chosen preset files in `.prompts/04-directives/taste-presets/preset_XX.md` (plus their 3 rows in `02_TASTE_PRESETS.md` §02.1).
⛔ FORBIDDEN: Do NOT scan the entire `02_TASTE_PRESETS.md` catalog.

TASK:
Create a single standalone HTML file `.byddlk/prototype_pitch.html` showcasing 3 radically different visual directions using the client's real homepage copy.

TECHNICAL REQUIREMENTS:
1. Load Tailwind CSS v4 Browser runtime (`<script src="[https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4](https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4)"></script>`) and load the exact non-blacklisted Google Fonts for each direction.
2. Define semantic CSS custom properties per direction inside `<style type="text/tailwindcss">` (zero v3 syntax, zero `transition-all`).
3. Include a clean top control bar with:
   - Direction switcher links (`#option-1`, `#option-2`, `#option-3`)
   - A clean Desktop / Mobile (375px) viewport preview toggle button (NEVER trap full-bleed desktop layouts inside a permanent rigid bezel).
4. Each Option (`<section id="option-1|2|3">`) MUST have a completely different DOM skeleton obeying its Preset's `HERO_TOPOLOGY_LOCK`, `RADIUS_SCOPE`, and `BORDER/DEPTH_MODEL`:
   - Hero section (Heading-First, zero eyebrows, zero em/en-dashes)
   - One signature proof / feature section
   - One clear CTA block with tactile `.btn-thunk` hover/active feedback (`150–200ms`)
5. Keep interactive buttons and viewport toggles functional with clean inline JS. Save directly to `.byddlk/prototype_pitch.html`.
```
