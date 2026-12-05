<script lang="ts">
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

  let filteredPrograms = $derived.by(() => {
    const query = searchQuery.trim().toLowerCase();
    return programs.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      if (!query) return matchesCategory;
      const matchesSearch =
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  });
</script>

<div class="flex flex-col gap-10">
  <div class="flex flex-col items-stretch justify-between gap-4 pb-2 md:flex-row md:items-center">
    <div class="flex flex-wrap items-center gap-2">
      {#each categories as cat (cat.id)}
        <button
          type="button"
          onclick={() => (selectedCategory = cat.id)}
          class={`btn-thunk min-h-11 rounded-button px-4 py-2 text-xs font-medium ${
            selectedCategory === cat.id
              ? "bg-surface-forest text-ink-inverse"
              : "bg-surface-ground text-ink-muted hover:bg-surface-sage hover:text-ink-primary"
          }`}
        >
          {cat.label}
        </button>
      {/each}
    </div>

    <div class="min-w-60">
      <label for="program-search-input" class="sr-only">
        Search field programs
      </label>
      <input
        id="program-search-input"
        type="search"
        placeholder="Search programs or regions..."
        bind:value={searchQuery}
        class="min-h-11 w-full rounded-button border border-border-subtle bg-surface-ground px-4 py-2 text-xs text-ink-primary placeholder:text-ink-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
      />
    </div>
  </div>

  <div class="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
    {#each filteredPrograms as item (item.id)}
      <article class="flex flex-col justify-between bg-surface-panel">
        <div>
          <div class="relative aspect-4/3 overflow-hidden bg-surface-ground">
            <img
              src={item.imageSrc}
              alt={item.imageAlt}
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover"
            />
          </div>

          <div class="flex flex-col gap-3 p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
              <span class="font-medium text-brand-accent">{item.categoryLabel}</span>
              <span>{item.location}</span>
            </div>

            <h3 class="font-display text-2xl font-light leading-snug text-ink-primary">
              {item.title}
            </h3>

            <p class="text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
          </div>
        </div>

        <div class="flex flex-col gap-4 bg-surface-ground p-6">
          <dl class="flex flex-col gap-2 text-xs tabular-nums">
            <div class="flex items-start justify-between gap-3">
              <dt class="text-ink-muted">Field Impact</dt>
              <dd class="text-right font-semibold text-brand-accent">{item.impact}</dd>
            </div>
            <div class="flex items-start justify-between gap-3">
              <dt class="text-ink-muted">Beneficiaries</dt>
              <dd class="text-right font-semibold text-ink-primary">{item.beneficiaries}</dd>
            </div>
            <div class="flex items-start justify-between gap-3">
              <dt class="text-ink-muted">Status</dt>
              <dd class="text-right font-medium text-ink-muted">{item.status}</dd>
            </div>
          </dl>

          <a
            href="/donate/"
            class="btn-thunk flex min-h-11 w-full items-center justify-center rounded-button bg-surface-forest px-4 py-2.5 text-xs font-semibold text-ink-inverse hover:bg-surface-earth"
          >
            Support This Program
          </a>
        </div>
      </article>
    {/each}

    {#if filteredPrograms.length === 0}
      <div class="col-span-full flex flex-col items-center gap-3 rounded-card border border-border-subtle bg-surface-panel py-14 text-center">
        <p class="text-base font-semibold text-ink-primary">
          No field programs matched your search.
        </p>
        <button
          type="button"
          onclick={() => {
            selectedCategory = "all";
            searchQuery = "";
          }}
          class="btn-thunk min-h-11 rounded-button border border-border-subtle bg-surface-ground px-5 py-2 text-xs font-semibold text-brand-accent hover:bg-surface-sage"
        >
          Reset Filters
        </button>
      </div>
    {/if}
  </div>
</div>
