# STANDALONE PROMPT: V4.0 CARE PLAN & QUICK CONTENT UPDATE

**Model Routing:**
- **`Gemini 4 Neon (medium)`:** Routine updates (swap verified `<Image />` assets from `_assets_client/`, update prices/hours/promo/contact links, add 1 catalog item or FAQ row in `*.data.js`).
- **`Codex / GPT-6`:** Only if the client requests brand-new multi-paragraph copy or new bilingual ID/EN sections (applying `copywriting-id` / `copywriting-en` in separate passes).

**Scope:** Eksekusi cepat untuk tiket **Care Plan Bulanan** atau **Tiket Update Konten (`quick_update`)** dari WhatsApp/Client Portal tanpa merusak layout `DESIGN.md`, token `@theme`, atau bagian halaman lain.

---

## 1. Ready-to-Copy Prompt (`Gemini 4 Neon medium`)

```text
Load global skills: `copywriting-id` (for ID) or `copywriting-en` (for EN).
Read ONLY: `GEMINI.md`, `DESIGN.md` (if present), the target `*.data.js` and sibling `.astro`/`.svelte` component(s), and the client's update request.

CLIENT UPDATE REQUEST:
- Target Page / Section: [e.g., Menu Katalog / Jam Operasional / Promo Hero / Tambah Foto Galeri]
- Exact Client Materials: [Paste text/price/hours update or local asset path in `src/assets/images/`]

EXECUTE CARE PLAN / QUICK UPDATE (SURGICAL · ZERO LAYOUT DRIFT):
1. STRICT NON-REGRESSION & `[HUMAN-LOCKED]` PROTECTION:
   - Update ONLY the requested data fields, image imports, or target items. Leave all unrelated sections, `[HUMAN-LOCKED]` copy, `global.css` tokens, Navbar, Footer, and motion behavior untouched.
   - Preserve exact JS/object keys in `*.data.js`; never strip existing operational proof or swap real client assets for placeholder URLs.
2. MEDIA & ANTI-SLOP COMPLIANCE:
   - New images MUST live in `src/assets/images/` and be statically imported via Astro `<Image />` (never raw `<img>` or string paths inside `.data.js`; never obscure `LOCAL_PHYSICAL_PROOF` photos with dark scrims).
   - New or edited text MUST obey Heading-First (zero eyebrows), zero em/en-dashes (`—`/`–`), natural spoken number ranges, max 1 `"Anda"` per Indonesian sentence, zero false antithesis (`bukan sekadar`), and zero AI slop words.
   - Verify any updated WhatsApp/phone/URL inputs use digits-only sanitization and `rel="noopener noreferrer"`.
3. VERIFICATION GATE:
   - Run `rg -nP '[\x{2014}\x{2013}]' src/` and `rg -n "<img\b" src/` (confirm 0 unintended matches).
   - Run `pnpm run build` until 0 errors and 0 warnings.
   - Report exact files modified and summarize what changed for Client Portal Care Report notes.
```
