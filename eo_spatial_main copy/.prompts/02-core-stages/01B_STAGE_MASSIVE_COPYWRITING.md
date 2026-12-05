# Stage 1B: Evidence-Based Anti-Slop Copywriting Engine (V4.0)

**Calibrated Model:** `Codex / GPT-6` *(Primary, 2-pass separate ID & EN from raw `FACT_ANCHORS`)* · Fallback: `Gemini 4 Neon (high)` in `gemini-cli` · Step B2 Strict Proofread & verbatim `*.data.js` wiring: `Gemini 4 Neon (medium)`
*Inherits root copywriting & anti-slop laws from `GEMINI.md` §5 and global skills `copywriting-en` / `copywriting-id` (Spoken Test, Sigh of Relief, Heading-First, zero em/en-dashes/`//`, zero false antithesis, natural spoken ranges, anti-defensive tone, blacklisted buzzwords).*

**Required Context Reads Before Writing:**
1. `.byddlk/stage0_intelligence.md` (Buyer anxieties, JTBD, competitor angles)
2. `.byddlk/stage1a_architecture.md` (Sitemap, Page Grammar, Adaptive Footer mode, section copy briefs)
3. Global skills: `copywriting-en` and/or `copywriting-id`

---

## 00: Execution Modes (Default: MODE A if Unspecified)

### MODE A: AUTO VOICE-ANCHOR (Default | `Codex / GPT-6` Primary · `Gemini 4 Neon high` Fallback)
- Run the full Stage 1B generation workflow below (`## 01` to `## 04`) powered by `copywriting-id` / `copywriting-en` (Operational Framing + Voice Anchor rules) to author complete verbatim copy into `.byddlk/stage1b_copywriting.md`.

### MODE B: MANUAL SKELETON-FIRST (Flagship / 100% Human Voice)
- **Step B1: Architecture Only (`Gemini 4 Neon high`):**
  - Role: Conversion Strategist & Outline Architect ONLY (NOT a prose writer).
  - Output per section strictly in raw short bullets:
    1. Section order & primary goal.
    2. Offer angle & core value claim.
    3. Top 2 to 3 buyer objections/doubts to neutralize in this section.
    4. Hard operational facts, numbers, or constraints from intake/brief.
  - **HARD BAN:** Do NOT write finished paragraphs, marketing taglines, or polished prose sentences. Leave an empty `[HUMAN COPY SLOT]` under every section for the operator to write manually.
- **Step B2: Optional Strict Proofread (`Gemini 4 Neon medium`, after human writes copy):**
  - Permitted ONLY: fix spelling typos, capitalization, and punctuation spacing.
  - **HARD BAN:** NEVER paraphrase, reorder clauses, split/merge sentences, replace casual trade terms with brochure synonyms, or add intro/outro sentences.
  - Mark finalized sections with `[HUMAN-LOCKED]` so Stage 3A copies every string verbatim into `*.data.js` without rewriting.

---

## 01: Core Workflow & Scannable Density Scale

Follow the chain: `RESEARCH -> POSITIONING -> MESSAGING -> PAGE STRATEGY -> SECTION BRIEF -> VERBATIM COPY`.
- **No Truncation / No Fourth-Wall Breaking:** Write complete verbatim copy for **every route and every section** in `stage1a_architecture.md` (zero `...repeat` stubs; never leak prompt terms like `NO EYEBROWS`, `BENTO`, or preset names into visible text).
- **4-Tier Scannable Density Scale (*Waza Rule: Shorter Than You Want*):**
  - **Headlines (4 to 10 words):** Blunt, outcome-first, Heading-First.
  - **Hero / Core Value Prop Subtext:** Selective **3-Part Operational Cadence** (*Direct Outcome + 2 Concrete Mechanisms + Need-Based Restraint*); never force onto every card.
  - **Feature / Service / Card Blocks (25 to 55 words):** Concrete mechanism, scope, or deliverable.
  - **Core Manifesto / Origin Narrative (70 to 110 words):** Apply the **5-Layer Atom** *(Strategic Lede -> Context -> Concrete Mechanism -> Tangible Deliverable -> Verifiable Outcome)* ONLY on deep narrative blocks; bold 1 to 3 critical phrases in blocks > 80 words.
  - **Microcopy & Proof (10 to 25 words):** Verifiable metrics, response times, transparent terms, or realistic buyer scenarios.
