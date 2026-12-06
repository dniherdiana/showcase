<script lang="ts">
  import { flip } from "svelte/animate";

  export interface ProgramItem {
    id: number;
    category: string;
    categoryLabel: string;
    title: string;
    description: string;
    impact: string;
    location: string;
    status: string;
    imageSrc: string;
    imageAlt: string;
    beneficiaries: string;
  }

  interface CategoryOption {
    id: string;
    label: string;
  }

  interface Props {
    initialCategory?: string;
    programs: ProgramItem[];
    categories: CategoryOption[];
  }

  let {
    initialCategory = "all",
    programs,
    categories,
  }: Props = $props();

  let selectedCategory = $state(initialCategory);
  let searchQuery = $state("");
  let showAllMobile = $state(false);

  const categoryCounts = $derived.by(() => {
    const counts: Record<string, number> = { all: programs.length };
    for (const item of programs) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  });

  let filteredPrograms = $derived.by(() => {
    const query = searchQuery.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      if (!query) return matchesCategory;
      const matchesSearch =
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  });

  const isCompactMobilePool = $derived(
    selectedCategory === "all" &&
      searchQuery.trim() === "" &&
      !showAllMobile &&
      filteredPrograms.length > 3,
  );

  function resetFilters() {
    selectedCategory = "all";
    searchQuery = "";
    showAllMobile = false;
  }

  let hasHydrated = false;
  $effect(() => {
    void selectedCategory;
    void searchQuery;
    void showAllMobile;
    if (!hasHydrated) {
      hasHydrated = true;
      return;
    }
    requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent("catalog:update"));
    });
  });
</script>

