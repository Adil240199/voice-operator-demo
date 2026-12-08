# Design system

## Direction

Product interface for a small food delivery owner reviewing calls after the evening shift in a softly lit back office. The screen should feel operational and calm, with a clear path from a missed call to an order handed to a person.

## Color

Restrained palette: warm paper surfaces, deep plum-brown text, a brick accent for primary actions, and muted olive for successful handoffs.

- Page: oklch(96% 0.012 58)
- Surface: oklch(99% 0.008 58)
- Secondary surface: oklch(92% 0.018 58)
- Primary text: oklch(24% 0.025 36)
- Muted text: oklch(47% 0.022 42)
- Border: oklch(86% 0.018 52)
- Primary action: oklch(43% 0.13 28)
- Primary action text: oklch(98% 0.008 58)
- Success: oklch(48% 0.09 145)
- Warning: oklch(56% 0.11 68)
- Error: oklch(48% 0.16 27)

Keep semantic status colors distinct and pair them with text or icons. Avoid gradients and large saturated areas.

## Typography

Use the system sans-serif stack. Keep headings and controls at product-interface scale, with a compact hierarchy and readable call details. Prose should stay under 72 characters per line.

## Layout

Use a persistent left navigation on wide screens, a main activity area, and a call-detail panel where space allows. On narrow screens, collapse navigation and stack the detail below the call list. Keep the primary action visible without scrolling.

## Components

Use standard buttons, tabs, filter controls, tables, status labels, and inline notices. Keep transcript turns visually distinct by speaker and label. Never convey call status by color alone.

## Motion

Use brief 150–220 ms state transitions. Motion only communicates a changed status or a new conversation turn. Respect reduced-motion preferences.