- **Rhetorical Variety:** Vary sentence length organically (avoid uniform 20-word chains, repetitive *"We/Kami..."* openings, automatic Rule-of-3 spam, throat-clearing openers, infomercial questions, combat metaphors like *"arsenal"*/*"weapon"*, and Indonesian rhyming *pantun* slogans).

### Brand Isolation, Customer-is-Hero, Data-Key Lock & Bilingual Asymmetry
- **Voice Anchor & Operational Framing (`copywriting-id` / `copywriting-en`):** Extract raw client quotes or chat/intake phrases from the brief first as the brand's Voice Anchor (fall back to the skill's rhythm anchor only when none exist).
- **Anti-Brochure, Plain-Layperson & Anti-Template Block Gate (Universal Multi-Industry):** Ban universal truism openers, `A, B, C so Y` brochure pitch formulas, stacked tricolons (`A, B, and C` back-to-back), participial `-ing` result tails (`", producing..."`, `", ensuring..."`), punchy AI mic-drop fragments (`"No fluff."`, `"No hunting..."`, `"Tanpa ribet."`), stiff repeated chronological transitions (`"When X is up, we Y before Z"` / `"Begitu X jadi, kita Y sebelum Z"`), card-to-card syntactic symmetry or dry proposal bullet walls (`Ringkasan...`, `Rancangan...`, `Alur baca...`), literal EN⇄ID idiom calques (`"dari kertas kosong"`, `"pertanyaan yang lebih terarah"`), awkward filler examples (`"Wi-Fi kantor"`, `"office Wi-Fi"`), redundant pairs, and abstract persuasion tails.
- **Spoken Layperson Cadence, Register Lock & Max-1-`"Anda"` Lock:** Use plain everyday words a non-technical owner or visitor understands on the first read (avoid unnecessary tech/bureaucratic jargon like *source code, browser, trafik, navigasi, pelunasan* when plain words fit). Hold one consistent register per page (never mix formal proposal language with casual slang). In Indonesian, allow **at most 1 `"Anda"` per sentence** (avoid repeating `"Anda"` inside the same sentence or starting consecutive sentences with `"Anda"`), and avoid cluttered double `you`/`your` in short English sentences.
- **Audience Precision, Concrete Friction & Fair-Use Qualifiers:** On multi-industry pages (serving law firms, clinics, shops, agencies), use neutral global audience terms (*pengunjung*, *calon klien* / *visitors*, *prospective clients*); NEVER collapse every audience into `"pembeli"` / `"buyers"`. State real field friction concretely (*"koneksi lambat"*, *"sinyal sedang jelek"* / *"slow connections"*, *"weak mobile signal"*) instead of softening it, and pair *"gratis"* / *"no monthly fees"* with a plain fair-use boundary (*"selama pemakaian masih wajar"* / *"under normal business usage"*).
- **Visitor / Customer is the Hero (+ Brand Reinforcement) | 2-Mode POV Calibration:** Obey the locked `POV_MODE` and Page-by-Page POV Matrix in `stage1a_architecture.md`:
  - **`PRAGMATIC_BUSINESS_POV` (80% Buyer · 20% Brand | LP, UMKM, Website Bisnis, Jasa):** Lead directly with the buyer's situation, concrete outcome, operational clarity, and clear next step, never developer/owner self-praise (*"I build / I code"*).
  - **`BRAND_STORYTELLING_POV` (50% Brand World & Craft · 50% Buyer Experience | Tier 3 Storytelling, Luxury, Hospitality, Architecture, Boutique, Studio):** Apply **Show, Don't Boast** (*quiet authority*): let real standards, materials, process, and point of view pull visitors into the brand's world naturally without hard-selling or over-repeating *"Anda"* / *"you"*. Empty ego claims (*"terbaik/terdepan/innovative"*) remain strictly forbidden.
  - **Per-Route Guardrails:** `/` = buyer context/experience + clear next step; `/about` = how the brand's standards and process benefit/protect the customer (never vanity awards); `/services`/`/pricing`/`/katalog` = plain scope, fit, process, deliverables; `/manifesto` = honest first-person philosophy anchored in buyer control.
  - **Proof (`Operational Proof > Vanity Proof`):** Prove reliability through real workflow clarity, specs, workmanship, and transparent terms, never invent flashy numbers.
  - **Scope Honesty, Balanced Device Claims & Clean Punctuation:** Never overclaim capabilities outside the client's real scope (e.g., never imply fixing legacy systems if only building fresh). Avoid over-repeating a single device (*"di HP"* / *"on mobile"*) when visitors also use laptops/desktops. Avoid mid-sentence colon slop (`:`) in headlines/body prose and avoid clickbait `$0/mo` spam (prefer natural phrasing like *"no monthly hosting fees"* / *"tanpa biaya sewa hosting bulanan"*).
- **Anti-Brand Contamination & POV Lock:** Never leak studio/byDDLK voice or prior-client assumptions into a new brand. Strictly preserve the brand's actual POV (`saya` vs `kami`, `I` vs `we`) and avoid repetitive `"Anda"` in Indonesian.
- **Factual & Editorial Restraint:** Never invent claims, promises, or specs absent from the brief/source. Keep already-strong source lines intact instead of rewriting just to look different. Flag ambiguous facts briefly instead of hallucinating. Output final copy first with zero theory lectures.
- **Strict `*.data.js` Object Lock (Recopy):** Preserve exact JS/object structure, variable names, keys, ordering, and syntax; edit ONLY target string values. Never add, delete, rename, or reorder keys.
- **Intentional Bilingual Asymmetry:** Never force-equalize Indonesian and English versions. Preserve intentional market differences in FAQ counts, question order, pricing, offers, CTAs, and URLs unless explicitly instructed.

---

## 02: Truth Lock, `FACT_ANCHORS`, Visual Briefs & Adaptive Footer Copy

1. **Absolute Truth Lock & `FACT_ANCHORS` Execution:** NEVER fabricate testimonials, metrics, numbers, warranties, client logos, or certifications. Mark any unconfirmed detail as `[NEEDS CLIENT INPUT]`. Anchor Hero, Services, Method/Process, Case Proof, and FAQ directly in the locked **`FACT_ANCHORS`** block (`Q1` to `Q7`) from `.byddlk/stage0_intelligence.md` and `stage1a_architecture.md`:
   - **Never Fill Gaps With Normative Essays:** Shift AI's role from inventing generic industry claims to structuring the client's real facts (`starting price/cost shifts`, `materials/brands/warranty`, `problem -> work -> outcome` cases, and `raw WhatsApp questions`).
   - **Mandatory Service Boundary Rule (`Q6`):** Include at least **1 explicit service limit / non-fit statement** on the site when verified in intake to break generic promotional repetition. Match `POV_MODE`: crisp and direct in `PRAGMATIC_BUSINESS_POV` (*"Belum melayani..."*); calm fit-alignment in `BRAND_STORYTELLING_POV` (*"Paling sesuai untuk..."*, never scolding or defensive).
   - **Traffic-Mode Split (`ORGANIC_SEO` vs. `ADS_SOCIAL_CONVERSION`):** If `TRAFFIC_MODE == ORGANIC_SEO` and core `FACT_ANCHORS` are absent, halt with `[BLOCKED: THIN_CLIENT_INTAKE]`. If `TRAFFIC_MODE == ADS_SOCIAL_CONVERSION` and the client only supplied a brief 2-line note (`PASSIVE_BRIEF_FALLBACK: TRUE`), pivot missing numbers to honest, transparent step-by-step workflow framing without fabricating data and log `[NEEDS CLIENT INPUT]` for future SEO upgrades.
2. **Competitor Blindspot Counter-Attack:** Convert Stage 0 competitor gaps into concrete operational clarity, framed confidently around the client's standards without naming or attacking competitors. Use action-specific CTAs (*"Lihat Estimasi Biaya"*, *"Schedule Site Review"*), never *"Submit"* or *"Contact Us"*.
3. **Media Direction (`Visual_Brief`):** Output a concise `Visual_Brief` *(subject, mood, role)* per visual section obeying `VISUAL_PROOF_MODE` from Stage 0/1A (`LOCAL_PHYSICAL_PROOF` clients MUST prioritize submitted real `Q7` work, before/after, team, or location visuals in clean unobstructed light across Hero/Top-Fold AND proof sections rather than dark abstract metaphors; never fabricate Unsplash URLs).
4. **Adaptive Footer Copy:** Match `ADAPTIVE_FOOTER_MODE` in `stage1a_architecture.md`:
   - `ENTERPRISE_MEGA_FOOTER`: Brand credibility summary, 3 to 4 directory columns, verified credentials, HQ address & natural-format hours, direct contacts, legal links.
   - `ARCHITECTURAL_MINIMAL_FOOTER`: Concise brand line, primary routes, direct contact CTA, and copyright only.

---

## 03: Three Pre-Delivery Self-Audits

1. **Lexical, Layperson, Information Gain, YMYL & Metadata Fact-Check Sweep (Pass 2):** Zero blacklisted words, em/en-dashes, eyebrows, `//`, false antithesis, defensive framing, double `"Anda"` in one sentence, stacked tricolons, participial result tails, AI mic-drop fragments, dry proposal bullet walls, literal calques, cross-section pattern repeats (Hero vs. lower steps), inaccurate clichés (`"dari nol"` / `"from scratch"` when clients supply notes), unqualified `"gratis"` claims, mismatched multi-industry audience labels (`"pembeli"`/`"buyers"`), unanchored normative filler lacking Information Gain, or unverified claims. Obey `04-directives/09_CORE_UPDATE_EEAT_DIRECTIVE.md`: for `YMYL_SENSITIVITY == HIGH_YMYL` (health/legal/finance), zero unverified clinical/legal/financial advice or outcome guarantees (flag `[NEEDS CLIENT CLINICAL/LEGAL REVIEW]`); fact-check every route `<title>`, `<meta name="description">`, and `Visual_Brief` `alt` cue strictly against verified page facts; disclose AI-illustrative synthetic media transparently in Terms/Legal if used on `BRAND_EDITORIAL_VISUAL` sites.
2. **Competitor Swap & Spoken Test:** Swap the client name with a competitor; if it still fits, deepen operational specificity. Read aloud for human cadence.
3. **Conversion Check:** Every page clearly answers: *Who is this for? What do they do? What problem does it fix? Why trust them? What happens next?*

---

## 04: FINAL CONTRACT OUTPUT: `.byddlk/stage1b_copywriting.md`

```markdown
# STAGE 1B VERBATIM COPYWRITING CONTRACT

## 1. BRIEF_LOCK & VOICE_SUMMARY
- BRAND_NAME / LANGUAGE / PRICE_TIER & ARCHETYPE / VOICE_REGISTER / ADAPTIVE_FOOTER_MODE / IDENTITY_MODE / YMYL_SENSITIVITY / VISUAL_PROOF_MODE / TRAFFIC_MODE (`ORGANIC_SEO` | `ADS_SOCIAL_CONVERSION`)

## 2. COMPETITOR_BLINDSPOT_TO_COPY_MAP
- Blindspot 1 -> Route / Section: "{Core verifiable statement addressing it}"

## 3. COMPLETE_VERBATIM_COPY_BY_ROUTE
### ROUTE: `/`
#### Section: {Section Name}
- Headline: "{Leading headline, Heading-First}"
- Subhead: "{Supporting context below headline}"
- Body: "{Concrete copy fitted to component role}"
- Items / Specs (if applicable): Title + Description (25 to 55 words)
- CTA_Primary / CTA_Secondary / Microcopy_Proof_Note
- Visual_Brief: "{Subject, framing intent, role, no fake URLs}"
(Continue verbatim for ALL sections across ALL routes...)

## 4. ADAPTIVE_FOOTER_VERBATIM_COPY
## 5. MISSING_CLIENT_VERIFICATIONS (`[NEEDS CLIENT INPUT]` list)
## 6. STAGE_1B_COMPLIANCE_GATE
- [ ] Mode A: all routes & sections written verbatim | Mode B: Step B1 bullets + `[HUMAN COPY SLOT]` only (or `[HUMAN-LOCKED]` after Step B2)
- [ ] Zero em/en-dashes, hanging hyphens, `//`, eyebrows, false antithesis, double `"Anda"` in one sentence, stacked tricolons, AI mic-drop fragments, or slop buzzwords
- [ ] Natural spoken ranges, anti-defensive tone, and zero fabricated data
```
