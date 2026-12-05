//04_ADDON_ANALYTICS.md
Stage 7: Telemetry & Analytics Injection (Data-Driven Add-on)

Lifecycle Position:
Dispatched when the client requires tracking infrastructure (Google Analytics 4, Meta Pixel, PostHog, or Plausible).

================================================================================
I. AI OPERATIONAL DIRECTIVES
================================================================================

STEP 1: INJECT GLOBAL TRACKING INFRASTRUCTURE
1. Establish environment variables or layout parameters for analytics identifiers (e.g., `PUBLIC_GA_MEASUREMENT_ID`).
2. Inject tracking scripts into layout `<head>` with asynchronous loading (`async`/`defer`) or web worker offloading (`partytown`) to preserve Core Web Vitals scores.

STEP 2: MICRO-CONVERSION TELEMETRY ON PRIMARY CTAS
1. Locate all primary interactive buttons (classes `.btn-thunk` and primary anchors).
2. Wire custom conversion events to track click intent without breaking layout or server-side rendering.
Example: `onclick="if(typeof gtag === 'function') gtag('event', 'generate_lead', { 'event_category': 'CTA_Click' });"`

STEP 3: CONSENT & COMPLIANCE (OPTIONAL)
If required by jurisdiction, deploy an accessible, ultra-minimal `<CookieConsent />` component anchored to the viewport edge without disrupting content layout.

================================================================================
II. OUTPUT CONTRACT
================================================================================
AI must verify:
1. "Global Telemetry Script Configured in `<head>`: Yes"
2. "Micro-Conversion Event Listeners Wired to Primary CTAs: Yes"
