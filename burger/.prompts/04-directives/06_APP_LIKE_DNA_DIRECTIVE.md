# 📱 APP-LIKE DNA & UI INTERACTION DIRECTIVE (PURE ASTRO)

To prevent "AI Laziness" and ensure the output feels like a native iOS/Android application, you MUST strictly adhere to these interaction blueprints. Do NOT output standard static HTML links for contextual information.

================================================================================
I. THE ZERO-JS ASTRO NAVBAR & GLOBAL SPACING (HARD COMPLIANCE GATE)
================================================================================
When building `Navbar.astro` and setting up global layouts, you MUST adhere to the following mobile bottom-nav architecture, full-screen menu, and spacing corrections:

**1. GLOBAL SPACING CORRECTION (HERO & FOOTER):**
Because the mobile Navbar is at the bottom, traditional top-heavy spacing is broken. 
- **Hero Top Spacing:** FORBIDDEN to use large top padding on mobile. Use `pt-8 md:pt-24` or `mt-8 md:mt-24` on the Hero.
- **Footer Bottom Spacing:** To prevent the Navbar from covering the bottom of the Footer, you MUST apply `pb-28 md:pb-0` to the `<body>` or `<main>` layout container.

**2. FULL-SCREEN MOBILE MENU & ACTIVE LINKS:**
The mobile menu MUST NOT be a half-screen dropdown. It MUST be a full-screen overlay with a lightweight transition (opacity & translate). You MUST implement active link styling (e.g., using `Astro.url.pathname` to apply `text-brand-accent`).

**Mandatory Implementation Blueprint (`Navbar.astro`):**
```html
<nav class="group fixed bottom-4 left-4 right-4 z-[100] md:top-0 md:bottom-auto md:left-0 md:right-0 md:px-8 md:py-4">
  <!-- Hidden Checkbox for State -->
  <input type="checkbox" id="mobile-menu-toggle" class="hidden" aria-hidden="true" />
  
  <!-- Bar (Bottom on Mobile, Top on Desktop) -->
  <div class="flex items-center justify-between bg-surface-panel/90 backdrop-blur-xl border border-border-subtle p-4 md:p-0 rounded-2xl md:rounded-none shadow-xl md:shadow-none relative z-50">
    <a href="/" class="text-xl font-black tracking-tight uppercase">BRAND</a>
    
    <!-- Animated Burger (X) Label -->
    <label for="mobile-menu-toggle" class="md:hidden cursor-pointer flex flex-col gap-1.5 p-2">
      <span class="w-6 h-0.5 bg-ink-primary transition-transform duration-300 group-has-[:checked]:rotate-45 group-has-[:checked]:translate-y-2"></span>
      <span class="w-6 h-0.5 bg-ink-primary transition-opacity duration-300 group-has-[:checked]:opacity-0"></span>
      <span class="w-6 h-0.5 bg-ink-primary transition-transform duration-300 group-has-[:checked]:-rotate-45 group-has-[:checked]:-translate-y-2"></span>
    </label>

    <!-- Desktop Menu -->
    <ul class="hidden md:flex flex-row gap-8 font-medium">
      <li><a href="/" class="text-brand-accent transition-colors">Home</a></li>
      <li><a href="/services" class="hover:text-brand-accent transition-colors">Services</a></li>
    </ul>
  </div>

  <!-- Mobile Full-Screen Menu Overlay -->
  <div class="fixed inset-0 -bottom-4 -left-4 -right-4 bg-surface-ground/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center pointer-events-none opacity-0 translate-y-8 transition-all duration-300 group-has-[:checked]:pointer-events-auto group-has-[:checked]:opacity-100 group-has-[:checked]:translate-y-0 md:hidden">
    <ul class="flex flex-col gap-8 text-center text-4xl font-light tracking-tight">
      <li><a href="/" class="font-bold text-brand-accent">Home</a></li>
      <li><a href="/services" class="hover:text-ink-muted">Services</a></li>
      <li><a href="/contact" class="hover:text-ink-muted">Contact</a></li>
    </ul>
  </div>
</nav>
```
**CRITICAL:** You MUST explicitly include a link named "Home" or "Beranda" pointing to `/`. Do not assume the user knows to click the logo.

================================================================================
II. THE ASTRO BOTTOM-SHEET MODAL (PURE HTML5 + VANILLA JS)
================================================================================
When a user clicks a button to view "Service Details" or "Read More", DO NOT redirect them to a new page. You MUST use the following `<AppModal.astro>` blueprint. 
It uses the native `<dialog>` element, Zero-CLS layout, and a tiny Vanilla JS script for swipe-to-dismiss and haptic feedback.

**Mandatory Component Blueprint (`src/components/common/AppModal.astro`):**
```html
---
const { id, title } = Astro.props;
---
<dialog id={id} class="w-full max-w-2xl bg-surface-panel rounded-t-3xl md:rounded-2xl p-0 m-0 fixed bottom-0 md:top-1/2 md:-translate-y-1/2 md:bottom-auto inset-x-0 mx-auto shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm transition-transform duration-300 translate-y-full open:translate-y-0">
  <div class="modal-content w-full h-full max-h-[85vh] overflow-y-auto p-6 md:p-8">
    <!-- Mobile Drag Handle -->
    <div class="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6 md:hidden"></div>
    
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-2xl font-bold">{title}</h3>
      <form method="dialog">
        <button class="p-2 bg-gray-100 rounded-full active:scale-95 transition-transform" aria-label="Close">X</button>
      </form>
    </div>
    
    <div class="modal-body prose">
      <slot />
    </div>
  </div>
</dialog>

<script is:inline>
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('dialog').forEach(dialog => {
      // 1. Click outside backdrop to close
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
      
      // 2. Swipe-to-dismiss (Mobile)
      let startY = 0;
      dialog.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY; }, {passive: true});
      dialog.addEventListener('touchend', (e) => {
        let deltaY = e.changedTouches[0].clientY - startY;
        if (deltaY > 100) { // Dragged down 100px
          dialog.close();
          if (navigator.vibrate) navigator.vibrate(50); // Haptic feedback
        }
      });
    });
  });
</script>
```

================================================================================
III. HAPTIC PHYSICS & THE 5-SECOND SATISFACTION PROTOCOL
================================================================================
1. **Micro-Press (Tactile):** Every clickable button/card MUST have `active:scale-95 transition-transform duration-150`.
2. **Hero Viewport (Curiosity Gap):** The Hero section MUST be `min-h-[90vh]` (NEVER 100vh) to tease the next section.
3. **Skeleton Pulse (Zero CLS):** For async content placeholders, use `animate-pulse` WITH a strict `aspect-ratio` class (e.g., `aspect-video`) matching the final image size to prevent layout shifting.
