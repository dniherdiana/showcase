# Stage 0 & Stage 1A: Discovery Intelligence & Sitemap Architecture (V4.0)

**Obey `GEMINI.md` first.** This directive governs two distinct, sequential phases inside `gemini-cli`:
- **Stage 0 (Sections 01 to 06):** Deep Demographic, Psychographic & Competitor Intelligence -> Output: `.byddlk/stage0_intelligence.md`
  - **Model:** `Gemini 4 Neon (medium)` *(fast, quota-light brief extraction & repo scaffolding)*.
- **Stage 1A (Sections 07 to 14):** Sitemap Topology, Page Grammar & Section Strategy -> Output: `.byddlk/stage1a_architecture.md`
  - **Model:** `Gemini 4 Neon (high)` *(repo-aware architecture and buyer argument structure)*.
  - **Strict Boundary:** Stage 1A outputs **architecture and copy briefs only**. NEVER write final website copywriting here (final copy belongs exclusively to Stage 1B `Codex / GPT-6`, with `Gemini 4 Neon high` fallback).

---

## 🔴 MANDATORY PRE-FLIGHT: COGNITIVE CHECKPOINT & TASTE DIALS

- **In Stage 0:** Compute and lock the Three Taste Dials from the client intake and research.
- **In Stage 1A:** Consume the locked Taste Dials from `.byddlk/stage0_intelligence.md` without overwriting them (compute only if Stage 0 was skipped).

Dial definitions (1 to 10):
- **VARIANCE (1 to 10):** 1 = Rigid/Corporate symmetry, 10 = Awwwards/Editorial asymmetry.
- **MOTION (1 to 10):** 1 = Restrained static, 10 = Heavy kinetic/scroll choreography *(must obey project Tier Motion Cap in `GEMINI.md`)*.
- **DENSITY (1 to 10):** 1 = Art gallery whitespace, 10 = Data-dense technical ledger.

