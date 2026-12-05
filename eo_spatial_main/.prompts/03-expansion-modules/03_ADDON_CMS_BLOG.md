# ADDON 03 | ASTRO 5 CONTENT COLLECTIONS & BLOG ENGINE (V4.0)

**Calibrated Models:**
- **Schema, Routing & Astro/Tailwind UI Templates:** `Gemini 4 Neon (medium)` (or `Neon high` for complex editorial layouts)
- **Seed E-E-A-T Articles:** `Codex / GPT-6` *(Primary, 2-pass separate ID/EN; fallback `Gemini 4 Neon (high)` applying global skills `copywriting-en` / `copywriting-id`)*

**Obey `GEMINI.md` first.**

## AI Operational Directives
1. **Astro 5 Content Layer (`src/content.config.ts`):**
   - Create `src/content/[collection]/` (e.g., `blog`, `case-studies`, `monographs`).
   - Define `src/content.config.ts` at `src/` root (NEVER legacy `src/content/config.ts`) using `defineCollection`, `glob()` from `astro/loaders`, and a strict `zod` schema tailored to the client's industry (`title`, `description`, `publishDate`, `updatedDate`, `author`, `coverImage`, `tags`, `relatedServices`).
   - Seed 3 authoritative Markdown/MDX entries obeying `09_CORE_UPDATE_EEAT_DIRECTIVE.md` (zero-slop rules, zero fabricated stats, `IDENTITY_MODE` author attribution — verified business entity or real named practitioner, NEVER `"Admin"`/`"AI Team"`/fake person — YMYL review gate if health/legal/finance, and at least 1 real client field insight, pricing factor, or case detail per entry). Wire `publishDate`, `updatedDate`, `coverImage`, and `author` directly into `Article`/`BlogPosting` JSON-LD.
2. **Dynamic Routes & Typography:**
   - Create `src/pages/[collection]/index.astro` calling `getCollection()` with a layout grid matching `DESIGN.md`.
   - Create `src/pages/[collection]/[...id].astro` using `getStaticPaths()` and Astro 5's `render(entry)`.
   - Load `@plugin "@tailwindcss/typography";` in `src/styles/global.css` and constrain article measure with `max-w-prose`.
3. **Output Verification:** Confirm `src/content.config.ts` compiles cleanly via `pnpm run build` with 0 warnings.
