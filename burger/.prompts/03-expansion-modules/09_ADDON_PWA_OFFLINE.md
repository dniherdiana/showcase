# DIRECTIVE: PWA OFFLINE-GRACE & NATIVE EXPERIENCE ADD-ON

## 1. STRATEGIC PURPOSE
This add-on upgrades the website into a fully installable Progressive Web App (PWA). It is designed to completely eliminate the dreaded "No Internet / Dinosaur" error page when a user loses signal (e.g., in an elevator or on a subway), ensuring the brand always looks premium and reliable.

## 2. COPYWRITING & POSITIONING
- Sell this as an "Unbreakable Digital Storefront."
- Emphasize that native apps work offline, and this upgrade ensures the website does too. If the client's customer drops connection, they won't see an error; they will see a cached screen with the client's direct phone number, map, and offline-accessible services.

## 3. TECHNICAL EXECUTION (AI MANDATES)
When the user triggers this add-on, you must generate the following:
1. **Service Worker (`sw.js`)**: Write a highly efficient Service Worker that caches the `index.html`, critical CSS, and an `offline.html` fallback page.
2. **Web Manifest (`manifest.json`)**: Generate a standard manifest with `display: "standalone"` to enable the "Add to Home Screen" prompt on iOS and Android.
3. **The Offline Grace UI**: Instead of an error, build a beautifully designed `Offline State Component` using Tailwind v4. It must contain:
   - A friendly message ("You seem to be offline, but we're still here.")
   - Hardcoded, un-styled fallback contact information (Phone number and Email) that can still be clicked (e.g., `tel:`) even with no signal.
   - A pulsing "Retry Connection" button.
4. **Zero CLS & SEO**: Ensure the `manifest.json` is linked correctly in the `<head>`. This has zero negative impact on SEO and actually boosts Lighthouse scores.