Output this exact block at the very top of your response:
> **🧠 DESIGN READ:** [1 sentence interpreting the project's vibe, audience, and Page Grammar]
> **🎛️ TASTE CALIBRATION:** Variance: [X] | Motion: [Y] | Density: [Z]

---

## Core Principle

> **RESEARCH DRIVES STRUCTURE. STRUCTURE DRIVES COPY. COPY DRIVES DESIGN.**

Never add a page or section simply because competitors have one. Every route and section must serve a verified user question, trust gap, or conversion step.

---

# PART A: STAGE 0 (INTELLIGENCE & COMPETITOR EXPLOITATION)

## 01: Client Intake Extraction (V4 4-Track Standard)

Read the completed client intake from `.prompts/01-intake/`:
- **UMKM Katalog (ID: T1 Polos / T2 Google Sheets / T3 Admin Panel):** `01_INTAKE_UMKM_KATALOG_ID.md`
- **Tier 1 Landing Page:** `02A_INTAKE_LP_ID.md` or `02B_INTAKE_LP_EN.md`
- **Tier 2 Website Bisnis (Hingga 4 Hal + 0 hingga 2 Fitur Interaktif):** `03A_INTAKE_BISNIS_ID.md` or `03B_INTAKE_BISNIS_EN.md`
- **Tier 3 Brand Storytelling Website (Hingga 4 Hal + Protected GSAP + 0 hingga 4 Fitur Interaktif):** `04A_INTAKE_STORYTELLING_ID.md` or `04B_INTAKE_STORYTELLING_EN.md`

Map these baseline facts before researching:
```text
1. BRAND / BUSINESS NAME: {Official name}
2. BUSINESS STORY & PHILOSOPHY: {Origin, operational method, industry antagonist}
3. INDUSTRY & NICHE: {Specific category}
4. DIFFERENTIATION: {Concrete operational proof, never empty slogans}
5. OPERATIONAL PROOF & CREDENTIALS: {Concrete capabilities, working process, specs, standards, warranties, real pricing factors, real photos/work samples, plus verified numbers/certs ONLY if real and helpful to the buyer}
6. PRIMARY CTA & CONVERSION GOAL: {Single core action}
7. WEBSITE LANGUAGE(S): {ID / EN / Bilingual}
8. PROJECT TIER & MANDATORY ELEMENTS: {Tier 1 LP | Tier 2 Website Bisnis | Tier 3 Brand Storytelling | Katalog UMKM}
9. BRAND COLOR & VISUAL BENCHMARKS: {Explicit hex/colors if provided, reference URLs}
10. PRICE TIER & ARCHETYPE: {Mass/B2B | Mid-Market Studio | Premium/Luxury} + {Authority | Artisan | Disruptor | Local Hero}
11. VISUAL_PROOF_MODE: {BRAND_EDITORIAL_VISUAL (studio/agency/SaaS/luxury: typographic or moody visual craft ok) | LOCAL_PHYSICAL_PROOF (contractor/clinic/workshop/catering/local trade: clear real work/before-after/team/site photos mandatory in Hero/Top-Fold & Proof)}
12. TRAFFIC_MODE: {ORGANIC_SEO (Google Search / Add-on 02, 06, 07 active; Fact Anchors strict) | ADS_SOCIAL_CONVERSION (Paid Ads / IG / TikTok / WA; honest workflow fallback allowed if client is passive)}
13. IDENTITY_MODE & OFFICIAL_SOCIALS (`09_CORE_UPDATE_EEAT_DIRECTIVE.md`): {BUSINESS_ENTITY_FIRST (business entity + city N.A.P. + active social/GBP `sameAs`; zero fake `Person`) | NAMED_PRACTITIONER_OR_FOUNDER (verified real name, credentials/licenses, real headshot, linked `Person` + `sameAs`)} + {Verified active social/GBP URLs or NONE}
14. YMYL_SENSITIVITY: {STANDARD | HIGH_YMYL (Health/Clinics, Legal/Notary, Finance/Tax/Insurance: require verified credentials & client factual review; zero unverified AI clinical/legal/financial claims)}
```

### FACT_ANCHORS Extraction Block (Lock Into `.byddlk/stage0_intelligence.md`)
Extract the 7 raw facts from the client intake (or 7-point WA / voice note fast-track in `.prompts/01-intake/00_PANDUAN_INTAKE.md`) cleanly before writing copy briefs, and pull verbatim replies to the 3 Anti-Averaging POV questions from `docs/brief.md` (Intake Q1 Anti-Thesis, Q2 Uncopyable Operational Detail, Q3 Top Buyer Hesitation) for Stage 1A Belief Shift, Stage 1B Voice Anchor, and Logo-Swap checks:
```markdown
## FACT_ANCHORS (PASS VERBATIM TO STAGE 1A & STAGE 1B, ZERO FABRICATION)
- Services & Area (Q1): {...}
- Pricing Range, Quote Shifts & Turnaround (Q2): {...}
- Materials, Tools, Brands & Written Warranty (Q3): {...}
- Real Cases (Problem -> Execution -> Result, Q4): {...}
- Verbatim Pre-Sale / WhatsApp Questions (Q5): {...}
- Hard Service Boundaries / What Client Declines (Q6): {...}
- Raw Real Proof Photos Submitted (Q7): {...}
- Anti-Averaging POV Anchors (`docs/brief.md`): Q1 Anti-Thesis | Q2 Operational Detail | Q3 Top Hesitation
```

### Missing Data, Operational Proof & Traffic-Mode Gate
- **Operational Proof > Vanity Proof:** Most honest businesses do not need flashy awards or billion-dollar stats to earn trust. Prioritize **Operational Proof** (clear capabilities, step-by-step workflow, material/brand quality standards, real deliverables, turnaround time, pricing drivers, and honest scope boundaries) so visitors feel fully informed and confident. Include metrics/certifications only when verified and genuinely useful to the buyer.
- **Two-Track Information Gain Gate (`TRAFFIC_MODE`):** Natural prose without unique facts fails Google Information Gain. Enforce the client's actual traffic goal:
  - **Track A (`ORGANIC_SEO`: targeting Google Search or SEO Add-ons `02`, `06`, `07`):** Require `FACT_ANCHORS` coverage before authorizing Stage 1B (pricing range/cost factors, real workflow/materials/warranty, 1 to 2 specific cases, >= 2 verbatim buyer WA questions, >= 1 service boundary `Q6`, and authentic work/site photos when `LOCAL_PHYSICAL_PROOF` applies). If only vague 1-line summaries exist, halt Stage 1B prose generation with `[BLOCKED: THIN_CLIENT_INTAKE: collect missing FACT_ANCHORS via the 7-point WA fast-track before final copy]`.
  - **Track B (`ADS_SOCIAL_CONVERSION`: passive brief targeting Paid Ads, IG, TikTok, or WA):** Do NOT hold delivery hostage or fabricate fake prices, materials, warranties, or case numbers. Flag unprovided items `[NEEDS CLIENT INPUT]`, mark `PASSIVE_BRIEF_FALLBACK: TRUE`, instruct Stage 1B to write honest, conversion-focused workflow/fit copy grounded strictly in verified facts, and trigger the Growth Partner handoff note in `09_ADDON_CLIENT_HANDOFF.md`.
- **POV & Customer-is-Hero Lock (Stage 0 Foundation):** Lock the brand's actual pronoun (`saya` vs `kami`, `I` vs `we`) and real **Scope Boundaries** (`Q6`: what the client does vs does NOT do). Every research insight, competitor counter-angle, and copy brief MUST be framed from the **buyer's perspective** (what helps the visitor understand, trust, and decide) rather than boasting about the owner/provider's ego or internal craft.
- If verified client data is missing, mark `[NEEDS CLIENT INPUT]`. NEVER fabricate numbers, awards, client logos, years in business, or testimonials. Tag every insight explicitly as: `VERIFIED FACT`, `RESEARCH FINDING`, `STRATEGIC INFERENCE`, `ASSUMPTION`, or `NEEDS CLIENT INPUT`.

## 02: Price Tier & Section Fit Law

Align section types and register strictly to the client's Price Tier:
1. **Premium / Ultra-Luxury / Private Bespoke:**
   - **Forbidden:** Generic FAQ accordions, discount/promo banners, countdown timers, cheap comparison tables, mass star reviews.
   - **Mandatory:** Provenance/craftsmanship philosophy, editorial monograph showcase, private consultation/concierge gateway, verified credentials.
   - **Tone:** Quiet authority, unhurried, never needy.
2. **Mid-Market / Professional Studio:**
   - **Forbidden:** Unproven luxury posturing or race-to-the-bottom bulk framing.
   - **Mandatory:** Transparent workflow (steps from discovery to delivery), realistic pricing/estimation context, honest before/after case studies, team credentials.
   - **Tone:** Warm, grounded, transparent, reassuring.
3. **Affordable / Pragmatic B2B / UMKM Catalog:**
   - **Forbidden:** Abstract philosophical essays that bury prices, specs, or ordering steps.
   - **Mandatory:** Clear specs/catalog structure, fast onboarding or WhatsApp ordering flow, clear SLA/guarantees, practical FAQ, direct CTA.
   - **Tone:** Direct, clear, frictionless.

## 03: Real-Time Industry Benchmarking

Research 2 to 3 global/local industry benchmarks using official websites, industry publications, and real customer reviews. Do not treat competitor marketing claims as facts.
```text
INDUSTRY_NAME: {Specific industry}
TOP_BENCHMARKS: {2-3 reference sites}
INDUSTRY_BASELINE: {Expected standards visitors demand}
INDUSTRY_BLINDSPOTS: {Information gaps, hidden friction, poor UX patterns}
OUR_GOLD_STANDARD_PLAN: {How this site matches baseline + owns the blindspots}
```

## 04: Customer Intelligence (Demographics & Psychographics)

Document:
- **Economic Buyer Profile:** Role/occupation, age range, purchasing power, and the urgent trigger forcing them to act now.
- **JTBD & Top 5 Terminal Anxieties:** Exact hesitations stopping them from buying, paired with the concrete Trust Anchor required to resolve each doubt.
- **7 to 10 Buying Journey Questions:** Real questions the website structure must answer before asking for commitment.

## 05: Competitor Dissection & Exploitation

Dissect 2 to 5 direct or aspirational competitors (extract Design DNA via live inspection or `@superdesign/cli` if URLs are provided). Record per competitor:
```text
COMPETITOR: {Name & URL}
POSITIONING & AUDIENCE: {...}
TONE & UX WEAKNESSES: {Generic layout, unclear workflows, stiff copy, mobile friction}
STRENGTHS TO RESPECT: {...}
COUNTER_ATTACK_ANGLE: {How our architecture and value prop outperform them}
COPY_BRIEF_FOR_STAGE_1B: {Factual angle, proof, or transparency point Stage 1B must weave into copy, framed positively and never defensively}
```

## 06: Visual Ground Truth & Reference Curation

Before Stage 2 locks design tokens:
1. Inspect `.byddlk/references/` for uploaded screenshots (3 to 6 aesthetic benchmarks + 2 to 3 competitor captures).
2. For each existing screenshot, log:
   - `FILE` | `SOURCE_URL` | `WHY_WOW` | `CONTEXT` (target section) | `RISK` (what NOT to copy).
3. Formulate one **Visual Thesis** (2 to 3 sentences): the visual energy we target and how our silhouette breaks away from competitors.
4. **Safe Fallback (No Screenshots Provided):** If `.byddlk/references/` is empty, do NOT halt or fabricate filenames. Log `REFERENCES_STATUS: TEXT_ONLY_FALLBACK` and derive the Visual Thesis strictly from the Intake reference URLs, selected **Page Grammar**, and **Taste Dials**.

*(Stage 0 stops here and saves complete output to `.byddlk/stage0_intelligence.md`.)*

---

# PART B: STAGE 1A (ARCHITECTURE, PAGE GRAMMAR & SITEMAP)

## 07: Market Gap, Positioning, POV Matrix & Messaging Hierarchy

Synthesize from `.byddlk/stage0_intelligence.md`:
- **Market-Customer Gap:** What competitors brag about vs what buyers actually worry about.
- **Positioning Statement:** *For [target], [brand] provides [category] that achieves [outcome] through [distinctive verifiable approach].*
- **What We Must Not Claim:** Explicit claim & scope boundaries (never imply services, platforms, or guarantees outside the client's real offer).
- **Page-by-Page POV Matrix & 2-Mode Calibration (Lock ONE `POV_MODE` + ONE `VISUAL_PROOF_MODE`):**
  - **Mode A (`PRAGMATIC_BUSINESS_POV`, 80% Buyer · 20% Brand):** Default for pragmatic business sites (LP, UMKM Katalog, B2B, Clinics, Local Services). Lead directly with the buyer's questions, practical clarity, scope, and frictionless contact.
  - **Mode B (`BRAND_STORYTELLING_POV`, 50% Brand World & Craft · 50% Buyer Experience):** Use for **any** tier (including Tier 1/Tier 2 clients who want an editorial/branding tone without Tier 3 GSAP scroll motion) when the brand is Luxury, Hospitality, Architecture, Boutique, Aesthetic Clinic, Artisan F&B, or Creative Studio. Apply **Show, Don't Boast** (*quiet authority*): let taste, material standards, spatial atmosphere, and real craft draw visitors into the brand's world without hard-selling or over-repeating *"Anda"* / *"you"*. Still forbid empty ego boasting (*"terbaik/terdepan/innovative"*).
  - **Per-Route Role (Both Modes):**
    - **`/` (Home):** Buyer's context/experience and clear next step first, never empty provider self-praise.
    - **`/about`:** Operational trust & brand standards: explain *how the business works and why its craft/process protects and elevates the customer's experience*.
    - **`/services`, `/pricing`, `/katalog`:** Practical buyer decision clarity: scope, fit, deliverables, transparent terms, and balanced real-world usage context (avoid over-repeating *"di HP"* alone when buyers also use laptops/PCs).
    - **`/manifesto` or Editorial Essay (if applicable):** First-person philosophy (`saya`/`I` or `kami`/`we`) is natural here, yet every principle must still anchor back to buyer control, honesty, and outcomes.
- **Messaging Hierarchy:** `Core Message → 3 to 5 Supporting Messages → Verified Proof → Objection Handling → Primary CTA`.

## 08: The Page Grammar Lock (Anti-Generic Architecture)

Explicitly lock **ONE** primary Page Grammar for the homepage (and declare secondary grammars for inner routes if MPA) so the site never collapses into a generic SaaS template:
1. **Filmic One-Shot:** Massive full-bleed visuals with restrained text overlays.
2. **Chaptered Editorial:** Magazine-grade typographic hierarchy with asymmetric media pacing.
3. **Split Stage:** Vertical split screen (one sticky anchor column, one scrolling narrative column).
4. **Live Surface:** Tactile, product/app-like technical workspace layout.
5. **Typographic Poster:** Oversized display typography acts as the primary graphic architecture with selective media.
6. **Continuous World:** Seamless tonal transitions without hard band cuts.
7. **Rhythmic Cutlist:** High-contrast alternating section cadence (Dark → Light → Dark) with controlled decompression.

## 09: Dynamic Sitemap, Section Density & Adaptive Footer Laws

### 1. Sitemap Scope (Tier-Aligned)
- **Tier 1 (Landing Page / Rapid Sprint):** 1 focused page (`/`) with 5 to 7 disciplined sections.
- **Tier 2 (Multi-Page Standard) & Tier 3 (Multi-Page Interactive):** 3 to 6 purposeful MPA routes based on customer buying intent (e.g., `/`, `/services`, `/work`, `/about`, `/contact`). Never invent hollow filler pages.
- **Katalog UMKM:** Home/Catalog + Product Detail or Category flow + Direct WhatsApp order routing.
- If replacing an existing domain, include a **301 Redirect Preservation Map** for high-equity URLs.

### 2. Section Density & Pruning Test
Target **5 to 8 meaningful sections** on primary pages (fewer on focused utility routes like `/contact`). Every section MUST answer a user question, deliver proof, resolve friction, or drive conversion. If a section adds no new information, **delete it**.

### 3. Adaptive Footer Lock (Per `GEMINI.md`)
Explicitly declare ONE footer mode in the architecture contract:
- **`ENTERPRISE_MEGA_FOOTER`** *(B2B, Enterprise, Medical, Legal, High-Compliance MPA)*: Brand authority summary, structured multi-column directory, verified licenses/accreditations, HQ address & operating hours, direct routing contacts, and legal links *(omit cookie notices when using zero-cookie analytics)*.
- **`ARCHITECTURAL_MINIMAL_FOOTER`** *(Quiet Luxury, Creative Studio, Portfolio, Tier 1 LP)*: 1px hairline composition, concise brand thesis, primary navigation links, direct contact CTA (Email/WhatsApp), and copyright, preserving calm whitespace.

### 4. Conditional Svelte 5 Island Allocation (Per `GEMINI.md`)
- **Tier 1 (Landing Page / Basic Katalog UMKM):** Set `INTERACTIVE_ISLAND: NONE (100% Static .astro)` by default (LP may add up to 2 islands only if the `+2 Interactive Features` add-on is selected).
- **Tier 2 (Website Bisnis):** Static-first `.astro` + 0 to 2 justified Svelte 5 islands (`client:visible`/`client:idle`) when genuinely useful for the buyer.
- **Tier 3 (Brand Storytelling) / Advanced Katalog UMKM:** Explicitly map ONLY justified stateful tools (max 4 per site, e.g., `CostEstimator.svelte`, `CatalogFilter.svelte`) with strict justification.

## Pre-Section Belief Shift Map (Mandatory Before Section Order)

Before outputting any section blueprint in `## 10`, write 4 concise lines tailored to the client's specific audience (NEVER default blindly to generic `Hero -> Features -> Testimonials -> FAQ`):
1. **Starting State:** What doubt, misconception, or friction brings this visitor here (anchored to Intake Q3 in `docs/brief.md`)?
2. **Shift 1 (Hero + Section 2):** What concrete fact, Anti-Thesis (Intake Q1), or operational proof stops them from bouncing in 0.5 seconds?
3. **Shift 2 (Mechanism & Proof):** What removes skepticism (real workflow steps, constraints, and local/industry specifics from Intake Q2)?
4. **Lowest-Friction Action:** What exact next step makes sense once trust is earned (e.g., WhatsApp quote/slot check for Tier 1, scoped inquiry/call for Tier 2/3)?

- **Tier Calibration:** For **Tier 1 (LP / UMKM Catalog)**, keep Shift 1 and Shift 2 strictly factual and operational (price, MOQ, location, turnaround, direct WhatsApp flow), never invented philosophical storytelling.

## 10: Mandatory Output Per Page & Section

For every route in the sitemap, define:
```text
PAGE ROUTE: {/ or /route}
PAGE ROLE, GRAMMAR & POV: {Strategic purpose + Page Grammar + Customer-is-Hero POV angle & pronoun lock}
USER INTENT & PRIMARY QUESTION: {...}
CONVERSION GOAL: {Concrete next step}
INTERACTIVE_ISLAND: {NONE (100% Static .astro) OR Specific Svelte 5 tool name + purpose}
SECTION BREAKDOWN (5 to 8 Sections):
  1. [Section Name]: Role | User Question Answered | Proof Required | Visual Role | Copy Brief for Stage 1B (POV + Buyer Benefit) | CTA (if any) | Do Not Say / Scope Boundary
  ...
```

---

# 14: FINAL CONTRACT OUTPUT (`.byddlk/stage1a_architecture.md`)

Save the complete Stage 1A deliverable to `.byddlk/stage1a_architecture.md` using this exact structure:
```markdown
# STAGE 1A ARCHITECTURE CONTRACT
## 1. DESIGN_READ, TASTE_DIALS & PROJECT_TIER_LOCK
## 2. CLIENT_PROFILE, PRICE_TIER_LOCK & ARCHETYPE
## 3. COMPETITOR_EXPLOITATION & MARKET_GAP_SUMMARY
## 4. POSITIONING & MESSAGING_HIERARCHY
## 5. PAGE_GRAMMAR_LOCK & ADAPTIVE_FOOTER_MODE
## 6. DYNAMIC_SITEMAP_MANIFEST & 301_REDIRECT_MAP
## 7. PRE_SECTION_BELIEF_SHIFT_MAP & SECTION_ARCHITECTURE_&_COPY_BRIEFS_PER_PAGE
## 8. VISUAL_GROUND_TRUTH, VISUAL_THESIS & SIGNATURE_MOMENT_CANDIDATES
## 9. FACT_ANCHORS_LOCK, IDENTITY_MODE, YMYL_SENSITIVITY, VISUAL_PROOF_MODE & TRAFFIC_MODE_HANDOFF_STATUS
```
