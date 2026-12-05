# 07_ADDON_GSAP_CINEMATICS (Scroll-Driven Motion Architecture)
> **STATUS:** PREMIUM ADD-ON
> **FUNCTION:** Elevates the website's motion design from static CSS to Top Design Awards-winning cinematic scroll experiences using GSAP. 

## 🔴 EXECUTION RULES FOR THE AI
If this add-on is activated, you MUST integrate **GSAP (GreenSock Animation Platform)** into the codebase during **Stage 3A (Infrastructure)** and **Stage 3B (Page Assembly)**.

### 1. THE ALLOWED MOTION VOCABULARY (DOM ONLY)
You are permitted to use GSAP, ScrollTrigger, and TextPlugin to create the following effects:
- **Kinetic Text Reveals:** Headings that assemble line-by-line or word-by-word as they enter the viewport.
- **Section Pinning & Lateral Pan:** Pinning a vertical section while scrolling pans a massive gallery horizontally.
- **Parallax Imagery:** Images moving at slightly different speeds than the scrollbar (scrubbing) to create physical depth.
- **Atmospheric Fade & Scale:** Elements smoothly scaling down or fading out as they leave the scroll area.

### 2. THE STRICT PROHIBITION (NO 3D/WEBGL)
- ❌ **DO NOT** use Three.js, WebGL, React Three Fiber, or GLSL Shaders.
- ❌ **DO NOT** attempt Raymarching or 3D canvas rendering. 
- You MUST rely 100% on manipulating standard HTML/DOM elements and Tailwind CSS classes via GSAP. We maintain a 100/100 Lighthouse performance mandate.

### 3. SPA CLEANUP MANDATE (MEMORY LEAK PREVENTION)
When writing GSAP code in Single Page Applications (Next.js, Nuxt, SvelteKit, React):
- You MUST use `gsap.context()` or framework-specific hooks (like `@gsap/react` `useGSAP`, or Vue's `onUnmounted`) to kill/revert all ScrollTriggers when the component unmounts.
- Failing to clean up ScrollTriggers will result in overlapping trigger zones and severe memory leaks on route changes.

### 4. INSTALLATION
Ensure you instruct the user to install the dependencies (e.g., `npm install gsap @gsap/react`) or include the CDN links for HTMX projects before writing the animation logic.
