<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Portfolio PRD Execution Rules

Source of truth for all product and design decisions is `portfolio_prd.md`.

- Follow the PRD section order and anchor IDs: `#hero`, `#about`, `#services`, `#skills`, `#projects`, `#contact`.
- Preserve existing high-quality implementation where it already matches the PRD; do not rewrite working code without clear benefit.
- Prefer data-first updates in `lib/constants.ts` before hardcoding values in section components.
- Keep this as a single-page portfolio unless the user explicitly requests additional routes.

## Theme And Styling Rules (Tailwind v4)

This repo uses Tailwind v4 CSS-first theming via `@theme inline` in `app/globals.css`.

- Add and update design tokens in `app/globals.css`; do not introduce a legacy Tailwind config unless required.
- Use token-based utilities first: `bg-bg`, `bg-bg-alt`, `bg-bg-card`, `bg-bg-footer`, `text-text-primary`, `text-text-muted`, `border-border-subtle`, `text-accent`, `bg-accent`.
- Avoid arbitrary classes (`bg-[#...]`, `border-[rgba(...)]`, etc.) when a token exists.
- Keep glassmorphism consistent with PRD values: fill `rgba(255,255,255,0.04)`, border `rgba(255,255,255,0.08)`, blur `12px`, hover glow `0 0 24px rgba(29,185,84,0.25)`.
- Keep typography on Space Grotesk only and preserve current font loading strategy.

## Component Conventions

- Reuse shared UI primitives in `components/ui` (`GlassCard`, `GreenButton`, `OutlineButton`, `PillTag`, `SectionHeading`) rather than duplicating styles.
- Keep hover lift/glow transitions aligned across cards and interactive surfaces (`transition-all duration-300`).
- Use Lucide React icons for all standard icons listed in the PRD.
- Preserve accessibility basics: semantic buttons/links, labels/placeholders, focus visibility, and reduced surprise in motion.

## Contact Form Contract

Contact form integration target is EmailJS.

- Read env vars from: `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.
- Keep clear success and error feedback states in UI.
- Never commit real credentials.

## Agent Validation Checklist

Before finalizing any substantial UI change:

1. Verify updates align with `portfolio_prd.md` values and behavior.
2. Run lint and build checks where practical.
3. Confirm responsive behavior for `<640`, `640-1024`, `>1024` breakpoints.
4. Confirm smooth-scroll anchors and active nav state still work.

## Code Review Graph Workflow

When the user asks about code review, debugging, refactoring, or understanding dependencies in this workspace, prefer the Code Review Graph data in `.code-review-graph/` as the first source of context.

- Use the graph to narrow the scope to the smallest relevant file set before reading broadly.
- Prefer direct callers, callees, and impacted files over scanning unrelated parts of the repo.
- If the graph does not have enough information for the question, fall back to reading the specific files that are actually involved.
- Do not force graph usage for non-code questions or simple repo questions where it would add noise.
