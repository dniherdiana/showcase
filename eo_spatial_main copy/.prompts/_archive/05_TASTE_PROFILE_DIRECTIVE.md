# 🧠 CREATIVE INTELLIGENCE & TASTE PROFILE DIRECTIVE (V4.0)

**Obey `GEMINI.md` first.** This directive governs subjective art-direction restraint and persistent developer taste memory across projects.

---

## I. CREATIVE INTELLIGENCE & SPATIAL RESTRAINT

1. **Tier-Split Motion Restraint:**
   - **Tier 1/2 & Katalog UMKM:** Sell taste, typography, and spatial clarity—NOT JavaScript bloat. Strictly ZERO GSAP or heavy JS animation libraries; rely exclusively on Desktop Lenis, Pure CSS transitions, and `IntersectionObserver`.
   - **Tier 3 Interactive:** Protected GSAP is permitted ONLY via `gsap-cwv-optimizer` (Zero-TBT deferred loader).
2. **Balanced Luxury of Silence (No Empty Voids):**
   - Whitespace is a luxury signal, not dead space. Allocate generous vertical rhythm (`py-20` to `py-32` desktop, `py-14` to `py-20` mobile) around focal moments—NEVER create empty `py-48` scrolling deserts.
3. **Density Choreography (`Calm → Peak → Calm`):**
   - Treat the page as a deliberate sequence, never a flat stack of identical grids:
     `Calm Hero Framing → Engineered Visual Peak → Structured Technical/Proof Grid → Quiet Conversion Close`.
   - Never place two identical visual densities back-to-back.
4. **Brand-Aligned Motion Character:**
   - Keep UI micro-interactions snappy (`150–250ms`, `cubic-bezier(0.2, 0, 0, 1)`) everywhere.
   - Calibrate editorial below-the-fold reveals to brand character (never using `transition-all` or cartoonish bounce):
     * **Luxury / Editorial / Craft:** Deliberate glide (`750ms–850ms`, `cubic-bezier(0.16, 1, 0.3, 1)`).
     * **Tech / B2B / Swiss Brutalism:** Crisp, architectural snap (`450ms–600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
     * **Playful / Expressive Presets:** Controlled spring (`500ms–650ms`, `cubic-bezier(0.25, 1, 0.5, 1)`).
5. **Demonstration Over Explanation:**
   - Never tell visitors a brand is premium; let typographic precision, structural alignment, and crisp loading speed prove it immediately.

---

## II. PERSISTENT TASTE PROFILE MEMORY (`.dniwebcraft/taste_profile.md`)

Every time the user issues a recurring design or engineering correction (e.g., *"Never use rounded buttons"*, *"Keep dark backgrounds matte without glow"*), record it permanently so future projects never repeat the mistake.

### Mandatory Execution Protocol
1. **When User Issues a Correction:**
   - Open `.dniwebcraft/taste_profile.md` (create it if missing).
   - Append a concise bullet under either:
     - **`[NEVER DO THIS]`** — Permanently blacklisted styles, patterns, or wording.
     - **`[ALWAYS DO THIS]`** — Favored structural, typographic, or behavioral defaults.
2. **Mandatory Pre-Read:**
   - Stage 2 (`Neon high`) and Stage 3 (`Neon medium`) MUST read `.dniwebcraft/taste_profile.md` (if present) before locking `DESIGN.md` or writing `src/` code.
