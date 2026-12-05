# DIRECTIVE: SEO CONTENT & BLOGGING RETAINER ADD-ON

## 1. STRATEGIC PURPOSE
This add-on is for businesses looking to capture "Long-Tail Keywords" (e.g., "When is the best time to paint a house in Vermont?") to generate organic traffic over the long term. This converts a one-time website project into a recurring monthly revenue stream.

## 2. COPYWRITING & POSITIONING
When generating the sales copy or service page for this add-on:
- **The "Foundation" Advantage**: Inform the client that because their website is "Hand-Coded" (Scoring 100/100 on PageSpeed), any content published on it will index faster and rank higher than content posted on bloated WordPress sites. They are starting with an unfair advantage.
- **Intent over Volume**: We do not sell "keyword stuffing." We sell targeted articles designed to answer specific questions their local customers are actually searching for.

## 3. TECHNICAL EXECUTION (AI MANDATES)
When the user triggers this add-on, you must generate the following:
1. **Astro Content Collections (Content Architecture)**: Set up `src/content/blog/` with strict Zod schemas requiring frontmatter: `title`, `description`, `target_keyword`, `author`, `publishDate`, and `related_services`.
2. **The "Silo" Linking Component**: Every blog post component MUST include a dynamic sidebar or bottom section that internally links to the client's primary "Money Pages" (Service Pages) to pass link equity.
3. **Table of Contents (TOC) Generator**: Build an automated TOC component that parses markdown headings (`<h2>`, `<h3>`) to increase dwell time and generate Google Sitelinks.
