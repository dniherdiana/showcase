# UI PATTERN 04: PURE CSS STICKY CASE STUDY SPLIT (V4.0)

- **Allowed Tiers:** `Tier 2 (Bisnis)` · `Tier 3 (Bisnis + Storytelling)`
- **Forbidden In:** `Tier 1 (UMKM)`
- **Motion Stack:** Native CSS `lg:sticky` (Zero JS required; compatible with Tier 3 Protected GSAP reveals on media frames)
- **Obey `GEMINI.md` first.**

## 1. Compliance Rules Applied
- **Heading-First:** `<h2>` leads the sticky thesis column directly (zero eyebrow above heading).
- **Zero Decorative Numbering:** Uses `lucide-astro` icons instead of `01.`, `02.`, `03.` labels.
- **Pure Tailwind v4 & Astro `<Image />`:** Uses `flex flex-col gap-*` (no `space-y-*`), native `aspect-16/10` / `aspect-video` / `aspect-square`, static `<Image />` imports, and hover transform on the framing container (never directly on raw `<img>`).

## 2. Astro 5 + Tailwind v4 Structure
```astro
---
/* byDDLK V4 Pattern | Sticky Case Study Split | Tier 2/3 */
import { Image } from "astro:assets";
import { Compass, Layers, TrendingUp, ArrowRight } from "lucide-astro";
import heroMedia from "../../assets/images/case-hero.webp";
import detailMediaA from "../../assets/images/case-detail-1.webp";
import detailMediaB from "../../assets/images/case-detail-2.webp";
import closingMedia from "../../assets/images/case-closing.webp";
import { caseStudyData } from "./CaseStudySplit.data.js";
---

<section class="section-wrapper border-t border-border-subtle bg-surface-ground text-ink-primary">
  <div class="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
    <div class="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">

      <!-- LEFT COLUMN: Sticky Thesis (Heading-First, zero eyebrows) -->
      <div class="flex flex-col gap-8 lg:col-span-5 lg:sticky lg:top-28">
        <div class="flex flex-col gap-3">
          <h2 class="section-headline font-semibold text-ink-primary">
            {caseStudyData.title}
          </h2>
          <p class="max-w-prose text-ink-muted leading-relaxed">
            {caseStudyData.summary}
          </p>
        </div>

        <dl class="flex flex-col gap-6 border-t border-border-subtle pt-6">
          <div class="flex flex-col gap-1.5">
            <dt class="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-primary">
              <Compass class="h-4 w-4 text-brand-accent"/>
              {caseStudyData.challengeLabel}
            </dt>
            <dd class="max-w-prose text-sm md:text-base text-ink-muted leading-relaxed">
              {caseStudyData.challengeText}
            </dd>
          </div>

          <div class="flex flex-col gap-1.5">
            <dt class="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-primary">
              <Layers class="h-4 w-4 text-brand-accent"/>
              {caseStudyData.executionLabel}
            </dt>
            <dd class="max-w-prose text-sm md:text-base text-ink-muted leading-relaxed">
              {caseStudyData.executionText}
            </dd>
          </div>

          <div class="flex flex-col gap-1.5">
            <dt class="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-primary">
              <TrendingUp class="h-4 w-4 text-brand-accent"/>
              {caseStudyData.impactLabel}
            </dt>
            <dd class="font-display text-xl md:text-2xl font-semibold text-ink-primary tabular-nums">
              {caseStudyData.impactMetric}
            </dd>
          </div>
        </dl>

        <div>
          <a
            href={caseStudyData.ctaHref}
            class="btn-thunk inline-flex min-h-12 items-center gap-2 rounded-button border border-border-subtle px-6 font-medium text-ink-primary hover:border-brand-accent"
          >
            <span>{caseStudyData.ctaLabel}</span>
            <ArrowRight class="h-4 w-4 text-brand-accent"/>
          </a>
        </div>
      </div>

      <!-- RIGHT COLUMN: Scrolling Visual Proof (Static Astro <Image/>) -->
      <div class="flex flex-col gap-8 lg:col-span-7">
        <figure class="group overflow-hidden rounded-card border border-border-subtle bg-surface-panel ring-1 ring-white/10">
          <div class="aspect-16/10 w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-103">
            <Image alt="{caseStudyData.heroAlt}" class="h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 58vw" src="{heroMedia}"/>
          </div>
        </figure>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <figure class="overflow-hidden rounded-card border border-border-subtle bg-surface-panel">
            <Image alt="{caseStudyData.detailAltA}" class="aspect-video sm:aspect-square h-full w-full object-cover" sizes="(max-width: 640px) 100vw, 28vw" src="{detailMediaA}"/>
          </figure>
          <figure class="overflow-hidden rounded-card border border-border-subtle bg-surface-panel">
            <Image alt="{caseStudyData.detailAltB}" class="aspect-video sm:aspect-square h-full w-full object-cover" sizes="(max-width: 640px) 100vw, 28vw" src="{detailMediaB}"/>
          </figure>
        </div>

        <figure class="overflow-hidden rounded-card border border-border-subtle bg-surface-panel">
          <Image alt="{caseStudyData.closingAlt}" class="aspect-video h-full w-full object-cover" sizes="(max-width: 1024px) 100vw, 58vw" src="{closingMedia}"/>
        </figure>
      </div>

    </div>
  </div>
</section>
```

## 3. Hard Layout Rules
- `items-start` on the grid is mandatory so `lg:sticky lg:top-28` can travel the full height of the right column.
- Never place `overflow-hidden` or `overflow-clip` on the outer `<section>` or grid wrapper.
