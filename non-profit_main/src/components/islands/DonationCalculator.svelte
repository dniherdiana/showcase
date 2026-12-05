<script lang="ts">
  interface ImpactMetrics {
    trees: string;
    families: string;
    education: string;
  }

  let frequency = $state<"monthly" | "one-time">("monthly");
  let amount = $state(35);
  let customAmount = $state("");
  let activeTab = $state<"preset" | "custom">("preset");

  const presets = [15, 35, 75, 150, 300] as const;

  const impactBreakdown: Record<number, ImpactMetrics> = {
    15: {
      trees: "30 native trees planted",
      families: "3 rural families equipped with organic seeds",
      education: "5 students provided with eco-learning materials",
    },
    35: {
      trees: "70 native trees planted and nurtured",
      families: "8 rural families provided clean gravity water",
      education: "12 children enrolled in community eco-workshops",
    },
    75: {
      trees: "150 native trees and riverbank stabilization",
      families: "18 farmer households trained in regenerative agriculture",
      education: "1 rural learning shelter fully supplied",
    },
    150: {
      trees: "350 forest canopy seedlings nurtured for 2 years",
      families: "1 complete village micro-hydro maintenance kit",
      education: "2 local youth scholarship grants per quarter",
    },
    300: {
      trees: "700 trees planted across 2 hectares of degraded land",
      families: "5 micro-business grants for rural women cooperatives",
      education: "Full solar electrification for 1 remote school site",
    },
  };

  let currentImpact = $derived<ImpactMetrics>(
    impactBreakdown[amount] ?? {
      trees: `${Math.max(1, Math.round(amount * 2.2))} native trees planted`,
      families: `${Math.max(1, Math.round(amount * 0.25))} families supported with sustainable agriculture`,
      education: `${Math.max(1, Math.round(amount * 0.4))} learning kits for rural children`,
    }
  );

  function selectPreset(val: number) {
    amount = val;
    customAmount = "";
    activeTab = "preset";
  }

  function handleCustomInput(e: Event & { currentTarget: HTMLInputElement }) {
    const val = Number.parseInt(e.currentTarget.value, 10);
    if (!Number.isNaN(val) && val > 0) {
      amount = val;
      activeTab = "custom";
    }
  }
</script>

<div class="bg-surface-panel p-7 text-ink-primary md:p-10">
  <div class="flex flex-wrap items-end justify-between gap-4 pb-5">
    <div>
      <h3 class="font-display text-2xl font-light text-ink-primary sm:text-3xl">
        Choose Your Impact Level
      </h3>
      <p class="mt-1 text-sm text-ink-muted">
        Direct field allocation modeled at 96% to village programs.
      </p>
    </div>
    <span class="font-mono text-xs font-medium text-brand-accent tabular-nums">
      96% Direct Program Use
    </span>
  </div>

  <div class="mt-4 grid grid-cols-2 gap-2 rounded-button bg-surface-muted p-1.5">
    <button
      type="button"
      onclick={() => (frequency = "monthly")}
      class={`btn-thunk min-h-11 rounded-button px-4 py-2.5 text-xs font-medium sm:text-sm ${
        frequency === "monthly"
          ? "bg-surface-forest text-ink-inverse"
          : "text-ink-muted hover:text-ink-primary"
      }`}
    >
      Monthly Sustainer
    </button>
    <button
      type="button"
      onclick={() => (frequency = "one-time")}
      class={`btn-thunk min-h-11 rounded-button px-4 py-2.5 text-xs font-medium sm:text-sm ${
        frequency === "one-time"
          ? "bg-surface-forest text-ink-inverse"
          : "text-ink-muted hover:text-ink-primary"
      }`}
    >
      One-Time Gift
    </button>
  </div>

  <div class="mt-6 flex flex-col gap-2">
    <span class="text-sm font-medium text-ink-primary">
      Select Gift Amount (USD)
    </span>
    <div class="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
      {#each presets as val (val)}
        <button
          type="button"
          onclick={() => selectPreset(val)}
          class={`btn-thunk min-h-12 rounded-button px-2 py-3 text-center font-display text-base font-medium tabular-nums ${
            amount === val && activeTab === "preset"
              ? "bg-surface-forest text-ink-inverse"
              : "bg-surface-muted text-ink-primary hover:bg-surface-sage"
          }`}
        >
          ${val}
        </button>
      {/each}
    </div>
  </div>

  <div class="mt-4">
    <label for="custom-donation-amount" class="sr-only">
      Custom gift amount in USD
    </label>
    <div class="relative">
      <span class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-display text-lg font-medium text-ink-muted">
        $
      </span>
      <input
        id="custom-donation-amount"
        type="number"
        min="1"
        inputmode="numeric"
        placeholder="Enter custom amount"
        bind:value={customAmount}
        oninput={handleCustomInput}
        onfocus={() => (activeTab = "custom")}
        class="min-h-12 w-full border border-border-subtle bg-surface-ground py-3 pr-4 pl-9 font-medium text-ink-primary tabular-nums focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent"
      />
    </div>
  </div>

  <div class="mt-6 bg-surface-earth p-6 text-ink-inverse">
    <p class="font-mono text-xs font-medium uppercase tracking-wider text-accent-amber tabular-nums">
      Estimated Output for ${amount} {frequency === "monthly" ? "per month" : "one-time"}
    </p>

    <ul class="mt-3 flex flex-col gap-2.5 text-sm text-ink-inverse-muted">
      <li class="flex items-start gap-2.5">
        <span aria-hidden="true" class="font-bold text-accent-amber">+</span>
        <span><strong class="text-ink-inverse">{currentImpact.trees}</strong> in critical watershed zones</span>
      </li>
      <li class="flex items-start gap-2.5">
        <span aria-hidden="true" class="font-bold text-accent-amber">+</span>
        <span><strong class="text-ink-inverse">{currentImpact.families}</strong></span>
      </li>
      <li class="flex items-start gap-2.5">
        <span aria-hidden="true" class="font-bold text-accent-amber">+</span>
        <span><strong class="text-ink-inverse">{currentImpact.education}</strong></span>
      </li>
    </ul>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-ink-inverse-muted">
      <span>Official non-profit receipt issued</span>
      <span class="font-mono text-accent-amber">Yayasan Bumi Bersama</span>
    </div>
  </div>

  <div class="mt-6">
    <a
      href="/donate/#transfer-channels"
      class="btn-thunk flex min-h-12 w-full items-center justify-center gap-2 rounded-button bg-cta-primary px-6 py-3.5 text-sm font-medium text-white hover:bg-cta-hover focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 tabular-nums"
    >
      <span>
        Continue With ${amount} {frequency === "monthly" ? "Monthly" : "Contribution"}
      </span>
    </a>
  </div>
</div>
