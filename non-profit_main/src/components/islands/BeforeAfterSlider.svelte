<script lang="ts">
  interface Props {
    beforeSrc: string;
    afterSrc: string;
    beforeTitle: string;
    afterTitle: string;
    location: string;
  }

  let { beforeSrc, afterSrc, beforeTitle, afterTitle, location }: Props =
    $props();

  let sliderPosition = $state(50);
  let isDragging = $state(false);
  let frameEl: HTMLDivElement | undefined = $state();

  function updateFromClientX(clientX: number) {
    if (!frameEl) return;
    const rect = frameEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    sliderPosition = Math.max(4, Math.min(96, Math.round(raw)));
  }

  function handlePointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    isDragging = true;
    frameEl?.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      sliderPosition = Math.max(4, sliderPosition - 5);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      sliderPosition = Math.min(96, sliderPosition + 5);
    }
  }

  $effect(() => {
    if (!isDragging) return;
    const controller = new AbortController();

    const onMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onStop = () => {
      isDragging = false;
    };

    window.addEventListener("pointermove", onMove, {
      passive: true,
      signal: controller.signal,
    });
    window.addEventListener("pointerup", onStop, {
      passive: true,
      signal: controller.signal,
    });
    window.addEventListener("pointercancel", onStop, {
      passive: true,
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  });
</script>

<div class="overflow-hidden bg-surface-earth text-ink-inverse">
  <div class="flex flex-wrap items-center justify-between gap-4 p-6 sm:p-8">
    <div>
      <h3 class="font-display text-2xl font-light text-ink-inverse">
        {location}
      </h3>
      <p class="mt-1 font-mono text-xs text-ink-inverse-muted">
        7-Year Watershed Comparison
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
      <span class="rounded-button bg-white/10 px-3.5 py-1.5 text-ink-inverse-muted">
        Before: {beforeTitle}
      </span>
      <span class="rounded-button bg-surface-forest px-3.5 py-1.5 text-accent-amber">
        After: {afterTitle}
      </span>
    </div>
  </div>

  <div
    bind:this={frameEl}
    class="relative h-80 w-full cursor-ew-resize touch-none overflow-hidden select-none sm:h-[430px] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-accent-amber"
    onpointerdown={handlePointerDown}
    ondragstart={(e) => e.preventDefault()}
    onkeydown={handleKeyDown}
    role="slider"
    aria-label={`Compare ecological restoration at ${location}`}
    aria-valuenow={sliderPosition}
    aria-valuemin={4}
    aria-valuemax={96}
    tabindex="0"
  >
    <img
      src={afterSrc}
      alt={afterTitle}
      draggable="false"
      loading="lazy"
      decoding="async"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover"
    />

    <div class="pointer-events-none absolute right-4 bottom-4 hidden rounded-button bg-surface-earth/92 px-3.5 py-1.5 text-xs font-medium text-accent-amber sm:block">
      After: {afterTitle}
    </div>

    <div
      class="pointer-events-none absolute inset-0 overflow-hidden"
      style={`clip-path: inset(0 ${100 - sliderPosition}% 0 0);`}
    >
      <img
        src={beforeSrc}
        alt={beforeTitle}
        draggable="false"
        loading="lazy"
        decoding="async"
        class="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div class="pointer-events-none absolute bottom-4 left-4 hidden rounded-button bg-surface-earth/92 px-3.5 py-1.5 text-xs font-medium text-ink-inverse sm:block">
        Before: {beforeTitle}
      </div>
    </div>

    <div
      aria-hidden="true"
      class="pointer-events-none absolute top-0 bottom-0 flex w-0.5 -translate-x-1/2 items-center justify-center bg-accent-amber"
      style={`left: ${sliderPosition}%;`}
    >
      <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-surface-earth bg-accent-amber font-mono text-xs font-bold text-ink-primary shadow-(--shadow-l2)">
        {sliderPosition}%
      </span>
    </div>
  </div>

  <div class="flex flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-ink-inverse-muted sm:px-8">
    <span>Drag the image or use the Left and Right arrow keys to compare the site.</span>
    <span class="font-mono tabular-nums text-accent-amber">Before {sliderPosition}% / After {100 - sliderPosition}%</span>
  </div>
</div>
