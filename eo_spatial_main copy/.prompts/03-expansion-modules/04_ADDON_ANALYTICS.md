# ADDON 04 — ZERO-COOKIE TELEMETRY & CONVERSION TRACKING (V4.0)

**Calibrated Model (`gemini-cli`):** `Gemini 4 Neon (medium)` *(wires `Layout.astro` + `public/_headers`; `Hydrogen` is read-only)*
**Obey `GEMINI.md` first.**

## AI Operational Directives
1. **Tier 1 Default — Cloudflare Web Analytics (Zero-Cookie, 1KB Beacon):**
   - Read token from `import.meta.env.PUBLIC_CF_BEACON_TOKEN` inside `src/layouts/Layout.astro`.
   - Inject the deferred Cloudflare beacon conditionally ONLY when the token is defined. Zero cookies = **no cookie consent banner required**.
   - *(Optional Tier 2: Only inject GA4, Plausible, or PostHog if explicitly commissioned by the client; defer loading to preserve 95+ Core Web Vitals and add an accessible minimal consent bar only if required by jurisdiction.)*
2. **CSP-Safe Micro-Conversion Tracking (ZERO Inline `onclick=`):**
   - Tag primary CTAs (`.btn-thunk` / primary links) with semantic attributes: `data-track-cta="hero_primary"` or `data-track-cta="whatsapp_inquiry"`.
   - Attach a single delegated `addEventListener("click", ...)` inside a module `<script>` in `Layout.astro` — NEVER write inline `onclick="..."` handlers so strict `Content-Security-Policy` headers in `public/_headers` never break.
3. **CSP Header Sync:** Ensure `public/_headers` permits `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in `connect-src`.
