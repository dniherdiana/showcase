# STANDALONE PROMPT: V4.0 RECOPYWRITING (EXISTING / LEGACY PROJECTS)
**Model Routing:** `Codex / GPT-6` *(Primary Copywriting)* · `Gemini 4 Neon (high)` *(Fallback in `gemini-cli`)* · `Gemini 4 Neon (medium)` *(Mechanical `rg` / `build` cleanup)*
**Scope:** Merombak copywriting proyek lama secara langsung (*in-place*) agar 100% setara standar V4.0 tanpa perlu file Stage 0 / 1A / 1B.

### V4.0 Guardrails: `[HUMAN-LOCKED]`, Tier/Anti-Slop, Logo-Swap & Stack Locks
- **`[HUMAN-LOCKED]` & 2-Pass Separate ID/EN:** Never paraphrase or rewrite any string or section marked `[HUMAN-LOCKED]` in `*.data.js` unless explicitly unlocked. Draft and audit ID (`copywriting-id`) and EN (`copywriting-en`) in **2 separate passes** without literal translation.
- **Logo-Swap & Tier/Stack Hook (`02_STAGE_DESIGN_DNA.md` & `GEMINI.md`):** Never remove concrete client operational details just to make cards look symmetrical. Preserve Tier H1 scale (`T1` `38px to 52px` zero magnetic cursor, `T2` `48px to 68px` + desktop GPU micro-craft, `T3` expressive display + `TIER_3_MOTION_CONTRACT`), ban eyebrows/pill badges/ping dots/glow blobs/mobile hamburger menus/Hero LCP preloader delays, and keep Astro 5, Svelte 5 Runes, Tailwind v4 `@theme` (zero `tailwind.config.*`), desktop-only Lenis, `375px` native scroll, and `pb-24 md:pb-0` Bottom Dynamic Capsule clearance intact when editing `.astro` files.

### Brand Isolation, Data-Key Lock & Bilingual Asymmetry
- **Voice Anchor & Operational Framing (`copywriting-id` / `copywriting-en`):** Extract raw client quotes or authentic spoken phrases from the brief/existing copy first as the brand's Voice Anchor before rewriting.
- **Anti-Brochure, Plain-Layperson & Anti-Template Block Gate (Universal Multi-Industry):** Ban universal truism openers, `A, B, C so Y` brochure formulas, stacked tricolons, participial `-ing` result tails (`", producing..."`, `", ensuring..."`), punchy AI mic-drop fragments (`"No fluff."`, `"No hunting..."`, `"Tanpa ribet."`), stiff chronological transition templates, card-to-card symmetry or dry proposal bullet walls, literal EN⇄ID calques, awkward filler examples (`"Wi-Fi kantor"` / `"office Wi-Fi"`), redundant pairs, and abstract persuasion tails. Use plain everyday words a non-technical reader grasps immediately, hold one consistent register per page, keep multi-industry audience terms neutral (*pengunjung* / *visitors* instead of collapsing law firms/clinics into *"pembeli"* / *"buyers"*), state real friction plainly (*"koneksi lambat"*, *"sinyal sedang jelek"* / *"slow connections"*), pair *"gratis"* / *"no monthly fees"* with a fair-use boundary, and deduplicate repeated sentence patterns across sections (e.g., Hero vs. lower workflow steps) and inaccurate clichés (*"dari nol"* / *"from scratch"* when clients supply notes).
- **Anti-Overpolish & `*.data.js` Key Lock:** NEVER "polish" natural human phrasing back into symmetrical AI brochure prose while keeping 100% of `*.data.js` object keys, variable names, ordering, and syntax intact.
- **Anti-Brand Contamination & POV Lock:** Never leak studio/byDDLK voice or prior-client assumptions into a new brand. Strictly preserve the client's actual POV (`saya` vs `kami`, `I` vs `we`), keep the client's customer as the hero, enforce **max 1 `"Anda"` per Indonesian sentence**, and avoid cluttered double `you`/`your` in short EN sentences.
- **Factual & Editorial Restraint:** Never invent claims, promises, or specs absent from the brief/source. Keep already-strong source lines intact instead of rewriting just to look different. Flag ambiguous facts briefly instead of hallucinating. Output final copy first with zero theory lectures.
- **Strict `*.data.js` Object Lock (Recopy):** Preserve exact JS/object structure, variable names, keys, ordering, and syntax; edit ONLY target string values. Never add, delete, rename, or reorder keys.
- **Intentional Bilingual Asymmetry:** Never force-equalize Indonesian and English versions. Preserve intentional market differences in FAQ counts, question order, pricing, offers, CTAs, and URLs unless explicitly instructed.

