# ✍️ UNIVERSAL RECOPYWRITING ENGINE (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (high)` *(Optional: `Claude Sonnet 5.5 medium`)*
**Obey `GEMINI.md` first.**

**Canonical Language Stack (Load Before Rewriting):**
1. `.prompts/04-directives/09_INDONESIAN_ANTI_SLOP_TRANSLATION.md`
2. Skills: `copywriting-en` / `copywriting-id`
3. `.prompts/02-core-stages/01B_STAGE_MASSIVE_COPYWRITING.md`

---

## 1. Core Transcreation & Quality Laws
- **Rewrite From Verified Facts:** Never translate sentence-by-sentence. Draft EN and ID natively for real industry customers. Never invent stats, testimonials, or credentials (`[NEEDS CLIENT INPUT]` when missing).
- **Fit Length to Component:** Follow *Density-Over-Volume* (cards: 25–55 words; manifesto/origin blocks: 70–110 words). Apply the **5-Layer Content Atom** *(Heading → Contextual Lede → Concrete Mechanism → Verified Proof → Specific CTA)* ONLY on deep mechanism/narrative blocks—never pad short UI cards.
- **Price-Tier Calibration:** Luxury (*quiet authority*, no promos/countdowns) | Mid-Market Studio (*warm, transparent workflow*) | Pragmatic B2B/UMKM (*direct specs, clear SLA, fast ordering*).
- **Positive, Anti-Defensive Framing:** Replace defensive phrasing (*"no hidden fees"*, *"tanpa tipu-tipu"*) with confident clarity (*"itemized pricing agreed before work begins"*, *"rincian biaya tertulis sebelum proyek dimulai"*).
- **Zero Slop Tells:**
  - **Heading-First:** Zero eyebrows/pills/badges above `<h1>`/`<h2>`/`<h3>`.
  - **Zero Dashes & Symbols:** Zero `—`, `–`, hanging hyphens (` - `), or literal `//`. Spell number ranges naturally (`15 hingga 20 menu`, `7 to 10 days`).
  - **Zero False Antithesis:** Ban *"Bukan sekadar X, tapi Y"*, *"Tidak hanya X, melainkan Y"*, *"Not just X, but Y"*.
  - **Zero Banned Slop Words:** ID (*solusi, terdepan, mutakhir, inovatif, komprehensif, mulus, memberdayakan, terbaik, unggulan, riil, terkunci*); EN (*seamless, comprehensive, innovative, cutting-edge, empower, elevate, transformative, bespoke*).
  - **Specific CTAs:** Use `[Action Verb] + [Concrete Next Step]` (*"Lihat Estimasi Biaya"*, *"Schedule Site Review"*), never *"Submit"* or *"Contact Us"*.

---

## 2. Multi-Industry Operational Lexicon

| Industry | Concrete Lexicon (Use) | AI Slop (Ban) |
| :--- | :--- | :--- |
| **Medical & Clinic** | Sterilization autoclave (EN 13060), 3D intraoral scan, differential diagnosis, licensed specialist, written treatment plan | *"Wholehearted service"*, *"magic touch"*, *"dream smile"* |
| **Architecture & Interior** | Cross-ventilation orientation, passive daylighting, itemized BOQ per m², local climate materials, site supervision visits | *"Dream home"*, *"stunning masterpiece"*, *"vision to reality"* |
| **Industrial B2B & Machinery** | Load tolerance (tonnage), hydraulic cycles, EN 10204 3.1 steel cert, 24-hour spare-part dispatch SLA | *"Leading solutions"*, *"limitless performance"*, *"trusted partner"* |
| **Artisanal F&B & Coffee** | Roast date, varietal, elevation (masl), direct-trade cooperative, natural post-harvest, degassing valve | *"Unparalleled deliciousness"*, *"brewed with love"* |
| **Legal & Advisory** | Due diligence, regulatory filings, shareholder clauses, jurisdiction compliance, partner counsel | *"Best legal solutions"*, *"defending to the last drop"* |
| **Software & Web Engineering** | Sub-second load time, static Astro output, AES-256 encryption, 99.9% uptime, API latency | *"Digital revolution"*, *"next-level cutting-edge tech"* |

---

