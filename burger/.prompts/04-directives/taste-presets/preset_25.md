> **WARNING:** You must also obey the Universal Rules in `02_TASTE_PRESETS.md`.

# PRESET 25 — HIGH-TECH ENTERPRISE INFRASTRUCTURE (Cloud & Telecom)

## A. PRESET IDENTITY

**Archetype:** `MISSION-CRITICAL INFRASTRUCTURE / TELEMETRY`

### Spatial Grammar
Dark operational canvas, compact data panels, explicit relationships between systems.

### Visual Rhythm
Monitoring rhythm: status → metric → relationship → detail.

### Composition Grammar
Use telemetry, topology, availability, infrastructure relationships, and technical evidence when real.

### Typography Behavior
Neutral technical sans plus mono data.

### Image Behavior
Infrastructure, network maps, server environments, architecture diagrams.

### Component Behavior
Metric panels, status rows, topology lines, data tables.

### Motion Character
Status changes and live-like behavior only when the data is genuinely dynamic.

### Preset-Specific Anti-Slop
Never invent live telemetry or fake uptime numbers.

### Distinctiveness Test
Grayscale must retain the operational dashboard/topology grammar.

## B. SOURCE SPECIFICATION — PRESERVE

The following is the original preset specification. Treat its technical values as authoritative unless a project-specific requirement makes a change necessary.

```text
================================================================================
PRESET 25: HIGH-TECH ENTERPRISE INFRASTRUCTURE (Cloud & Telecom)
================================================================================
---
version: "superdesign-alpha"
name: "High-tech enterprise infrastructure"
archetype: "ARCHETYPE_CIRCUIT_DASHBOARD"
description: "Mission-critical infrastructure system featuring Geist typography, dashboard telemetry metric cards, and connected cyan circuit lines."
colors:
  background: "#030712"
  surface: "#0B1528"
  surface-dark: "#111827"
  text-primary: "#F9FAFB"
  text-secondary: "#94A3B8"
  accent: "#0EA5E9"
  link: "#0EA5E9"
typography:
  display-lg:
    fontFamily: "Geist, sans-serif"
    fontSize: "42px"
    fontWeight: 700
    lineHeight: "1.05"
    letterSpacing: "-0.5px"
  headline-md:
    fontFamily: "Geist, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: "1.15"
    letterSpacing: "-0.3px"
  body-md:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0px"
  label-md:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.2"
    letterSpacing: "0.1em"
spacing:
  base: "8px"
  gap: "12px"
  section-padding: "56px"
rounded:
  control: "6px"
  card: "6px"
  pill: "9999px"
components:
  navbar:
    background: "rgba(3, 7, 18, 0.85)"
    backdrop-filter: "blur(16px)"
    height: "52px"
    border-bottom: "1px solid rgba(14, 165, 233, 0.2)"
  button-primary-hero:
    background: "#0EA5E9"
    text-color: "#030712"
    radius: "6px"
    height: "40px"
    padding: "10px 18px"
    hover-background: "#38BDF8"
  button-outline:
    background: "rgba(255, 255, 255, 0.04)"
    text-color: "#0EA5E9"
    radius: "6px"
    height: "40px"
    padding: "10px 18px"
    border: "1px solid rgba(14, 165, 233, 0.3)"
  card-panel:
    background: "#0B1528"
    radius: "6px"
    border: "1px solid rgba(14, 165, 233, 0.2)"
---

## Overview
Cloud infrastructure and data center system (*telemetry dashboard*). Grounded in a pitch dark canvas (`#030712`), midnight blue telemetry panels (`#0B1528`), and circuit board lines connecting cards.

## Composition
* **Hero First Screen:** Precision headline on the left, live stats telemetry panel on the right with an active green status indicator dot.
* **Circuit Grid Services:** Metric dashboard cards connected by thin blue lines resembling electrical circuit paths.
* **Data Table Specs:** Server data specification tables utilizing JetBrains Mono monospace font.

## Graphics & Depth
* **Circuit Border:** `1px solid rgba(14, 165, 233, 0.2)`.
* **Glow Data:** `box-shadow: 0 4px 16px rgba(14, 165, 233, 0.1)`.

## Guardrails
* Do not use serif fonts or warm reddish colors.
```

---