---

## 📌 OPSI A: FULL SITE RECOPYWRITING (Satu Proyek Penuh)

```text
Load global skills: `copywriting-en` and `copywriting-id`.
Read `GEMINI.md` (if present in root).

TARGET SCOPE: Seluruh folder src/ , data.js
TARGET LANGUAGE: Bilingual ID & EN
CLIENT PRICE TIER:

PHASE 1: SILENT CONTENT AUDIT (READ EXISTING SITE FIRST):
1. Scan `src/**/*.data.js` and `src/pages/**/*.astro` + `src/components/**/*.astro` in the target scope.
2. Automatically extract the client's real facts: Brand Name, Industry, POV (`saya`/`kami`, `I`/`we`), Products/Services, Real Prices/Specs, Operating Hours, Locations, and Verified Proof.
3. STRICT TRUTH LOCK: Never invent testimonials, numbers, awards, client logos, or certifications absent from the current site. Flag missing critical proof with `[NEEDS CLIENT INPUT]`.

PHASE 2: DIRECT IN-PLACE RECOPYWRITING (V4.0 STANDARD):
Rewrite ONLY unlocked target string values in-place (preserving `[HUMAN-LOCKED]` copy verbatim, exact JS/object structure, variable names, keys, ordering, HTML tags, and props):
1. 2-PASS SEPARATE ID/EN & BILINGUAL ASYMMETRY: Run ID (`copywriting-id`) and EN (`copywriting-en`) in separate passes from verified facts (never translate sentence-by-sentence). Never force-equalize ID and EN FAQ counts, question order, pricing, offers, CTAs, or URLs unless instructed.
2. CUSTOMER-IS-HERO POV, BRAND ISOLATION & PLAIN LAYPERSON CADENCE: Frame every route around the visitor's real questions, clarity, and reassurance (Home = visitor outcome; About = operational trust that benefits visitors; Pricing/Services = clear decision terms; Manifesto = honest principles anchored in client control). Never leak studio/prior-client voice; preserve the client's own POV (`saya`/`kami`, `I`/`we`), keep multi-industry audience terms neutral (`pengunjung`/`visitors` rather than collapsing non-retail clients into `"pembeli"`/`"buyers"`), balance phone + computer mentions naturally, state real friction plainly (`koneksi lambat`/`sinyal sedang jelek`, `slow connections`/`weak mobile signal`), pair `"gratis"`/`"no monthly fees"` with fair-use boundaries, never overclaim outside real scope, enforce MAX 1 "Anda" per Indonesian sentence (zero double "Anda" in one sentence), and avoid cluttered double "you"/"your" in short EN sentences. Use plain everyday words non-technical readers grasp on the first read (hold one consistent register; zero bureaucratic proposal bullet walls, unnecessary tech jargon, literal calques, or odd fillers like `"Wi-Fi kantor"`/`"office Wi-Fi"`). Run a Pass-2 spoken & cross-section deduplication check (no repeated Hero vs. lower-step templates, no inaccurate `"dari nol"`/`"from scratch"` clichés, ZERO stacked tricolons, ZERO participial `-ing` result tails, ZERO AI mic-drop fragments, ZERO stiff chronological templates). Keep already-strong lines intact; sound calm, clear, plain-spoken, and low-pressure.
3. ZERO AI SLOP & PUNCTUATION GATE:
   - HEADING-FIRST: Remove decorative eyebrows/pills/category labels positioned above `<h1>`, `<h2>`, `<h3>` (move necessary context into the subhead below).
   - ZERO em-dashes, en-dashes, hanging hyphens (` - `), literal `//`, mid-sentence colon slop (`:`), or clickbait `$0/mo` spam (prefer natural *"no monthly hosting fees"*).
   - NATURAL NUMBER RANGES: Spell ranges naturally ("15 hingga 20 menu", "Senin hingga Sabtu pukul 09.00 sampai 18.00 WIB", "7 to 10 days").
   - ZERO false antithesis crutches ("Bukan sekadar X, tapi/melainkan Y", "Tidak hanya X, melainkan Y", "Not just X, but Y"). State concrete facts directly.
   - ZERO blacklisted slop words (ID: solusi, terdepan, mutakhir, inovatif, komprehensif, mulus, memberdayakan, terbaik, unggulan, riil, terkunci, sejak awal/di awal berulang; EN: seamless, comprehensive, innovative, cutting-edge, empower, elevate, transformative, bespoke, from day one).
   - ANTI-DEFENSIVE FRAMING: Replace defensive phrasing ("tanpa biaya tersembunyi", "no hidden fees", "bukan sekadar sales") with confident positive clarity ("rincian biaya tertulis sebelum pengerjaan", "written itemized pricing before you confirm").