## 3. Ready-to-Deploy Prompts (`gemini-cli` — `Neon high`)

### 🟢 MODE 1: Full Project Recopywriting (`src/**/*.data.js`)
```text
Load skills `copywriting-en` and `copywriting-id`.
Read `.prompts/05-utilities/01_UTIL_RECOPYWRITING.md`, `.prompts/04-directives/09_INDONESIAN_ANTI_SLOP_TRANSLATION.md`, `.prompts/04-directives/00_MASTER_DIRECTIVE.md`, and `.prompts/02-core-stages/01B_STAGE_MASSIVE_COPYWRITING.md`.

FULL RECOPYWRITING EXECUTION:
1. Scan all `src/**/*.data.js` files and any completed V2 intake file in `.prompts/01-intake/` (if present).
2. Extract Brand Name, Industry, Price Tier, Language(s), and verified facts.
3. Rewrite all copy directly into `src/**/*.data.js` while preserving exact JS export schemas:
   - Enforce Heading-First (remove `sectionLabel`/`tagline`/`eyebrow` fields rendered above headings).
   - Zero em-dashes (`—`), en-dashes (`–`), hanging hyphens (` - `), or literal `//`.
   - Zero false antithesis crutches ("bukan sekadar X tapi Y", "not just X, but Y") and natural spoken number ranges ("15 hingga 20 menu", "7 to 10 days").
   - Strip all blacklisted slop words and defensive framing; state concrete operational mechanisms and verifiable proof.
   - Produce ONE deterministic best version directly; mark unverified claims as `[NEEDS CLIENT INPUT]`.
```

### 🟡 MODE 2: Targeted Section Density Upgrade
```text
Load skills `copywriting-en` and `copywriting-id`.
Read `.prompts/05-utilities/01_UTIL_RECOPYWRITING.md` and `.prompts/04-directives/09_INDONESIAN_ANTI_SLOP_TRANSLATION.md`.

TARGET FILE: [e.g., src/components/homePage/HomePhilosophy.data.js]

REFACTOR INSTRUCTIONS:
1. Replace vague claims and empty adjectives with concrete workflows, measurable limits, and industry-authentic terms.
2. Lead directly with a sharp Heading (zero eyebrow above it), paired with concise scannable copy fitted to the layout and one specific CTA + calm trust microcopy.
3. Enforce zero em/en-dashes, zero false antithesis, natural spoken number ranges, and positive anti-defensive tone.
4. Update the target `.data.js` file in-place without breaking export keys.
```

### 🟣 MODE 3: Quick Anti-Slop Sanitizer
```text
Read `.prompts/04-directives/09_INDONESIAN_ANTI_SLOP_TRANSLATION.md` and `.prompts/05-utilities/01_UTIL_RECOPYWRITING.md`.

TARGET FILE(S): [e.g., src/components/homePage/*.data.js]

SANITIZE IN-PLACE:
1. Eliminate all `—`, `–`, hanging hyphens (` - `), and `//`; spell number ranges naturally.
2. Remove all false antithesis patterns, defensive claims, blacklisted buzzwords, and passive corporate openings.
3. Replace generic CTAs ("Submit", "Contact Us", "Learn More") with concrete next-step labels.
4. Preserve all JS export schemas and verified facts.
```

---

## 4. Verification Tests & Terminal Audit Gate

1. **Competitor Swap Test:** Swap the client's name with a competitor's—if it still fits, inject deeper operational specifics.
2. **Spoken Test:** Read aloud; rewrite anything stiff, academic, or recognizably translated.
3. **Mechanical Regex Audit:**
```bash
# 1. Zero em-dashes, en-dashes & literal //
rg -nP '[\x{2014}\x{2013}]' src/
rg -nP '\x{002F}\x{002F}' src/components/**/*.data.js

# 2. Zero eyebrows above headings
rg -n "sectionLabel|tagline|telemetryTag|eyebrow" src/components/

# 3. Zero false antithesis crutches & blacklisted ID/EN slop
rg -in "bukan sekadar|tidak hanya.*melainkan|lebih dari sekadar|not just.*but|more than just" src/
rg -in "solusi terbaik|solusi komprehensif|pengalaman tak terlupakan|era digital|seamless|cutting-edge|transformative|empower" src/
```
