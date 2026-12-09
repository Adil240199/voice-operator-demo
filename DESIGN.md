# Design system

## Direction

Product interface for a small food delivery owner reviewing calls after the evening shift in a softly lit back office. The screen should feel operational and calm, with a clear path from a missed call to an order handed to a person.

## Color

Lime-and-teal "operator console" palette, taken from the brand poster (#ecffb6 · #d6fb00 · #00545f): cool near-white surfaces lit by a soft lime/teal ambient glow, deep-teal text and solid surfaces, and vivid lime reserved as the hero accent for the primary action and highlights. The source-of-truth tokens live in `app.css` `:root`.

Hero palette:
- Lime (hero accent): oklch(93% 0.22 123) → #d6fb00
- Pale lime (soft fills): oklch(96% 0.085 120) → #ecffb6
- Deep teal (dark surfaces, ink): oklch(37% 0.06 206) → #00545f

Base tokens:
- Page: oklch(96% 0.012 198); Surface: oklch(99% 0.008 198)
- Primary text: oklch(24% 0.025 198); Muted text: oklch(53% 0.019 198)
- Border: oklch(86% 0.018 198)
- Primary action: lime gradient `--grad-lime` with deep-teal text (never light text on lime)
- Success: oklch(52% 0.11 150); Warning: oklch(60% 0.12 104)

Rules: lime is an accent, not a text or large-area colour — never set body text in lime. Gradients are welcome but kept soft and low-contrast behind content (ambient wash, panel glows, the lime→teal scan line); surfaces stay legible. Keep semantic status colours distinct and pair them with text or icons, never colour alone.

## Typography

Use the system sans-serif stack. Keep headings and controls at product-interface scale, with a compact hierarchy and readable call details. Prose should stay under 72 characters per line.

## Layout

Use a persistent left navigation on wide screens, a main activity area, and a call-detail panel where space allows. On narrow screens, collapse navigation and stack the detail below the call list. Keep the primary action visible without scrolling.

## Components

Use standard buttons, tabs, filter controls, tables, status labels, and inline notices. Keep transcript turns visually distinct by speaker and label. Never convey call status by color alone.

## Motion

Brief 150–220 ms state transitions on hover/press, settled on a light spring (`--spring`). A view entrance assembles each tab once (kinetic headline, 3D block unfold, a lime→teal scan line); chart bars grow in on a short stagger; a slow ambient gradient drifts far behind the UI; the hero button carries a lime sheen on hover. Motion communicates state or structure, never decoration for its own sake, and everything is disabled under `prefers-reduced-motion: reduce`.
