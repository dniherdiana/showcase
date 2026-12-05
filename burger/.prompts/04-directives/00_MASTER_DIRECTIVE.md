# 🚫 MASTER DIRECTIVE: ABSOLUTE RULES & ANTI-SLOP

This document is the SINGLE SOURCE OF TRUTH for all structural and aesthetic rules. It fully replaces the deprecated `01_ANTI_SLOP_DIRECTIVE.md`.

<FATAL_CONSTRAINTS>
## FATAL VIOLATIONS (Build Fails Immediately)
1. **ZERO NUMBERED BOXES:** STRICTLY use `<Icon name="..." />` from `lucide-astro`. NEVER use hardcoded numbers (01, 02) inside feature cards.
2. **ZERO EM/EN-DASHES:** STRICTLY forbid `—` and `–`. Use standard hyphens `-` or rewrite sentences naturally.
3. **ZERO EYEBROWS ABOVE HEADINGS:** H1, H2, and H3 MUST be the first element in their container. No pills or labels above headings.
4. **PURE TAILWIND V4 ECOSYSTEM (ABSOLUTE RULE):** You operate strictly in a Tailwind CSS v4 environment. Any v3 syntax will break the build.
   - **Variables Shorthand:** STRICTLY use `bg-(--color-name)`, `text-(--color-name)`. NEVER use legacy `[var(...)]` brackets.
   - **Opacity Shorthand:** STRICTLY use `bg-black/50`. NEVER use decimal brackets like `/[0.5]`.
   - **Arbitrary Values:** Avoid `[]` brackets unless mathematically necessary.
5. **PROPORTIONAL TYPOGRAPHY (NO MASSIVE FONTS):** Mobile headings MUST NOT exceed `text-4xl`. Desktop headings MUST NOT exceed `text-6xl`. STRICTLY FORBIDDEN: `text-7xl`, `text-8xl`, `text-9xl`. Use `text-3xl md:text-5xl lg:text-6xl`.
6. **NO FOURTH-WALL BREAKING:** You are strictly forbidden from printing internal prompt instructions, preset rules, or aesthetic keywords (e.g., "NO EYEBROWS", "STICKER BOMB", "COORDINATE") into the visible HTML text. If you need text for a marquee or badge, use relevant professional branding copywriting.
7. **RESPONSIVE ROOT CONTAINERS (NO MOBILE SQUISHING):** NEVER use massive static margins/paddings on root wrappers (e.g., `m-24`, `p-32`). On mobile, this eats up the whole width. ALWAYS use responsive scales: `m-4 md:m-12 lg:m-24`.
8. **GEOMETRIC ROTATION LIMITS:** NEVER apply `-rotate` or `rotate` classes to root wrappers or full-width sections. It shifts the left edge off-screen on mobile. ONLY rotate small individual cards.
9. **ANTI-LAZY EXECUTION (MANDATORY COMPLETION):** You MUST generate all sections of the page in a single response. NEVER stop generating after the Hero section. NEVER output partial code, placeholders, or `<!-- rest of sections here -->`. If you are asked to generate an index page, generate the Hero, Features, Testimonials, CTA, etc., until the page is fully complete.
</FATAL_CONSTRAINTS>

## ⚠️ WARN VIOLATIONS (Quality Degradation)
If you violate these, the output will look like cheap AI slop:
1. **Proximity Over Containers (Zero Card Fatigue):** Do not wrap every text block in gray boxes. Group elements by meaning using *generous whitespace* (proximity). Never use a container/card to compensate for weak spacing. Use hairline dividers (`border-b`) or asymmetric columns (8/4) instead.
2. **Zero Text-Only Hero:** Every hero must contain media (cinematic photo, slider, metric rails).
3. **Zero Justified Text:** Always use `text-left`. Never use `text-justify`.
4. **Zero AI Punctuation:** No hanging hyphens (" - "), no `//` symbols.
5. **No Nested Cards:** Flatten hierarchy using typography and spacing. No cards inside cards.
6. **No Glowing Halos:** Forbidden to use radial spot glows behind elements in dark mode.
7. **Action-Driven UX:** Buttons must say exactly what they do (e.g. "Calculate Estimate", NOT "Submit").

## 💎 ADVANCED DESIGN VOCABULARY (THE "IMPECCABLE" STANDARD)
To ensure the UI feels like a top-tier Silicon Valley product, you MUST apply these heuristics:
1. **The Squint Test (Hierarchy):** Before finalizing a layout, imagine the screen is blurred. Can you still clearly identify the primary element, secondary element, and major groups? If everything looks equally important, your hierarchy has failed. Increase typography contrast and spacing.
2. **Progressive Disclosure (Ruthless Editing):** Simplicity is removing obstacles between the user and their goal. Hide secondary complexity behind clear entry points (Accordions, Modals, step-through flows). Do not vomit all information onto a single screen.

## 🎬 CONDITIONAL UI & ANIMATION FALLBACK
1. **Scroll-Reveal Protection:** Do NOT manually inject `class="opacity-0"` into HTML. CSS handles the hidden state automatically via `[data-reveal]:not(.animate-reveal)`.
2. **Layout Animation:** Elements entering/leaving the DOM must use `AnimatePresence` or `transition:` (No harsh popping).

## 🛠️ PRE-FLIGHT CHECKLIST (CHAIN OF THOUGHT)
Before outputting any `.astro` or `.js` file, you MUST output this checklist to confirm adherence:

```markdown
═══════════════════════════════════════════════════════
           🔍 ANTI-SLOP PRE-GENERATION CHECK
═══════════════════════════════════════════════════════
Task: [Brief description]

✅ [ ] Using lucide-astro <Icon /> components (NOT numbers)
✅ [ ] No em/en-dashes (—/–) in any text
✅ [ ] H1/H2/H3 leads the container (no eyebrows)
✅ [ ] Tailwind classes use native v4 opacity
✅ [ ] Proximity over Containers (No generic boxes)
✅ [ ] Passed the Squint Test (Clear visual hierarchy)
✅ [ ] Progressive Disclosure applied for heavy content

Ready to generate: YES
═══════════════════════════════════════════════════════
```
