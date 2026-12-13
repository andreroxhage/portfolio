# Raw values left after sprint 06

Date: 2026-12-13 · Status: active

## Decided

Sprint 06 changes no pixel. Where no token gives the same computed value, the raw value stays.

- `src/app/layout.tsx` is exempt from the colour rule in `eslint.config.mjs`.
- `src/app/components/projectHoverEffect/ProjectCardDesktop.tsx` stays on the lint baseline (one warning).
- The two `rounded-[28px]` rows (`Diagram/index.tsx`, `ProjectCard.tsx`) stay as bracket classes.

## Why

- The viewport `themeColor` goes into a `<meta>` tag. Browser metadata cannot read CSS variables.
- The card's inline `boxShadow` is the `--inset-shadow-border-glow` pair plus three black layers at 0.04 / 0.04 / 0.02. `shadow-soft-edge` uses 0.06 / 0.06 / 0.04 and turns white in dark mode, so it is a different shadow. Clearing the row needs a new shadow token or a visible change: the owner's choice.
- `rounded-4xl` renders the same 28px, but `DESIGN.md` section 5 and `.claude/rules/tokens.md` say radii are written as the bracket class.

## Rejected

- Swap the card shadow to `shadow-soft-edge`: visible change in both themes.
- Swap `rounded-[28px]` to `rounded-4xl`: breaks the radius policy for no gain on screen.
