# STANDALONE PROMPT: V4.0 PURE CODE REFACTOR (ZERO VISUAL / ZERO COPY DRIFT)

**Model Allocation:** Default **`Gemini 4 Neon (medium)`** for mechanical cleanup (dead imports, `@theme` cleanup, JS bundle trimming); escalate to **`Codex / GPT-6`** for complex Svelte 5 Runes logic refactors or **`Gemini 4 Neon (high)`** for Astro island UI hydration fixes. Never use `xhigh` or `Hydrogen` for code edits.
**Scope:** Pure engineering cleanup and modernization aligned with `GEMINI.md` V4.0, strictly separated from visual redesign (`REDESIGN_v4.md`) and copywriting (`RECOPY_v4.md`).

---

## 1. Strict Non-Regression Locks (HARD BAN)

1. **Zero Visual Drift:** ZERO layout, typography, color, spacing, breakpoint, or motion changes across `1440px` desktop and `375px` mobile.
2. **Zero Copy Edits:** ZERO edits to user-facing copy strings in `*.data.js` (preserve all `[HUMAN-LOCKED]` copy verbatim; route copy edits to `RECOPY_v4.md`).
3. **Protected Motion & DOM Hooks:** ZERO deletion or renaming of Tier 3 GSAP `data-motion="..."` / `data-cursor="..."` hooks or DOM wrappers defined in `DESIGN.md` (`STORYTELLING_GSAP_v4.md`).
4. **Universal Mobile Scroll Law:** ZERO compromise to desktop-only Lenis (`window.innerWidth >= 768 && !isTouchDevice`), `375px` native browser scroll, or Bottom Dynamic Capsule (`#mobile-nav-container` with `pb-24 md:pb-0`).
5. **Engineering Discipline:** Never install/remove dependencies or delete unverified files without explicit permission. Apply Rule of Three before abstracting.

---

## 2. Allowed Engineering Cleanups (`10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`)

1. **Svelte 5 Runes & Frontend Optimization:** Replace any stray Svelte 4 syntax (`export let`, `$:`, `<slot />`, `on:event`) with pure Svelte 5 Runes (`$props()`, `$derived()`, `$state()`, `$state.raw()` for large read-only arrays, `{@render}`, `onevent`). Replace state-sync `$effect` with `$derived`, add missing keys on `{#each}` blocks, and ensure `AbortController` + teardown cleanup in `$effect` with zero top-level `window`/`document` reads (SSR parity).
2. **Client JS & Island Hydration Trim:** Convert non-interactive `.svelte` wrappers back to 0-JS `.astro` components, downgrade unnecessary `client:load` to `client:visible`/`client:idle`, upgrade desktop-only islands (e.g., Contextual Cursor) to `client:media="(hover: hover) and (pointer: fine)"` (0 KB on mobile), trim serialized props passed to `<astro-island>`, and pass static markup/images via `<slot />`.
3. **Tailwind CSS v4 Token Consolidation:** Consolidate hardcoded hex/arbitrary bracket values into centralized `@theme` tokens in `src/styles/global.css` and replace legacy v3 utilities (`bg-[var(...)]`, `/[0.xx]`, `bg-gradient-to-*`, `space-y-*`, `shadow-sm`, `outline-none`, `transition-all`). Strictly zero `tailwind.config.*`.
4. **Dead Code, Duplication & Security Hygiene:** Remove verified dead imports, unused CSS rules, leftover `console.log`/swallowed `catch {}`, orphan files (with permission), and duplicated logic (Rule of Three; centralize `src/utils/safeJsonLd.ts` & `src/utils/sanitizeUrl.ts` immediately) while preserving modular file ceilings (components <= 400 lines, pages <= 100 lines, helpers <= 50 lines) and enforcing `rel="noopener noreferrer"` on `target="_blank"`.

---

## 3. Ready-to-Copy Prompt (`Gemini 4 Neon medium`)

```text
Read `GEMINI.md`, `.prompts/04-directives/10_CODE_QUALITY_AND_SECURITY_DIRECTIVE.md`, `DESIGN.md` (if present), `package.json`, and `src/styles/global.css`.
TARGET SCOPE: [e.g., src/components/pricing/ or full src/]

EXECUTE PURE CODE REFACTOR (ZERO VISUAL CHANGE, ZERO COPY CHANGE):
1. NON-REGRESSION LOCKS:
   - Keep `1440px` desktop and `375px` mobile rendering pixel-identical.
   - Do NOT edit any copy strings in `*.data.js` (preserve all `[HUMAN-LOCKED]` copy verbatim).
   - Do NOT delete or rename Tier 3 GSAP `data-motion="..."` hooks or `DESIGN.md` DOM wrappers.
   - Preserve desktop-only Lenis, `375px` native scroll, and `#mobile-nav-container` (`pb-24 md:pb-0`).
2. APPLY ONLY VERIFIED CLEANUPS & ASTRO/SVELTE OPTIMIZATIONS:
   - Migrate stray Svelte 4 (`export let`, `$:`, `<slot />`, `on:event`) to Svelte 5 Runes (`$props()`, `$derived()`, `$state()`, `$state.raw()`, `{@render}`, `onevent`); replace state-sync `$effect` with `$derived`; key every `{#each}`; return cleanup/`AbortController` in `$effect`.
   - Convert non-interactive islands to `.astro`, downgrade `client:load` to `client:visible`/`client:idle` (`client:media` for desktop-only islands), and trim oversized serialized island props / pass static markup via `<slot />`.
   - Consolidate hardcoded hex/px brackets into Tailwind v4 `@theme` tokens (strictly zero `tailwind.config.*`).
   - Harden security hygiene (`safeJsonLd` escaping `<` -> `\u003c`, URL protocol allowlist, `rel="noopener noreferrer"` on `target="_blank"`, zero `eval`/`javascript:`/inline `on*=` in `.astro`) and remove verified dead imports, unused CSS, `console.log`, swallowed `catch {}`, and duplicated logic (Rule of Three).
3. MANDATORY VERIFICATION GATE & ACCOUNTABLE REPORT:
   - Run `pnpm exec astro check` (if configured in `package.json`), `pnpm run build` (MUST exit 0 with 0 errors and 0 warnings), and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors).
   - Run `rg` checks for Svelte 4/Tailwind v3/security regressions (`export let|\$:|on:[a-z]+=|client:load|tailwind\.config|eval\(|javascript:|console\.log\(`) and `git diff --stat` confirming `*.data.js` copy files have 0 unintended text edits.
   - Report modified files, rationale per change, actual command outputs, and any unresolved risks.
```

---

## 4. Mandatory Verification Gate

- `pnpm exec astro check` (when configured), `pnpm run build` (0 errors, 0 warnings), and `node ~/.gemini/config/plugins/byddlk-v4-guardrails/scripts/audit-code-security.mjs .` (0 errors) exit with code `0`.
- `git diff --stat` confirms `0` unintended edits to `*.data.js` copy files.
- `rg -n "export let|\$:|on:[a-z]+=|client:load|tailwind\.config|eval\(|new Function\(|javascript:|console\.log\(|set:html=\{JSON\.stringify\(" src/` returns `0` unintended matches.
