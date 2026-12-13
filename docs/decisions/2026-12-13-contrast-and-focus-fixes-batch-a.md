# Contrast and focus fixes, batch A

Date: 2026-12-13 · Status: active · Row 9 superseded by [Owner review: footer headings and the card shadow](2026-12-13-owner-review-footer-headings-and-card-shadow.md)

## Decided

Ten fixes from the design rules audit (sprint 09), one commit each. Ratios are WCAG 2, computed from the oklch values. Token changes move lightness the least that reaches AA and keep hue and chroma.

| # | Change | Before → after | Rule |
| - | ------ | -------------- | ---- |
| 2 | `:root` `--ring` 0.72 → 0.62 | 2.08 → 3.05 on `secondary` | Focus ring 3:1 |
| 3 | `inert` on the closed nav menu | 4 hidden tab stops → 0 | Keyboard path |
| 4 | `ring-ring/50` → solid `ring-2` + 2px offset (RepoLink, Badge, Button, Tabs) | 1.46 → 3.23 L | Focus ring 3:1, no alpha |
| 5 | Select trigger: `:focus` ring → `:focus-visible` outline | none rendered → 3.23 L | Style `:focus-visible` |
| 6 | View Project hover → `primary-300` | 2.22 → 10.61 | One role per token |
| 7 | "Content coming soon" without `/60` | 2.76 → 6.92 L | Solid tokens under text |
| 8 | Dark `::selection` on `neutral-700` | 1.30 → 7.93 D | Every theme and state |
| 9 | Footer headings → `surface-dark-muted` | 4.16 → 8.53 worst | Solid tokens under text |
| 11 | Button `link` → map link colours | 2.21 → 4.56 L | AA |
| 12 | `--input` 0.91 → 0.65 L, 0.25 → 0.475 D | 1.22 → 3.01, 1.27 → 3.05 | UI boundary 3:1 |

## Why

Each pair failed the owner's Notion page _Color and contrast_ or _Interaction states and details_, measured on the surface it renders on. The skills `better-colors` (`contrast.md`) and `better-accessibility` (`focus-and-keyboard.md`) give the same thresholds.

## Rejected

- **#10, dark `--accent-foreground` 0.7 → 0.375.** It fixes the pair on the solid `accent` fill (1.20 → 4.59), but the dark `Button` outline hover puts that text on `input/50` (7.20 → 1.89) and ghost on `accent/50` (2.64 → 1.44). No single lightness passes on a light and a dark hover fill, so the variants need an owner call.
- **#5 as `ring-*` classes.** The unlayered `.shadow-soft-edge` box-shadow overrides Tailwind ring utilities, so a ring would not render. An outline does.
