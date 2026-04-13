# Component Guidelines

This document defines canonical UI patterns used across the portfolio.

## General Rules

- Reuse shared components from `components/ui` instead of duplicating utility strings.
- Read content from `lib/constants.ts` whenever possible.
- Keep styles token-driven and PRD-aligned.

## Shared UI Primitives

### GreenButton

Use for primary actions like `Hire Me`, `View Projects`, `Send Message`.

- Base: `bg-accent text-white`
- Hover: `hover:bg-accent-dark` with accent glow
- Shape: rounded-xl

### OutlineButton

Use for secondary actions like `Download CV`.

- Base: `border-accent text-accent`
- Hover: fill accent with white text

### GlassCard

Use for service cards, contact info cards, and timeline cards.

- `bg-bg-card border border-border-subtle backdrop-blur-md rounded-2xl`
- Keep hover lift and glow enabled for clickable cards.

### PillTag

Use for technology stacks and metadata labels.

- Rounded full shape, subtle border/fill, muted text.
- Keep compact sizing for dense lists.

### SectionHeading

Use for all top-level section headings.

- Final punctuation should be accent-colored.
- Keep animation and spacing consistent.

## Section Conventions

- Navbar:
  - Sticky top navigation.
  - Active link highlighted with accent color.
- Hero:
  - Dot-grid backdrop with subtle radial green glow.
- Services/Projects/Timeline:
  - Prefer card grids with consistent hover behavior.
- Contact:
  - Left info cards + right form on desktop.
  - Full-width stacked layout on mobile.

## Content And Data Flow

- Keep personal info, skills, and links centralized in `lib/constants.ts`.
- Avoid duplicating contact links in multiple components.

## QA Checklist Before Merge

1. Check visual consistency of cards, buttons, and tags.
2. Verify anchor navigation and active section behavior.
3. Validate keyboard/tab accessibility for links and buttons.
4. Confirm all major sections match PRD scope and ordering.
