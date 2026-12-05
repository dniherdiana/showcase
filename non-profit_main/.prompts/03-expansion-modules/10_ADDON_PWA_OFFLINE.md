# ADDON 09 — PWA OFFLINE-GRACE EXPERIENCE (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)`
**Obey `GEMINI.md` first.**

## Technical Execution Mandates
1. **Web App Manifest (`public/manifest.webmanifest`):** Configure `name`, `short_name`, `start_url: "/"`, `display: "standalone"`, `theme_color`, `background_color`, and verified icon sizes (`192x192`, `512x512`), linked cleanly in `Layout.astro` `<head>`.
2. **Safe Service Worker (`public/sw.js` — Network-First HTML):**
   - Use **Network-First** for HTML navigation requests (falling back to `/offline/` only when offline) so fresh Cloudflare Pages deployments are NEVER trapped behind stale cached HTML.
   - Pre-cache strictly `/offline/` and essential brand assets with a versioned cache name (`byddlk-v1`) that purges old caches on `activate`.
3. **Offline Grace Page (`src/pages/offline.astro`):**
   - Style cleanly with Tailwind v4 semantic tokens (`global.css`), Heading-First, zero em/en-dashes.
   - Display calm copy + verified clickable fallback contact links (`tel:`, `mailto:`, WhatsApp).
   - Provide a tactile `.btn-thunk` **"Coba Muat Ulang" / "Retry Connection"** button (`window.location.reload()` via `<script>` listener, **ZERO inline `onclick=`** and **ZERO `animate-pulse`**).
