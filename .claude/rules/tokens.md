---
paths:
  - 'src/**/*.{tsx,jsx,js,css}'
  - 'src/app/lib/motion.ts'
  - 'DESIGN.md'
---

# Token Policy

The one home of how strict each kind of token is. Names are in `DESIGN.md`; values are in `src/app/globals.css` and `src/app/lib/motion.ts`.

## How strict, per kind

| Kind   | Policy  | What it means |
| ------ | ------- | ------------- |
| Colour | Strict  | Token classes or `var(--token)` only. Semantic names first; a `primary-*` or `neutral-*` step only where no semantic name fits. No hex, rgb, hsl or oklch literal, no bracket colour class, no Tailwind default palette. |
| Radius | Strict  | Only the nine sizes in `DESIGN.md` section 5, written as the bracket class shown there, with `corner-squircle`. Any other radius is refused. |
| Type   | Relaxed | Tailwind's built-in size, weight, tracking and leading classes, following the hierarchy in `DESIGN.md` section 4. No bracket font size. No `font-light` or `font-bold` in new work. |
| Size   | Relaxed | Tailwind's spacing scale and the size tokens in `DESIGN.md` section 6. A bracket size is fine for a one-off layout, such as a hand-placed collage. |
| Motion | Strict for new code | Framer Motion durations and easings come from `motion.ts`. Spring settings may be written inline. Tailwind `duration-*` classes are fine for CSS transitions. Older files still hold raw numbers; move them to the names when you touch the line. |

Why colour and radius are strict: a wrong one is seen at once and breaks dark mode or the squircle look. Why type and size are relaxed: Tailwind's scale is already a closed set, and layout needs one-off sizes.

## Allowed exceptions

- Per-project brand colours in `src/app/data/projects.ts`, applied by `ProjectHeader`.
- Assets that cannot read CSS: `src/app/icon.svg`, `src/app/manifest.webmanifest`, and the viewport `themeColor` in `src/app/layout.tsx` and `src/app/transcript/page.tsx`.
- WebGL scene and shader files under `WebGLCanvas/` and `OceanTransition/`.
- The Transcript MCP figure's CSS, `transcript-mcp-path.css` beside the Transcript page: the launch film's palette, and its radii in `em` so they scale with the drawing (`docs/decisions/2026-12-17-transcript-mcp-figure-colours.md`).
- The Transcript landing page's CSS and light files, `src/app/transcript/`: the app's own palette and radii, scoped to `.tl` (`docs/decisions/2026-12-23-transcript-landing-page.md`).
- `globals.css` itself, where the values live.

## When a value becomes a token

Add a token when the value carries meaning (it must flip with the theme, or it names a role) or when the same value is needed in a third place. Then:

1. Add it in `globals.css`: in `@theme inline`, and for a semantic colour also in `:root` and `.dark`. Check `.surface-lock-dark` if it belongs to the dark-surface family.
2. Add its name and use to `DESIGN.md`. No value.
3. A new token value or a changed one needs the owner's yes.

## Before you remove a token

1. Search `src` for the class with every prefix (`bg-`, `text-`, `border-`, `ring-`, `fill-`, `stroke-`, `decoration-`) and for `var(--name)`.
2. Search `DESIGN.md`, `.claude/skills/` and `.claude/rules/`. The chart slots are reserved by the `portfolio-charts` skill although no chart uses them yet.
3. Remember that Tailwind also reads class names in Markdown files, so a class named only in a doc is still built.
4. "Not used today" in `DESIGN.md` section 10 is not a go-ahead. Ask first.

## Do / don't

Cases from this repo.

| Do | Don't | Why |
| -- | ----- | --- |
| `bg-primary text-primary-foreground` for a filled button | `bg-primary-500` for the action colour | The action green is `--color-primary`; it flips with the theme, a scale step does not |
| `text-primary-800 dark:text-primary-500` for link text | `text-accent` for text | The accent is too pale to read |
| `text-muted-foreground` | `text-muted-foreground/70` | The alpha drops it below 4.5:1 |
| `bg-surface-dark` inside `surface-lock-dark` for an always-dark area | `bg-neutral-950` for a dark area | The scale step does not follow the theme tokens |
| `bg-secondary`, `bg-card` for a surface | `bg-neutral-100` and `dark:bg-neutral-900` pairs in new code | A semantic name flips by itself |
| `rounded-[20px] corner-squircle` | `rounded-[16px]`, `rounded-xl` | 16px is not on the scale; named Tailwind radii hide the value |
| `rounded-t-[40px] corner-squircle` on a section top | `corner-squircle` with no radius | The utility does nothing alone |
| `rounded-full` on an avatar | `rounded-full corner-squircle` | A circle has no squircle |
| `shadow-soft-edge` on a card edge | An inline `boxShadow` with `rgba()` values | The class exists and has a dark variant |
| `transition={{ duration: DURATION.MEDIUM, ease: EASING.ENTER }}` | `transition={{ duration: 0.3 }}` | 0.3 is not one of the three durations |
| `text-6xl md:text-8xl` for the hero | `text-8.5xl`, `text-[104px]` | The first class does not exist; the second is a raw size |
| `fill-chart-1` for the first series in a chart | `text-chart-1` on a link or label | Chart colours are data, not UI |
| A brand title colour set in `projects.ts` | A hex colour in a component's `style` | Brand colours have one home |
| `font-medium` for a heading | `font-bold` | Two weights carry the hierarchy |

Raw values that were in the code on 2026-12-13 are on a baseline and are fixed later (`docs/decisions/`). Do not add new ones.
