# 🧠 MEMORY LAYER PROTOCOL (V4.0 — ANTI CONTEXT-ROT)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Hydrogen (medium)` *(for lightweight state summarization & handoff)*
**Obey `GEMINI.md` first.**

To prevent multi-session amnesia and token bloat across phases, store lightweight project state exclusively inside `.byddlk/memory/` (replaces legacy `.byddlk/PROJECT_STATE.md`):

```text
.byddlk/
├── memory/
│   ├── context.md         # Current phase, Tier, Motion Stack, Locked Preset, Brand Palette (<= 50 lines)
│   └── decisions.jsonl    # Append-only log of architectural fixes, security patches & rejected patterns
└── taste_profile.md       # Persistent [ALWAYS DO THIS] / [NEVER DO THIS] user preferences across projects
```

---

## 1. `context.md` (Core Snapshot — Max 50 Lines)
Initialized at the end of Stage 2 (`Neon high`) and updated whenever a major phase completes:
- Client Name, Language(s), & Active Tier (`Tier 1 LP | Tier 2 Website Bisnis | Tier 3 Brand Storytelling | Katalog UMKM`)
- Motion Stack (`Lenis Desktop + Pure CSS` OR `Lenis Desktop + Protected GSAP`) & Adaptive Footer Mode
- Locked Taste Preset ID, Brand Palette (OKLCH/HEX), & Active Island Map
- Sitemap status (`[VERIFIED]`, `[ASSEMBLED]`, `[QUEUED]`) & Next 3 Backlog Tasks

## 2. `decisions.jsonl` (Append-Only Audit Trail)
Whenever a technical fix, contract patch, or user rejection occurs, append one JSON line:

```json
{"date":"2026-11-21","category":"design_fix","decision":"Rejected 3-card generic row; rebuilt as asymmetric 7/5 hairline ledger per Preset 12."}
{"date":"2026-11-21","category":"mobile_nav","decision":"Enforced Bottom Dynamic Capsule (#mobile-nav-container) with pb-24 md:pb-0; purged legacy hamburger markup."}
{"date":"2026-11-21","category":"motion_tier","decision":"Tier 2 static build locked to Lenis Desktop + Pure CSS; confirmed zero GSAP imports."}
```

## 3. Session Commands (`gemini-cli`)

### Save State (Before Switching Models or Closing Terminal)
```text
Read `.prompts/05-utilities/00_MEMORY_LAYER.md`. Inspect `src/` and `.byddlk/`.
Update `.byddlk/memory/context.md` (<= 50 lines) with locked Preset, Tier, Motion Stack, Adaptive Footer, sitemap status, and next 3 backlog tasks.
Append any new architectural fixes or rejected patterns to `.byddlk/memory/decisions.jsonl`.
```

### Resume State (Fresh Session)
```text
Read `GEMINI.md`, `DESIGN.md`, `.byddlk/memory/context.md`, `.byddlk/taste_profile.md` (if present), and the last 10 lines of `.byddlk/memory/decisions.jsonl`.
Acknowledge locked DNA, active Tier/Motion stack, and rejected patterns, then execute the next pending backlog task immediately.
```

---

## 4. Persistent Taste Profile & Creative Restraint (`.byddlk/taste_profile.md`)

1. **Record Recurring User Corrections:** Whenever the user issues a recurring design/engineering preference (e.g., *"Never use rounded buttons"*, *"Keep dark backgrounds matte"*), append a concise bullet under **`[NEVER DO THIS]`** or **`[ALWAYS DO THIS]`** in `.byddlk/taste_profile.md`. Stage 2 (`Neon high`) and Stage 3 (`Neon medium`) MUST read this file before locking `DESIGN.md` or writing `src/`.
2. **Density & Motion Character Calibration:**
   - Sequence sections as `Calm Hero Framing → Engineered Visual Peak → Structured Proof Grid → Quiet Conversion Close` (never stack two identical visual densities back-to-back).
   - Keep UI micro-interactions snappy (`150–250ms`, `cubic-bezier(0.2, 0, 0, 1)`); calibrate below-the-fold reveals to brand character: **Luxury/Editorial** (`750–850ms`, `cubic-bezier(0.16, 1, 0.3, 1)`), **Tech/B2B/Swiss** (`450–600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), **Playful/Expressive** (`500–650ms`, `cubic-bezier(0.25, 1, 0.5, 1)`).
