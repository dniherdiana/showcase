//03_ADDON_CMS_BLOG.md
Stage 6: Headless CMS & Content Collections Integration (Premium Add-on)

Lifecycle Position:
Dispatched as an Add-on when the client commissions "Articles / Insights / Blog", a "Dynamic Portfolio", or self-service content publishing.

================================================================================
I. AI OPERATIONAL DIRECTIVES
================================================================================

Transform the static multi-page architecture into a dynamic, content-driven system using native Content Collections.

STEP 1: CONTENT INFRASTRUCTURE & ZOD SCHEMA
1. Create directory `src/content/[content-type]/` (e.g., `blog`, `portfolio`, or `case-studies`).
2. Create `src/content/config.ts` defining a strict Zod schema (`defineCollection`) tailored to the client's industry (e.g., for Architecture: `year`, `location`, `materials`, `sqft`).
3. Seed a minimum of 3 rich markdown/MDX files to validate live rendering.

STEP 2: DYNAMIC ROUTING & ARCHIVES
1. Create the index list route: `src/pages/[content-type]/index.*` calling `getCollection()`. Render items in a differentiated bento or editorial grid matching the Stage 2 Design DNA.
2. Create the dynamic detail route: `src/pages/[content-type]/[...slug].*` utilizing dynamic parameters or static paths.

STEP 3: TYPOGRAPHIC PROSE POLISH
Equip the content detail template with typographic styling (e.g., `@tailwindcss/typography` or custom prose tokens) to guarantee articles render with readable measure, elegant leading, and brand-aligned hierarchy.

================================================================================
II. OUTPUT CONTRACT
================================================================================
AI must verify:
1. "Content Collection Configured: [Collection Name]"
2. "Strict Zod Schema Validated: Yes"
3. "Dynamic Routes Operational: `/[content-type]/[slug]`"
