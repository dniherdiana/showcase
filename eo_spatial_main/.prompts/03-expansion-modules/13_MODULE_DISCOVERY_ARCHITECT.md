# MODULE 13 — DISCOVERY ARCHITECT (`/grill-me` PROTOCOL V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (high)`
**Obey `GEMINI.md` first.**

## Execution Rules
When invoked via `/grill-me` or when starting a project without a filled V2 Intake form:

1. **Focused Interview (Stop & Wait for Answers):**
   Do NOT write code. Ask these 5 concise, high-signal questions:
   1. **Brand, Industry & Language:** What is the brand name, exact offering, primary website language (ID / EN / Bilingual), and core conversion goal?
   2. **Target Audience & Tier:** Who is the buyer, and what project tier is this (`Tier 1 LP` / `Tier 2 Static MPA` / `Tier 3 Interactive` / `Katalog UMKM`)?
   3. **Competitors & Brand Colors:** Any competitor URLs, visual reference sites, or explicit brand colors that must be preserved?
   4. **Core Sections / Proof:** What real credentials, numbers, or mandatory features must appear?
   5. **Motion & Footer Feel:** Restrained static/Pure CSS or Tier 3 interactive GSAP? Minimal architectural footer or multi-column enterprise footer?

2. **JIT Synthesis & Preset Recommendation:**
   - Read ONLY the summary table (`# List of Preset Names` & `§02.1 Structural Binding Matrix`) in `.prompts/04-directives/02_TASTE_PRESETS.md` — NEVER scan individual preset files yet.
   - Draft a clean V2 Intake summary with `INTERNAL ROUTING TAGS` (`PROJECT_TIER`, `MOTION_STACK`, `ADAPTIVE_FOOTER_MODE`, `PRESET_ID`).

3. **Handoff:**
   Output the drafted Intake Brief and recommended **Preset [XX]: [Name]**, then end with:
   *"Brief and **Preset [XX]** drafted. Reply 'Proceed' to run **Stage 0 (Intelligence & Competitor Exploitation)** into `.byddlk/stage0_intelligence.md`."*
