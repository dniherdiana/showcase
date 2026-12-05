# PLUGIN: PITCH DECK & SLIDES (cc-deck)

## Overview
This plugin overrides the standard web output to generate an interactive, full-screen Presentation / Pitch Deck using HTML/CSS.

## Core Directives
1. **Structural Override**:
   - Do NOT generate a standard scrolling webpage or standard navigation bar.
   - The DOM MUST be structured as a sequence of slides inside a presentation container.
   - Root Container: `<div class="deck-container w-screen h-screen overflow-hidden bg-background relative flex items-center justify-center">`

2. **Slide Architecture**:
   - Each slide MUST have a fixed aspect ratio (16:9) wrapped in a scaling container so it perfectly fits any monitor.
   - Example Wrapper: `<div class="slide-stage w-full max-w-[1920px] aspect-video relative ...">`
   - Individual Slides: `<section class="slide absolute inset-0 hidden ...">` (toggle visibility via script/state).

3. **Navigation Mechanics**:
   - MUST include keyboard navigation (Left/Right Arrow keys to go Prev/Next).
   - MUST include subtle UI controls (e.g., floating arrows or a progress bar at the bottom).
   - MUST update the URL hash (e.g. `#slide-1`, `#slide-2`) so users can link to specific slides or refresh without losing their place.

4. **Typography & Hierarchy**:
   - Slides require massive, legible typography. 
   - Body text should be minimum `text-xl` or `text-2xl`.
   - Limit word count per slide (Max 3-4 bullet points or one strong narrative thesis).

5. **Slide Types Needed**:
   - Title/Hero Slide
   - Problem Statement Slide
   - Solution/Architecture Slide
   - Data/Metrics Slide
   - Team/Contact Slide
