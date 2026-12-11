# Design system

## Direction

A product screen for a small food delivery owner who checks calls after the evening shift in a softly lit back office. The screen should feel calm and work-like, with a clear path from a missed call to an order handed to a person.

## Color

"Aurora Blossom" palette, from the brand poster (#F9D4E0 · #EB96FF · #0B5777 · #193153): soft pink surfaces lit by a gentle pink/teal glow, deep navy text and solid surfaces, and vivid pink kept as the hero accent for the main action and highlights. The source-of-truth tokens live in `app.css` `:root`.

Hero palette:
- Pink (hero accent): #EB96FF
- Pale pink (soft fills): #F9D4E0
- Teal (dark surfaces, second dark): #0B5777
- Navy (dark surfaces, ink): #193153

Base tokens:
- Page: light blue #dce8f6; Surface: near-white with a blue tint
- Main text: #193153; Muted text: a soft teal-navy grey
- Border: a light blue-grey

The base is blue. Pink (#EB96FF) is only the hero accent — the main action, the missed-call bars, and small highlights — never the page base or a large surface.
- Main action: pink gradient `--grad-pink` with navy text (never light text on pink)
- Success: #0B5777; Warning: a deep pink

Rules: pink is an accent, not a text or large-area colour — never set body text in pink. Gradients are welcome but kept soft and low-contrast behind content (ambient wash, panel glows, the pink→teal scan line); surfaces stay easy to read. Keep the status colours different from each other and pair them with text or icons, never colour alone.

## Typography

Use the system sans-serif stack. Keep headings and controls at product-interface size, with a compact order and easy-to-read call details. Text lines should stay under 72 characters.

## Layout

Use a fixed left menu on wide screens, a main work area, and a call-detail panel where space allows. On narrow screens, hide the menu and stack the detail below the call list. Keep the main action visible without scrolling.

## Components

Use standard buttons, tabs, filter controls, tables, status labels, and short notes. Keep transcript turns easy to tell apart by speaker and label. Never show call status by colour alone.

## Motion

Short 150–220 ms state changes on hover/press, settled on a light spring (`--spring`). A view entrance builds each tab once (kinetic headline, 3D block unfold, a pink→teal scan line); chart bars grow in with a short stagger; a slow ambient gradient moves far behind the UI; the hero button carries a pink sheen on hover. Motion shows state or structure, never decoration for its own sake, and everything is off under `prefers-reduced-motion: reduce`.