<div class="flex flex-col gap-6 lg:gap-10">
  <div class="flex flex-col gap-3.5 border-y border-border-subtle py-4 lg:gap-4 lg:py-5">
    <div class="flex flex-col items-stretch justify-between gap-3.5 lg:flex-row lg:items-center lg:gap-4">
      <div
        role="group"
        aria-label="Filter programs by category"
        class="mobile-rail-snap -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        {#each categories as cat (cat.id)}
          {@const active = selectedCategory === cat.id}
          {@const count = categoryCounts[cat.id] ?? 0}
          <button
            type="button"
            aria-pressed={active}
            onclick={() => (selectedCategory = cat.id)}
            class={`btn-thunk inline-flex min-h-11 shrink-0 items-center gap-2 rounded-button px-4 py-2 text-xs font-medium ${
              active
                ? "bg-surface-forest text-ink-inverse"
                : "bg-surface-ground text-ink-muted hover:bg-surface-sage hover:text-ink-primary"
            }`}
          >
            <span>{cat.label}</span>
            <span
              class={`font-mono text-xs tabular-nums ${
                active ? "text-accent-amber" : "text-ink-muted"
              }`}
            >
              {count}
            </span>
          </button>
        {/each}
      </div>

      <div class="relative min-w-64 lg:w-72">
        <label for="program-search-input" class="sr-only">
          Search field programs
        </label>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          class="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          id="program-search-input"
          type="search"
          placeholder="Search program or region..."
          bind:value={searchQuery}
          class="min-h-11 w-full rounded-button border border-border-subtle bg-surface-ground pr-10 pl-10 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
        />
        {#if searchQuery.trim()}
          <button
            type="button"
            onclick={() => (searchQuery = "")}
            aria-label="Clear search query"
            class="absolute top-1/2 right-0.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted hover:bg-surface-sage hover:text-ink-primary"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              class="h-3.5 w-3.5"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        {/if}
      </div>
    </div>

    <div class="flex items-center justify-between gap-4 font-mono text-xs text-ink-muted">
      <p aria-live="polite" class="tabular-nums">
        Showing {filteredPrograms.length} of {programs.length} active programs
      </p>
      {#if selectedCategory !== "all" || searchQuery.trim() !== ""}
        <button
          type="button"
          onclick={resetFilters}
          class="inline-flex min-h-11 items-center px-2 text-cta-hover underline-offset-4 hover:underline"
        >
          Reset view
        </button>
      {/if}
    </div>
  </div>

  <div class="flex flex-col">
    {#each filteredPrograms as item, idx (item.id)}
      <article
        animate:flip={{ duration: 280 }}
        data-motion-catalog-row
        class={`group relative py-6 first:pt-2 lg:py-12 ${
          isCompactMobilePool && idx >= 3 ? "hidden lg:block" : ""
        }`}
      >
        <div class="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-10">
          <div class="lg:col-span-4">
            <div
              data-motion-catalog-frame
              class="relative aspect-16/9 overflow-hidden bg-surface-ground lg:aspect-4/3"
            >
              <div data-motion-catalog-media class="h-full w-full">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover transition-transform duration-500 ease-(--ease-editorial) group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3 lg:col-span-5 lg:gap-4">
            <h3 class="font-display text-2xl font-light leading-tight tracking-tight text-ink-primary sm:text-3xl">
              {item.title}
            </h3>

            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span class="font-medium uppercase tracking-wider text-cta-hover">
                {item.categoryLabel}
              </span>
              <span aria-hidden="true" class="h-1 w-1 rounded-full bg-surface-forest/35"></span>
              <span class="text-ink-muted">{item.location}</span>
            </div>

            <p class="max-w-prose text-sm leading-relaxed text-ink-muted sm:text-base">
              {item.description}
            </p>
          </div>

          <div class="flex flex-col justify-between gap-4 border-t border-border-subtle pt-4 lg:col-span-3 lg:gap-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <dl class="grid grid-cols-2 gap-3 text-xs tabular-nums lg:flex lg:flex-col lg:gap-3.5">
              <div class="flex flex-col gap-0.5">
                <dt class="font-mono text-ink-muted">Reported Result</dt>
                <dd class="font-medium text-brand-accent">{item.impact}</dd>
              </div>
              <div class="flex flex-col gap-0.5">
                <dt class="font-mono text-ink-muted">Beneficiaries</dt>
                <dd class="font-medium text-ink-primary">{item.beneficiaries}</dd>
              </div>
              <div class="col-span-2 flex flex-col gap-0.5 lg:col-span-1">
                <dt class="font-mono text-ink-muted">Status</dt>
                <dd class="text-ink-muted">{item.status}</dd>
              </div>
            </dl>

            <a
              href="/contact/"
              data-cursor="Contact"
              class="btn-thunk inline-flex min-h-11 items-center justify-between gap-3 rounded-button border border-surface-forest/20 bg-surface-ground px-5 py-2.5 text-xs font-semibold text-ink-primary hover:border-surface-forest hover:bg-surface-forest hover:text-ink-inverse"
            >
              <span>Ask About This Program</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                class="h-4 w-4 shrink-0"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>

        <div
          data-motion-catalog-rule
          aria-hidden="true"
          class="mt-6 h-px w-full origin-left bg-border-subtle lg:mt-12"
        ></div>
      </article>
    {/each}

    {#if selectedCategory === "all" && searchQuery.trim() === "" && filteredPrograms.length > 3}
      <div class="pt-4 lg:hidden">
        <button
          type="button"
          onclick={() => (showAllMobile = !showAllMobile)}
          aria-expanded={showAllMobile}
          class="btn-thunk flex min-h-12 w-full items-center justify-center gap-2 rounded-button border border-surface-forest bg-surface-ground px-5 py-3 text-xs font-semibold text-ink-primary hover:bg-surface-forest hover:text-ink-inverse"
        >
          <span>
            {showAllMobile
              ? "Show Fewer Field Programs"
              : `Show All ${filteredPrograms.length} Field Programs (+${filteredPrograms.length - 3})`}
          </span>
        </button>
      </div>
    {/if}

    {#if filteredPrograms.length === 0}
      <div class="flex flex-col items-center gap-4 border-b border-border-subtle bg-surface-panel py-16 text-center">
        <p class="font-display text-2xl font-light text-ink-primary">
          No field programs matched your search.
        </p>
        <p class="max-w-md text-sm text-ink-muted">
          Try another keyword or reset category filters to inspect all six village-governed domains.
        </p>
        <button
          type="button"
          onclick={resetFilters}
          class="btn-thunk min-h-11 rounded-button border border-border-subtle bg-surface-ground px-5 py-2 text-xs font-semibold text-brand-accent hover:bg-surface-sage"
        >
          Reset Filters
        </button>
      </div>
    {/if}
  </div>
</div>
