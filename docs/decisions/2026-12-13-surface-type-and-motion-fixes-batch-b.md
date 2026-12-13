# Surface, type and motion fixes, batch B

Date: 2026-12-13 · Status: active

## Decided

Thirteen fixes from the design rules audit (sprint 09), one commit each.

| # | Change | Before → after | Rule |
| - | ------ | -------------- | ---- |
| 13 | ZoomParallax scales stay at 1 under reduced motion | up to 9× → 1× | Reduced motion |
| 14 | ImageFader stops under reduced motion; ease-in → `EASING.ENTER`; `alt` prop | cycles → still | Pause motion; no ease-in |
| 15 | Project grid: list entrance instant under reduced motion; panel travel | 64 px → 8 px (0 reduced) | Small travel; reduced motion |
| 17 | DiagramChip may wrap | 200 % text: 774 → 720 px wide | 200 % zoom |
| 18 | Named radii → scale + squircle; baseline emptied | 14 → 0 warnings; tabs 8/6 → 12/8 | One radius scale; nesting |
| 19 | Dark soft edge = one white ring | 3 layers → 0.08 ring (hover 0.13) | Dark: one ring |
| 21 | Card, link and diagram borders → soft edge; RepoLink focus as outline | border → shadow | Shadows for depth |
| 22 | Card only: border + `shadow-sm` → soft edge | | Same |
| 23 | DiagramGroup radius 28, frame `p-6` | 20 ≠ 12 + 12 → 28 = 12 + 16 | Outer = inner + padding |
| 24 | Card description weight | 100 → 400 | ≥ 400 under 18 px |
| 25 | Card title leading | 1.556 / 1.0 → 1.25 | Titles 1.2–1.3 |
| 26 | Heroicons → Tabler; sizes 15/18 → 16/20 | 2 icon sets → 1 | One icon set |
| 27 | Named transition properties | `all` → named | Never `transition: all` |

## Why

Each failed a rule on the owner's Notion page or in `.claude/rules/design-system.md`. The skills `better-ui`, `better-typography`, `better-layout` and `better-accessibility` give the same values.

## Rejected

- **#20, soft edge on ProjectCardDesktop.** The grid is `surface-lock-dark`, but `.shadow-soft-edge` only turns white under `.dark`, so in light mode the card loses its edge.
- **#22, Button outline.** A soft-edge ring drops its dark boundary from 3.05 to 1.16 (sprint 10, #12).
- **#25 on the expanded card title.** It holds a four-line description, which needs at least 1.4.
- **A `useReducedMotion()` value in `initial`** on a component rendered on the server. The hook is still `false` there, so #15 gates the `transition`.
