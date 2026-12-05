# ADDON 05 | HERO COPY A/B TESTING ENGINE (V4.0)

**Calibrated Models:**
- **3 Hero Copy Variants:** `Codex / GPT-6` *(Primary, 2-pass separate ID/EN; fallback `Gemini 4 Neon (high)` strictly following global skills `copywriting-en` / `copywriting-id`)*
- **Split-Test Wiring & Astro/Tailwind UI:** `Gemini 4 Neon (medium)`

**Obey `GEMINI.md` first.**

## AI Operational Directives
1. **Audit Friction:** Read `.byddlk/stage0_intelligence.md` to target real buyer anxieties.
2. **Generate 3 Differentiated Hero Data Variants** (zero em/en-dashes, zero false antithesis, zero eyebrows, verified facts only):
   - **Variant A (Operational / Spec Clarity):** Mechanism, turnaround, and reliability.
   - **Variant B (Friction Relief / Risk Reversal):** Names the real bottleneck and presents calm, transparent terms.
   - **Variant C (Measurable Business Outcome):** Direct economic or time-saving upside backed by verified client data.
3. **Zero-CLS Integration:** Export variants cleanly from `HomeHero.data.js` and wire split selection via Cloudflare Pages middleware/edge cookie (preferred for zero layout flash) or static route variants (`/`, `/v2`, `/v3`) for ad-campaign testing.
