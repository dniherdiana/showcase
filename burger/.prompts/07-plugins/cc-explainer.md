# PLUGIN: INTERACTIVE EXPLAINER (cc-explainer)

## Overview
This plugin overrides the standard web output to generate an "Interactive Explainer" — a highly visual, scrollytelling, or click-through educational experience (inspired by NYT Interactive or Stripe explainers).

## Core Directives
1. **Structural Override**:
   - Do NOT generate the standard 4-page SaaS routing.
   - Generate a single-page immersive experience.
   - Use a full-screen layout with sticky narrative sections and a fixed visual canvas.

2. **The "Scrollytelling" Canvas**:
   - `[data-explainer-canvas]`: A fixed background or side container (e.g. `w-1/2 fixed right-0 h-screen`) that displays interactive graphics, 3D elements, or code snippets.
   - `[data-explainer-narrative]`: A scrollable container (e.g. `w-1/2 z-10 relative`) containing individual "steps" or "chapters".

3. **Step Mechanics**:
   - Each narrative chapter (`<div class="step min-h-screen flex items-center">`) should trigger state changes on the visual canvas when it scrolls into view (using IntersectionObserver).
   - Alternatively, a "Click-through" decision tree mode can be used where buttons load the next state.

4. **Micro-Interactions**:
   - MUST integrate `transitions.dev` pure CSS micro-interactions for state changes (e.g. fading elements in/out of the canvas, scaling, translating).

5. **Data & State**:
   - Maintain the state (current step index) using framework-native state management (Svelte `$state`, Nuxt `ref`, etc.) to reactively update the visual canvas based on the active step.
