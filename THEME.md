# Portfolio Theme System

This file defines the visual source of truth for the portfolio.

## Source Of Truth

- Product requirements: `portfolio_prd.md`
- Token definitions: `app/globals.css`
- Runtime token exports for JS usage: `lib/theme.ts`

## Core Palette

| Token | Value | Usage |
|---|---|---|
| `--color-bg` | `#080808` | Main page background |
| `--color-bg-alt` | `#0a0f0c` | Alternate section background |
| `--color-bg-elevated` | `#0d1210` | Elevated dark surface variant |
| `--color-bg-footer` | `#060606` | Footer background |
| `--color-bg-card` | `rgba(255,255,255,0.04)` | Glass card fill |
| `--color-accent` | `#1db954` | Primary actions, active links, highlights |
| `--color-accent-dark` | `#17a349` | Accent hover state |
| `--color-text-primary` | `#ffffff` | Headings and primary text |
| `--color-text-muted` | `#a0a0a0` | Secondary body text and labels |
| `--color-border-subtle` | `rgba(255,255,255,0.08)` | Card borders and subtle dividers |

## Tailwind v4 Usage Rules

- Tailwind v4 is configured through `@theme inline` in `app/globals.css`.
- Prefer token-based classes over hardcoded arbitrary values.
- Prefer these classes first:
  - `bg-bg`, `bg-bg-alt`, `bg-bg-elevated`, `bg-bg-footer`, `bg-bg-card`
  - `text-text-primary`, `text-text-muted`, `text-accent`
  - `bg-accent`, `hover:bg-accent-dark`
  - `border-border-subtle`, `border-accent`

## Typography

- Font family: Space Grotesk only.
- Weights in use: 300, 400, 500, 600, 700.
- Title scale target:
  - Section headings: `text-5xl` or `text-6xl` on large screens.
  - Supporting headings: `text-3xl` to `text-4xl`.

## Glassmorphism Standard

- Fill: `bg-bg-card`
- Border: `border border-border-subtle`
- Blur: `backdrop-blur-md` (12px intent)
- Lift: `hover:-translate-y-1`
- Glow: `hover:shadow-[0_0_24px_rgba(29,185,84,0.25)]`
- Transition: `transition-all duration-300`

## Motion Patterns

- Use Framer Motion for section entrance effects.
- Keep reveal motion subtle and consistent:
  - Heading: fade + slide up.
  - Cards: staggered fade.
  - Timeline: directional slide in.
- Avoid excessive micro-animations.

## Responsive Expectations

- `<640`: single-column stacks and mobile menu.
- `640-1024`: mixed two-column layouts.
- `>1024`: full desktop layouts.

## EmailJS Contract

Environment variables required:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

Contact form should show explicit success/error feedback and never include secrets in the repo.
