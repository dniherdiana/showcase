# EXACTADOM OS: PLUGIN SUBSYSTEM MANIFEST

## What is the Plugin Subsystem?
The `07-plugins` directory contains specialized, modular capabilities that extend exactaDOM OS beyond standard SaaS landing pages and dashboards. 
These plugins act as "Agent Skills" that should ONLY be loaded when a client explicitly requests these specific formats.

## How to use Plugins
Do not load these plugins into the context window for standard web development tasks to save tokens and maintain focus.
However, if the Client Intake or User Request dictates one of the following specialized formats, YOU MUST read and apply the respective plugin file:

### Available Plugins:
1. **cc-explainer.md** (Interactive Explainer Plugin)
   - **Trigger**: User asks for an "Interactive Explainer", "Step-by-step Guide", "Decision Tree", or "Interactive Storytelling".
   - **Action**: Load and apply `07-plugins/cc-explainer.md`.

2. **cc-deck.md** (Slide Deck & Pitch Deck Plugin)
   - **Trigger**: User asks for a "Slide Deck", "Pitch Deck", "Presentation", or "Carousel".
   - **Action**: Load and apply `07-plugins/cc-deck.md`.

## Execution Rule
When a plugin is active, its structural laws supersede the standard 4-page SaaS SPA architecture (Stage 3B) since the output format (like a Slide Deck) requires a fundamentally different DOM structure (e.g. horizontal scrolling slides instead of vertical sections). However, universal rules (Tailwind v4 syntax, Anti-Slop, Taste Presets) always remain active.
