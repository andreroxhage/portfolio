# Dark neutrals are graphite

Date: 2026-12-27 · Status: active

## Decided

- The neutral surfaces and text in `.dark` and `.surface-lock-dark`, and the scale steps `neutral-600` to `neutral-975`, are near neutral: chroma 0.002 on surfaces, 0.003 on text, hue 90.
- `neutral-400` is graphite too, with the same lightness: only the footer headings use it, always on dark. The footer arrow moves from `neutral-200` to `surface-dark-foreground`.
- Lightness of the tokens did not change, so contrast stays about the same.
- The always-dark areas (navigation, footer, projects preview) are graphite in both themes.
- Light surfaces, the green and the chart slots did not change.
- The video shimmer, the browser `themeColor` and the web manifest follow.

## Why

The owner found the dark colours too warm. The old surfaces had chroma 0.007 to 0.01 at hue 70 to 90, which reads as brown on near-black. It showed most in the projects preview, next to the cool grey Transcript film.

## Rejected

- Pine, a trace of green (chroma 0.006, hue 165): weakens "green means clickable".
- Slate, a trace of blue (chroma 0.007, hue 255): too far from the warm light mode.