4. FIT LENGTH TO COMPONENT: Keep cards scannable (25 to 55 words); reserve deeper blocks (70 to 110 words) only for core narratives. Apply the 3-Part Operational Cadence selectively on Hero/primary Value Prop only.
5. CONTEXT-AWARE CTAs & SINGLE OUTPUT: Replace cold "Submit", "Contact Us", or "Learn More" with clear next-step actions. Edit files directly with final copy first and zero theory lectures.

PHASE 3: MECHANICAL VERIFICATION:
Run `rg` / script checks across `src/` to verify:
- 0 em/en-dashes (`rg -nP '[\x{2014}\x{2013}]' src/`)
- 0 false antithesis patterns (`rg -in "bukan sekadar|tidak hanya.*melainkan|not just.*but" src/`)
- 0 sentences with repeated `"Anda"` (`2+` occurrences inside one Indonesian sentence, excluding intentional parallel brand mottos)
- 0 broken imports or syntax errors (`pnpm run build` exits 0).
```

---

## 📌 OPSI B: TARGETED SECTION RECOPY (1 to 2 File Saja, Cepat)

```text
Load global skills: `copywriting-en` and `copywriting-id`.
TARGET FILE(S): [Sebutkan path file, misal: src/components/homePage/Hero.astro]
LANGUAGE: [ID / EN / Bilingual]

Rewrite ONLY target user-facing string values inside the file(s) directly in-place:
- Preserve exact JS/object keys, ordering, HTML tags, classes, component props, and client POV (`saya`/`kami`, `I`/`we`). Apply Customer-is-Hero framing, plain layperson language with one consistent register (zero dry proposal bullet walls, unnecessary tech jargon, literal calques, or odd fillers), neutral multi-industry audience terms (never blanket `"pembeli"`/`"buyers"`), concrete friction + fair-use qualifiers on `"gratis"`/`"no monthly fees"`, balanced phone + computer context, max 1 `"Anda"` per Indonesian sentence, zero stacked tricolons / participial result tails / AI mic-drop fragments / cross-section sentence repeats / inaccurate `"dari nol"` clichés, and strict scope honesty. Keep already-strong lines intact.
- Apply Heading-First (remove eyebrow above heading if present), zero em/en-dashes, zero mid-sentence colon slop, natural spoken number ranges, zero false antithesis, positive anti-defensive tone, and concrete industry facts.
- Preserve intentional ID vs EN market differences; never invent metrics or claims. Output 1 definitive edit directly into the file with zero theory lectures.
```

---

## 📚 Multi-Industry Operational Lexicon (Reference)

| Industry | Concrete Lexicon (Use) | AI Slop (Ban) |
| :--- | :--- | :--- |
| **Medical & Clinic** | Sterilization autoclave (EN 13060), 3D intraoral scan, differential diagnosis, licensed specialist, written treatment plan | *"Wholehearted service"*, *"magic touch"*, *"dream smile"* |
| **Architecture & Interior** | Cross-ventilation orientation, passive daylighting, itemized BOQ per m², local climate materials, site supervision visits | *"Dream home"*, *"stunning masterpiece"*, *"vision to reality"* |
| **Industrial B2B & Machinery** | Load tolerance (tonnage), hydraulic cycles, EN 10204 3.1 steel cert, 24-hour spare-part dispatch SLA | *"Leading solutions"*, *"limitless performance"*, *"trusted partner"* |
| **Artisanal F&B & Coffee** | Roast date, varietal, elevation (masl), direct-trade cooperative, natural post-harvest, degassing valve | *"Unparalleled deliciousness"*, *"brewed with love"* |
| **Legal & Advisory** | Due diligence, regulatory filings, shareholder clauses, jurisdiction compliance, partner counsel | *"Best legal solutions"*, *"defending to the last drop"* |
| **Software & Web Engineering** | Sub-second load time, static Astro output, AES-256 encryption, 99.9% uptime, API latency | *"Digital revolution"*, *"next-level cutting-edge tech"* |
