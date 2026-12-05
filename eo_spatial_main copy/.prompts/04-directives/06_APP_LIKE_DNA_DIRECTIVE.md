# 📱 APP-LIKE DNA & MOBILE INTERACTION DIRECTIVE (V4.0 — PURE ASTRO)

**Obey `GEMINI.md` first.** This directive locks the studio's mobile navigation ergonomics, native `<dialog>` bottom-sheet modal, and tactile interaction physics.

---

## I. MOBILE BOTTOM DYNAMIC CAPSULE (HARD COMPLIANCE GATE)

Top-right hamburger menus and `#css-nav-toggle` full-screen drawers are **permanently banned**.

### 1. Mandatory Global Spacing Alignment (`Layout.astro`)
- **Hero Top Clearance:** Avoid oversized empty top padding on mobile (`pt-8 md:pt-20`).
- **Safe Bottom Clearance:** Always apply `pb-24 md:pb-0` (incorporating `safe-area-inset-bottom`) on `<main>` or `<body>` so the floating capsule never covers footer links or bottom CTAs.

### 2. Implementation Blueprint (`src/components/common/Navbar.astro`)
- **Desktop (`hidden md:block`):** Sticky top header. If the active Preset calls for a transparent desktop header, isolate transparency strictly to desktop (`md:bg-transparent`).
- **Mobile (`id="mobile-nav-container"`, `md:hidden`):** Floating capsule anchored at the bottom thumb-zone with an opaque/frosted surface (`bg-surface-panel/95`) so page content never bleeds through. Uses minimal, zero-dependency Vanilla JS to toggle cleanly between collapsed pill and expanded panel.

```astro
<!-- byDDLK V4 DNA | Mobile Bottom Dynamic Capsule -->
<header class="hidden md:block sticky top-0 z-50 w-full border-b border-border-subtle bg-surface-panel/85 backdrop-blur-xl">
  <!-- Desktop Logo, Active Links & Optional Primary CTA -->
</header>

<nav
  id="mobile-nav-container"
  aria-label="Mobile navigation"
  class="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 flex flex-col items-center md:hidden w-[94vw] max-w-md"
>
  <!-- Expanded Thumb-Zone Panel -->
  <div
    id="mobile-menu-expanded"
    aria-hidden="true"
    class="w-full bg-surface-panel/95 backdrop-blur-2xl border border-border-subtle rounded-3xl p-4 shadow-l2 origin-bottom transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.2,0,0,1)] scale-95 opacity-0 pointer-events-none"
  >
    <div class="flex items-center justify-between border-b border-border-subtle pb-3 mb-3">
      <span class="font-display font-semibold text-ink-primary">{brandName}</span>
      <button
        id="btn-close-menu"
        type="button"
        aria-label="Close menu"
        class="btn-thunk min-h-11 px-3 rounded-button text-sm text-ink-muted"
      >
        Close
      </button>
    </div>
    <ul class="grid grid-cols-2 gap-2">
      <!-- Render route links with active currentPath styling -->
    </ul>
  </div>

  <!-- Collapsed Floating Pill -->
  <button
    id="btn-open-menu"
    type="button"
    aria-expanded="false"
    aria-controls="mobile-menu-expanded"
    class="btn-thunk absolute bottom-0 w-[90%] min-h-12 bg-surface-panel/95 backdrop-blur-2xl border border-border-subtle rounded-full px-6 flex items-center justify-between shadow-l2 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)]"
  >
    <span class="font-display font-medium text-ink-primary">{brandName}</span>
    <span class="text-sm font-medium text-brand-accent">Menu</span>
  </button>
</nav>

<script>
  const openBtn = document.getElementById('btn-open-menu');
  const closeBtn = document.getElementById('btn-close-menu');
  const panel = document.getElementById('mobile-menu-expanded');

  const setOpen = (isOpen: boolean) => {
    if (!openBtn || !panel) return;
    openBtn.setAttribute('aria-expanded', String(isOpen));
    panel.setAttribute('aria-hidden', String(!isOpen));

    panel.classList.toggle('opacity-100', isOpen);
    panel.classList.toggle('scale-100', isOpen);
    panel.classList.toggle('pointer-events-auto', isOpen);
    panel.classList.toggle('opacity-0', !isOpen);
    panel.classList.toggle('scale-95', !isOpen);
    panel.classList.toggle('pointer-events-none', !isOpen);

    openBtn.classList.toggle('opacity-0', isOpen);
    openBtn.classList.toggle('translate-y-4', isOpen);
    openBtn.classList.toggle('pointer-events-none', isOpen);
  };

  openBtn?.addEventListener('click', () => setOpen(true));
  closeBtn?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
</script>
```

