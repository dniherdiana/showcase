# 🎬 transitions.dev — Micro-Transitions & Interactive Kinetics

Welcome to the **exactaDOM v1.5 Micro-Transitions Library**, powered by Jakub Antalik's [transitions.dev](https://transitions.dev).

This directory contains **32 production-grade, zero-dependency, pure CSS micro-transitions** crafted specifically for web applications and elite websites. Every transition includes motion tokens, semantic `:root` variables, namespaced classes (`t-*`), and native `@media (prefers-reduced-motion: reduce)` accessibility guards.

---

## 📦 Global Setup (`:root` Motion Tokens)

Include `_root.css` once in your global stylesheet or `<style type="text/tailwindcss">` `@theme` block.

```css
@import "./_root.css";
```

### Core Token Scale
- **Durations**:
  - `--duration-stagger`: `40ms`
  - `--duration-micro`: `80ms` (shake segments, tooltip delays)
  - `--duration-quick`: `150ms` (dropdown/modal close, text swap)
  - `--duration-fast`: `250ms` (icon swap, dropdown/modal open, tabs)
  - `--duration-medium`: `350ms` (panel close, toast close)
  - `--duration-slow`: `400ms` (panel open, skeleton reveal)
  - `--duration-very-slow`: `500ms` (emphasis, badge pop, success check)
- **Easings**:
  - `--ease-smooth-out`: `cubic-bezier(0.22, 1, 0.36, 1)` (fluid natural reveals)
  - `--ease-bounce`: `cubic-bezier(0.34, 1.36, 0.64, 1)` (spring pop-in)
  - `--ease-bounce-strong`: `cubic-bezier(0.34, 3.85, 0.64, 1)` (tactile hover return)
  - `--ease-in-out`: `ease-in-out` (swaps, dissolves)
- **Scale & Blur**:
  - `--scale-large`: `0.96` (modal)
  - `--scale-medium`: `0.97` (dropdown)
  - `--blur-small`: `2px` (pop-in, text swap)
  - `--blur-large`: `8px` (success check)

---

## 📚 The 32 Micro-Transitions Catalog

| # | Recipe File | Interaction Name | Best Use Case |
|---|---|---|---|
| 01 | `01-card-resize.md` | **Card Resize** | Smooth animated container dimensions on dynamic content change |
| 02 | `02-number-pop-in.md` | **Number Pop-in** | Metric counters, stat cards, digit change with blur & stagger |
| 03 | `03-notification-badge.md` | **Notification Badge** | Spring pop-in diagonal counter on cart, inbox, or alerts |
| 04 | `04-text-states-swap.md` | **Text States Swap** | "Copy" ➔ "Copied!", "Save" ➔ "Saved!" action confirmations |
| 05 | `05-menu-dropdown.md` | **Menu Dropdown** | Origin-aware contextual menus (`data-origin="top-right"`) |
| 06 | `06-modal.md` | **Modal Entrance** | Dialog popups with smooth scale and backdrop fade |
| 07 | `07-panel-reveal.md` | **Panel Reveal** | Slide-over drawers, mobile navigation sheets, filter bars |
| 08 | `08-page-side-by-side.md` | **Page Side-by-Side** | SPA tab/route transitions (forward & backward slide) |
| 09 | `09-icon-swap.md` | **Icon Swap** | Mobile burger morphing into cross (`X`), play/pause toggle |
| 10 | `10-success-check.md` | **Success Checkmark** | SVG stroke-dasharray drawing animation with tactile bounce |
| 11 | `11-avatar-group-hover.md` | **Avatar Group Hover** | Hovered avatar springs up while adjacent avatars react with falloff |
| 12 | `12-error-state-shake.md` | **Error State Shake** | Validation failure shake on inputs with auto-revert to neutral |
| 13 | `13-input-clear-dissolve.md` | **Input Clear Dissolve** | Search bar "X" clear button fade/scale on text presence |
| 14 | `14-skeleton-reveal.md` | **Skeleton Reveal** | Skeleton loading shimmer fading seamlessly into real content |
| 15 | `15-shimmer-text.md` | **Shimmer Text** | Premium gradient sweep on AI badges, hero headers, or tags |
| 16 | `16-tabs-sliding.md` | **Tabs Sliding Indicator**| Floating pill background sliding smoothly between active tabs |
| 17 | `17-tooltip.md` | **Directional Tooltip** | Micro-tooltip scaling into position from top, bottom, or side |
| 18 | `18-texts-reveal.md` | **Staggered Text Reveal** | Hero headlines revealing line-by-line or word-by-word |
| 19 | `19-card-tilt.md` | **3D Card Tilt** | Mouse-tracking perspective tilt on portfolio and pricing cards |
| 20 | `20-plus-menu-morph.md` | **Plus Button Morph** | Floating action button (`+`) rotating 45deg into (`x`) with radial actions |
| 21 | `21-accordion.md` | **Smooth Accordion** | CSS `grid-template-rows: 0fr -> 1fr` accordion transition without height bugs |
| 22 | `22-toast.md` | **Toast Notification** | Toast popping into viewport, holding, and smoothly dismissing |
| 23 | `23-like-button.md` | **Tactile Like / Star** | Heart/star pop reaction with micro-particle spring effect |
| 24 | `24-learn-more-hover.md` | **Link Arrow Nudge** | Arrow icon sliding right on link hover with smooth spring return |
| 25 | `25-checkbox-check.md` | **Animated Checkbox** | Custom checkbox with SVG checkmark path draw on `:checked` |
| 26 | `26-spinning-counter.md` | **Spinning Counter** | Infinite kinetic odometer loop for live telemetry metrics |
| 27 | `27-toggle.md` | **Smooth Switch Toggle** | Physical iOS-style knob slide with color transition |
| 28 | `28-thinking-states.md` | **AI Thinking States** | Morphing status indicator for AI agent workflows |
| 29 | `29-reasoning-stream.md` | **Reasoning Stream** | Accordion stream showing real-time AI reasoning details |
| 30 | `30-streaming-text.md` | **Streaming Text Cursor** | Typewriter blinking cursor and character fade-in |
| 31 | `31-matrix-loader.md` | **Matrix Grid Loader** | Cyberpunk/futuristic dot matrix pulsing spinner |
| 32 | `32-banner-stacking.md` | **Banner Stacking** | Top announcements accordion-collapsing upon dismissal |

---

## 🛠️ Usage in exactaDOM Stages

When generating or refactoring components in **Stage 3B (Page Assembly)**:
1. **Burger & Navigation**: Always use `09-icon-swap` (`.t-icon-swap`) and `05-menu-dropdown` (`.t-dropdown`).
2. **FAQ & Accordions**: Always use `21-accordion` with `grid-template-rows: 0fr -> 1fr`.
3. **Forms & Booking**: Always use `12-error-state-shake` for validation and `10-success-check` for confirmation.
4. **Action Buttons & CTAs**: Pair primary buttons with `04-text-states-swap` or `24-learn-more-hover`.
