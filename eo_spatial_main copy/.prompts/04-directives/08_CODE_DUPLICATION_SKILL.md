---
name: code-duplication-elimination-astro-svelte
description: On-demand monorepo duplication-elimination protocol for Astro 5, Svelte 5 Islands, Tailwind CSS v4, and pnpm Workspaces.
version: 4.0.0
source_grounding: "Automate Away Duplicate Code: A Practical Guide (Augment Code)"
---

> SCOPE: ON-DEMAND MONOREPO ONLY (`pnpm-workspace.yaml`). DO NOT load during standard single-client Stage 3 or Stage 3.5A runs.

# Skill: Monorepo Code Duplication Elimination (Astro 5 + Svelte 5 + Tailwind v4 + pnpm)

**Obey `GEMINI.md` first.** Use this reference strictly for multi-app `pnpm` workspaces (`apps/*` + `packages/*`). Single-client projects use the lightweight Rule-of-Three gate in `04_STAGE_REFACTOR_AUDIT.md`.

---

## 1. pnpm Workspace Structure & Component Split

```yaml
# pnpm-workspace.yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

```text
├── apps/
│   ├── portfolio/          # Studio / Profile Site
│   └── catalog-app/        # UMKM Product Catalog
└── packages/
    ├── ui/                 # Shared Astro 5 & Svelte 5 components
    ├── config/             # Shared Tailwind v4 theme.css, ESLint & TS configs
    └── utils/              # Pure helpers (IDR formatter, WA link builder, input sanitizers)
```

- **Astro (`.astro`):** All 0-JS static shells, sections, SEO heads, cards, and footers (`packages/ui/astro/`).
- **Svelte 5 (`.svelte`):** Strictly stateful interactive islands (`packages/ui/svelte/`), using Runes (`$props`, `$state`, `$derived`, `{@render}`) ONLY.

---

## 2. Phase 1: Automated Detection Pipeline (`jscpd`)

Create `.jscpd.json` at monorepo root:
```json
{
  "threshold": 3,
  "minTokens": 40,
  "minLines": 5,
  "format": ["astro", "svelte", "typescript", "javascript", "css"],
  "mode": "mild",
  "ignore": ["**/node_modules/**", "**/.astro/**", "**/dist/**", "**/public/**", "**/*.d.ts"],
  "reporters": ["console", "json"],
  "output": "./.jscpd-report"
}
```

Run via `pnpm` (or on-demand with `pnpx`):
```bash
pnpm --recursive exec jscpd --config .jscpd.json
```

---

## 3. Phase 2: Pain Index Prioritization

$$\text{Pain Index} = \text{Duplicated Lines} \times \text{Git Commit Count (last 30 days)}$$

Prioritize extracting high-churn logic first (only when appearing 3+ times across apps):
- **Catalogs:** WhatsApp message/link builder (`https://wa.me/...` with `.trim()` & digits-only phone sanitization), `formatIDR(amount)`, category/search filter state.
- **Shared Core:** `SEOHead.astro`, `Navbar.astro` (Bottom Dynamic Capsule `#mobile-nav-container`), `AppModal.astro`, `Button.astro`.

---

## 4. Phase 3: V4.0 Zero-Bloat Refactoring Patterns (Tailwind v4 + Svelte 5 Runes)

### A. Shared Tailwind v4 `@theme` & Zero-Dependency TypeScript Variant Maps
Share CSS-first design tokens via `packages/config/theme.css` (`@import "tailwindcss";` + `@theme {}`). Do NOT install `cva`, `clsx`, or `tailwind-merge` for static Astro UI; use plain TypeScript record maps referencing `@theme` tokens (0 KB client JS):

```typescript
// packages/ui/utils/button-variants.ts
export type ButtonIntent = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'btn-thunk inline-flex min-h-12 items-center justify-center font-medium rounded-button transition-colors duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-(--color-brand-accent) focus-visible:ring-offset-2';

const INTENTS: Record<ButtonIntent, string> = {
  primary: 'bg-(--color-brand-accent) text-(--color-brand-accent-text)',
  secondary:
    'border border-(--color-border-subtle) bg-(--color-surface-panel) text-(--color-ink-primary) hover:bg-(--color-surface-hover)',
  ghost: 'text-(--color-ink-primary) hover:bg-(--color-surface-hover)',
};

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function getButtonClasses(
  intent: ButtonIntent = 'primary',
  size: ButtonSize = 'md',
  extra = ''
): string {
  return [BASE, INTENTS[intent], SIZES[size], extra].filter(Boolean).join(' ');
}
```

### B. Svelte 5 Runes Island Pattern (`WhatsAppButton.svelte`)
```svelte
<script lang="ts">
  import { createWhatsAppLink } from '@workspace/utils/whatsapp';
  import type { Snippet } from 'svelte';

  interface Props {
    phoneNumber: string;
    productName: string;
    price: number;
    variant?: string;
    children?: Snippet;
  }

  let { phoneNumber, productName, price, variant = '', children }: Props = $props();

  let waLink = $derived(
    createWhatsAppLink({
      phoneNumber: phoneNumber.replace(/[^0-9]/g, ''),
      productName: productName.trim(),
      price,
      variant: variant.trim(),
    })
  );
</script>

<a
  href={waLink}
  target="_blank"
  rel="noopener noreferrer"
  class="btn-thunk inline-flex min-h-12 items-center px-6 rounded-button bg-(--color-brand-accent) text-(--color-brand-accent-text) transition-colors duration-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-(--color-brand-accent)"
>
  {#if children}
    {@render children?.()}
  {:else}
    Pesan via WhatsApp
  {/if}
</a>
```

### C. Shared Astro SEO Component (`packages/ui/astro/SEOHead.astro`)
```astro
---
interface Props {
  title: string;
  description: string;
  canonicalURL?: URL | string;
}

const { title, description, canonicalURL = Astro.url } = Astro.props;
---
<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />
```

---

## 5. Phase 4: CI Quality Gate (`.github/workflows/duplication-gate.yml`)

```yaml
name: Duplication Quality Gate

on:
  pull_request:
    branches: [main]

jobs:
  jscpd-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile --silent
      - run: pnpm dup:check
```
