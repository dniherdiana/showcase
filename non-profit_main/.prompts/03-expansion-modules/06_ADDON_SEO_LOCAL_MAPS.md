# ADDON 06: LOCAL SEO & MAPS DOMINATOR (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)`
**Obey `GEMINI.md` first.**

## Positioning Principle
Local service businesses win through Google Business Profile consistency, accurate local schema, real customer reviews, and fast mobile pages, not spammy backlink packages.

## Anti-Doorway & Multi-Location Page Rules (WAJIB)
Tier 1/2 company sites have minimal Scaled Content risk; the penalty danger zone opens only when producing multiple city/district pages (`/layanan-[kota]`, `/[kecamatan]-...`). Obey these strict limits:
1. **Hard Ban on City-Swap Cloning:** NEVER generate multiple kecamatan/kota pages by cloning one HTML skeleton and swapping `{city}` / `{district}` names across identical sentences.
2. **Minimum Local Differentiation Dossier (Per Extra Location Page):** A dedicated location route may be created ONLY when backed by real client material unique to that area:
   - At least 1 verified local case study/completed job photo from that city/district (or distinct branch photo + unique physical address/hours).
   - Area-specific logistics or operational context (crew dispatch hub, travel surcharge/radius rule, local permit or condition notes, nearby verified landmarks).
   - Distinct local buyer questions actually asked by clients in that area.
3. **Safe Default When Unique Area Data Is Missing:** If a client serves 10 to 20 districts from one workshop/office without branch proof or distinct case studies per area, DO NOT create separate pages per district. Consolidate coverage cleanly into the schema `areaServed` array plus a single structured **"Coverage Areas & Completed Job Sites"** section on the main service page.

## Technical Execution Mandates
1. **JSON-LD `LocalBusiness` Schema:** Inject validated Schema.org JSON-LD into `<head>` via a dedicated `LocalSchema.astro` component (`name`, `address`, `geo`, `telephone`, `openingHoursSpecification`, `areaServed`, `priceRange`, `sameAs`) using strictly verified client data.
   - **Schema Deduplication Rule:** When paired with `01_ADDON_SEO_BASIC.md` or `02_ADDON_SEO_FULL.md`, merge `geo`, `areaServed`, `openingHoursSpecification`, and `priceRange` into the single `SEOHead.astro` / `src/utils/schema.ts` entity instead of emitting duplicate `LocalBusiness` JSON-LD scripts.
2. **N.A.P. Consistency Block:** Render exact Name, Address, and Phone matching the client's Google Business Profile inside the active Footer layout (with clickable `tel:` link).
3. **CWV-Safe Map Facade (NO Heavy Eager `<iframe>`):**
   - NEVER load a heavy Google Maps `<iframe>` eagerly on initial paint (destroys Lighthouse TBT/LCP).
   - Render a lightweight static map card or clean address preview with an explicit `"Open in Google Maps"` (`target="_blank" rel="noopener noreferrer"`) button, OR lazy-load the map iframe strictly on user click.
   - Weave verified service areas and nearby landmarks naturally into copy without keyword stuffing.
4. **Frictionless Review Trigger:** Build a clean, zero-slop review invitation block linking directly to the client's official Google Review URL (`rel="noopener noreferrer"`).

---

## Copy-Paste Execution Prompt (Standalone / Post-Build Upgrade)

```text
Load global skill: `google-seo-shield`.
Read ONLY: `GEMINI.md`, `.prompts/03-expansion-modules/06_ADDON_SEO_LOCAL_MAPS.md`, `src/layouts/Layout.astro`, `src/components/common/SEOHead.astro`, `src/utils/schema.ts` (if present), active Footer component, and Contact/Location section.

EXECUTE ADD-ON 06 (LOCAL SEO, N.A.P. SYNC & CWV-SAFE GOOGLE MAPS):
1. ZERO DUPLICATE SCHEMA LOCK: Merge verified `LocalBusiness` subtype (`GeoCoordinates`, `openingHoursSpecification`, `areaServed`, `priceRange`, `sameAs`) cleanly into the existing `SEOHead.astro` / `src/utils/schema.ts` entity — NEVER emit duplicate `LocalBusiness` JSON-LD scripts or invent unverified ratings/hours.
2. ANTI-DOORWAY LOCATION GUARD: NEVER clone city/district pages by swapping area names over identical copy. Only build dedicated area routes if a unique Local Differentiation Dossier exists per area; otherwise consolidate areas safely into `areaServed` + one structured coverage list on the main service page.
3. N.A.P., CWV-SAFE MAP FACADE & REVIEW LINK: Sync exact Name, Address, and Phone with the client's Google Business Profile in the active Footer (`tel:` clickable). Replace any eager Google Maps `<iframe>` with a lightweight static card / on-click lazy facade + `"Open in Google Maps"` link (`target="_blank" rel="noopener noreferrer"`), and add the direct verified Google Review invitation link.
4. VERIFICATION GATE: Run `pnpm run build` (0 errors, 0 warnings) and `node ~/.gemini/config/skills/google-seo-shield/scripts/audit-dist.mjs ./dist` confirming 0 errors and zero 4-gram duplication warnings.
```