---

## II. NATIVE ASTRO BOTTOM-SHEET MODAL (`src/components/common/AppModal.astro`)

Use HTML5 `<dialog>` with swipe-to-dismiss for contextual details (service breakdowns, specs, disclaimers) instead of forcing unnecessary page reloads:

```astro
---
/* byDDLK V4 DNA | Native Bottom-Sheet Modal */
interface Props {
  id: string;
  title: string;
}
const { id, title } = Astro.props;
---
<dialog
  id={id}
  data-lenis-prevent
  class="w-full max-w-2xl bg-surface-panel text-ink-primary border border-border-subtle rounded-t-(--radius-card) md:rounded-(--radius-card) p-0 m-0 fixed bottom-0 md:top-1/2 md:-translate-y-1/2 md:bottom-auto inset-x-0 mx-auto shadow-l2 backdrop:bg-black/60 backdrop:backdrop-blur-xs transition-[transform,opacity] duration-200 ease-(--ease-micro) translate-y-full open:translate-y-0"
>
  <div data-lenis-prevent class="w-full max-h-[85svh] overflow-y-auto overscroll-contain p-6 md:p-8">
    <div class="w-12 h-1.5 bg-border-subtle rounded-(--radius-button) mx-auto mb-6 md:hidden" aria-hidden="true"></div>
    <div class="flex items-center justify-between gap-4 mb-6">
      <h3 class="font-display text-2xl font-semibold text-ink-primary">{title}</h3>
      <form method="dialog">
        <button
          type="submit"
          aria-label="Close modal"
          class="btn-thunk min-h-11 min-w-11 rounded-(--radius-button) bg-surface-hover text-ink-primary flex items-center justify-center"
        >
          ✕
        </button>
      </form>
    </div>
    <div class="max-w-prose text-ink-muted leading-relaxed">
      <slot />
    </div>
  </div>
</dialog>

<script>
  document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    let startY = 0;
    dialog.addEventListener('touchstart', (e) => {
      startY = e.touches[0].clientY;
    }, { passive: true });

    dialog.addEventListener('touchend', (e) => {
      const deltaY = e.changedTouches[0].clientY - startY;
      if (deltaY > 100) {
        dialog.close();
        if (navigator.vibrate) navigator.vibrate(25);
      }
    });
  });
</script>
```

---

## III. TACTILE PHYSICS, HERO FRAMING & MOTION PACING

1. **Snappy UI Micro-Interactions (`150–250ms`):** Every clickable button/control MUST use `.btn-thunk` (`active:scale-97`, `cubic-bezier(0.2, 0, 0, 1)`, never `transition-all`).
2. **Hero Viewport Curiosity Gap:** Use `min-h-[90svh]` by default so visitors see a subtle hint of the next chapter (or `min-h-dvh` ONLY for full-bleed cinematic presets). NEVER use `h-screen` (causes Safari mobile viewport jump).
3. **Deliberate Editorial Scroll Reveals (`600–800ms`):** Reserve extended duration (`cubic-bezier(0.16, 1, 0.3, 1)`) strictly for below-the-fold `[data-reveal]` scroll chapters—NEVER slow down clickable buttons, menus, or modals.
4. **Zero CLS Media Containers:** Always pair images and async islands with explicit `aspect-*` utilities so zero layout shift occurs while loading. Do NOT add decorative `animate-pulse` effects to static UI.
