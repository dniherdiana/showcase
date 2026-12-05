# UTILITY: RAPID HTML PROTOTYPE (THE "NO-BRAINER" PITCH)

## PURPOSE
This utility is used BEFORE Stage 3 (Astro Execution). It generates a single, lightweight `index.html` file using Tailwind Play CDN. Its purpose is to show the client their exact brand copywriting rendered in 3 different design archetypes (Taste Presets), allowing them to "feel" the design and confidently choose one before heavy development begins.

---

## 💻 PROMPT INSTRUCTION (COPY AND PASTE TO AI)

```text
Read `.dniwebcraft/stage1b_copywriting.md` and `.prompts/04-directives/02_TASTE_PRESETS.md`.

You are a Master Creative Director. We need to pitch 3 different visual directions to the client using their actual content.

TASK:
Write a SINGLE, complete `index.html` file that contains a presentation of 3 different Taste Presets. 
Use Tailwind CSS via CDN (`<script src="https://cdn.tailwindcss.com"></script>`).

REQUIREMENTS FOR THE HTML FILE:
1. Include a sticky top navigation bar that says "Select Your Design Direction:" with 3 anchor links (#option-1, #option-2, #option-3).
2. Create 3 distinct wrapper `<section>` elements, one for each option.
3. For each Option, choose a completely different Taste Preset from `02_TASTE_PRESETS.md` (e.g., 1 Minimalist, 1 Luxury/Editorial, 1 Dark/Cyberpunk).
4. Inside EACH Option wrapper, you MUST design:
   - A distinct **Hero Section** (using the H1 and Subhead from Stage 1B).
   - A distinct **Feature / Bento Grid Section** (showing how cards, icons, and typography behave).
   - A distinct **CTA / Proof Section**.
5. **NO CLONING:** Option 1, 2, and 3 MUST have completely different DOM Skeletons (e.g., Option 1 is centered monolithic, Option 2 is asymmetric split 7/5, Option 3 is a bento grid). 
6. Apply the specific typography (using Google Fonts imports), colors (using Tailwind arbitrary values `bg-[#hex]`), and spacing rules from the chosen presets.
7. Use high-quality Unsplash image URLs (`https://images.unsplash.com/photo-...`) for visual placeholders.

OUTPUT FORMAT:
Output ONLY the raw `index.html` code block. Do not include Astro or Svelte code. This is a pure HTML/Tailwind CDN prototype for rapid client viewing.
```


### X. BEZEL-WRAPPED INTERACTIVE PREVIEW (CINEMATIC PRESENTATION)
Inspired by advanced AI-Design skills, your single-file HTML output MUST NEVER be a naked webpage. It must be presented inside a device mockup using pure CSS.
1. **The Device Bezel:** Wrap the entire main content inside a simulated macOS browser window or an iPhone bezel (`border-[12px] border-black rounded-[3rem] shadow-2xl overflow-hidden mx-auto max-w-[375px] md:max-w-5xl`).
2. **Interactive States:** Ensure that buttons inside this rapid prototype have CSS `:hover` and `:active` states so the user feels it's a real, clickable prototype, not just a static image.
