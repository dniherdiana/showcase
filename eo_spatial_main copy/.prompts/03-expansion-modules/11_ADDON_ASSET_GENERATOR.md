# ADDON 11 — BESPOKE ART DIRECTION & DIAGRAM GENERATOR (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (high)` *(prompts & visual direction)*
**Obey `GEMINI.md` first.**

## Boundary Guard: No Fake Local Proof (`LOCAL_PHYSICAL_PROOF` Rule)
Replace generic stock photos and clichés ONLY where conceptual, editorial, or schematic visuals fit the brand (`BRAND_EDITORIAL_VISUAL`).
- **STRICT PROHIBITION FOR LOCAL TRADES & PHYSICAL SERVICES:** NEVER generate photorealistic AI images pretending to be a contractor's finished renovation, a clinic's interior/equipment, an auto workshop, plated catering food, or fake staff/customer portraits. Visitors spot synthetic local proof immediately and bounce.
- If a local physical business has not submitted real photography yet, keep the slot explicitly marked `[WAITING CLIENT REAL PHOTO: brief]` in `IMAGE_BRIEFS` and reserve generated visuals strictly for neutral workflow schematics/diagrams below.

## Execution Rules
Replace generic stock photos and clichés (NEVER generate "corporate Memphis" flat cartoons or hallucinated Unsplash URLs) with cohesive, preset-harmonized visuals:

1. **Technical & Workflow Diagrams (Architectural / Excalidraw-Clean):**
   - For workflows, system flows, or process charts, prefer either clean inline semantic SVG diagrams using CSS theme variables (`var(--text-main)`, `var(--accent-brand)`) OR generate a targeted prompt:
     `"Minimalist architectural schematic diagram explaining [Concept]. Crisp 1px hairline strokes, Swiss grid clarity, background [Surface Hex], accent [Accent Hex], zero clutter, zero embedded unreadable text."`
2. **Editorial & Atmospheric Media Prompts:**
   - Formula: `"Editorial photography / tactile architectural render of [Subject], [35mm / macro / wide] framing, [natural overcast / chiaroscuro / studio] lighting, palette harmonized with [Preset Colors], aspect ratio [16:9 / 4:3], zero stock-photo smiles, zero text overlays."`
3. **Strict Astro `<Image />` Integration (`src/assets/images/`):**
   - Output all ready-to-generate prompts in `.byddlk/asset_prompts.md` mapped to exact target filenames (e.g., `src/assets/images/hero-main.webp`).
   - Once assets are saved into `src/assets/images/`, wire them strictly via static ES imports and `<Image />` in `.astro` files — NEVER inject raw unverified string paths like `/assets/pending-visual.png`.
