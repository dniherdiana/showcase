# STANDALONE PROMPT: V4.0 PURE JS / LOGIC REFACTOR (ZERO MARKUP · ZERO CSS · ZERO COPY DRIFT)

**Model Routing:**
- **`Gemini 4 Neon (medium)`:** Routine JS/TS script & helper refactoring (`LenisDesktop.js`, `GlobalObserver.js`, formatters, schema helpers, small utilities).
- **`Codex / GPT-6`:** Complex Svelte 5 Runes state (`$state`, `$derived`, `$effect`), calculator/filter logic, Google Sheets/API adapters, Cloudflare D1/R2 endpoints, & edge-case debugging.
- *Never use `Hydrogen` or `Argon` to edit JS/TS code.*

**Scope:** Refactoring JavaScript, TypeScript, API endpoints, dan `<script>` Svelte 5 Runes **tanpa menyentuh** struktur HTML `.astro`, kelas CSS/Tailwind, `global.css`, maupun teks user-facing di `*.data.js`. *(Untuk refactor total seluruh codebase termasuk Astro/Tailwind v4, gunakan [`REFACTOR_CODE_v4.md`](./REFACTOR_CODE_v4.md).)*

---

## 1. Strict Non-Regression Locks (HARD BAN)

1. **Zero Visual, Markup & CSS Touch:** Do NOT edit `.astro` template markup, CSS files (`src/styles/*.css`), Tailwind classes, or layout geometry.
2. **Zero Copy Touch:** Do NOT edit `*.data.js` user-facing copy strings (preserve all `[HUMAN-LOCKED]` strings verbatim).
3. **Motion & Hardware Locks:** Preserve Desktop-only Lenis (`window.innerWidth >= 768 && !isTouchDevice`), `(hover: hover) and (pointer: fine)` + runtime `window.matchMedia`, `prefers-reduced-motion: reduce`, zero `window.addEventListener("scroll", ...)` or reactive `window.scrollY`, and zero deletions/renames of Tier 3 GSAP `data-motion="..."` / `data-cursor="..."` hooks (`GsapMotion.ts`).
4. **Svelte 5 Runes & Immutability (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`):** Strictly use `$props()`, `$state()`, `$state.raw()` (for large read-only lists), `$derived()` (over `$effect` for computed values), `$effect()` with `AbortController`/teardown cleanup, zero legacy `export let`/`$:`/`on:*`, zero top-level `window`/`document` reads (SSR parity), and immutable state updates.
5. **Engineering Ceilings & Security:** Max `50` lines per helper function, max `4` nesting levels (use early returns), Rule of Three before abstracting (centralize `safeJsonLd.ts`/`sanitizeUrl.ts` immediately), `.trim()` + schema/allowlist validation + digits-only phone sanitization, URL protocol allowlist, parameterized D1 `.bind()`, zero swallowed `catch {}` or `console.log`, and zero secrets in `PUBLIC_*`.

---

## 2. Ready-to-Copy Prompt

```text
Load plugin skill: `logic-test` (if target scope contains pure business math, parsers, security helpers, or API handlers, verify with zero-dep `node --test` before & after refactoring).
Read `GEMINI.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, `package.json`, and ONLY the target JS/TS/Svelte `<script>` file(s) below.
TARGET SCOPE: [e.g., src/scripts/, src/utils/, src/pages/api/, or <script> inside src/components/islands/Calculator.svelte]

EXECUTE PURE JS / LOGIC REFACTOR (ZERO ASTRO MARKUP · ZERO CSS · ZERO COPY EDITS):
1. STRICT ISOLATION LOCKS:
   - Do NOT modify HTML/Astro markup, Tailwind classes, CSS files, or user-facing strings in `*.data.js`.
   - Preserve all Tier 3 `data-motion="..."` / `data-cursor="..."` DOM contracts, desktop-only Lenis (`window.innerWidth >= 768 && !isTouchDevice`), and `(hover: hover) and (pointer: fine)` + `matchMedia` guards.
   - Preserve exact public function exports, props, API payloads, and UI behavior unless fixing a proven bug.
2. APPLY ONLY VERIFIED JS/TS/LOGIC IMPROVEMENTS:
   - Split long functions (> 50 lines) into focused pure helpers; flatten deep nesting (<= 4 levels) via early returns; add explicit TS types where applicable.
   - Eliminate duplicated pure logic (Rule of Three) without inventing unnecessary wrapper layers; centralize `safeJsonLd` / `sanitizeUrl` immediately if used.
   - Replace stray Svelte 4 reactive syntax (`export let`, `$:`) with Svelte 5 Runes (`$props`, `$state`, `$state.raw`, `$derived` over state-sync `$effect`), ensure SSR parity (no top-level `window`), and return teardown cleanup + `AbortController` in `$effect`.
   - Harden input parsing (`.trim()`, allowlisted fields, digits-only phone sanitization, URL protocol allowlist, safe `JSON.parse`, `.bind()` on D1 queries) and remove verified dead JS imports, `console.log`, and swallowed `catch {}`.
3. MANDATORY VERIFICATION GATE & ACCOUNTABLE REPORT:
   - Run `node --check` on modified `.js`/`.mjs` files and `pnpm exec astro check` (if TypeScript is configured).
   - Run `git diff --name-only` (if Git is active) to confirm 0 `.css` and 0 `*.data.js` copy files were touched.
   - Run `pnpm run build` (0 errors, 0 warnings) and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors).
   - Report modified files, rationale per change, actual command outputs, and any unresolved risks.
```
