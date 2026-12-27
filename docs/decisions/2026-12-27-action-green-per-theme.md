# The action green differs per theme

Date: 2026-12-27 · Status: active

## Decided

- Light mode: a darker action green with white text. Dark mode: a lighter one with very dark green text.
- The hue stays 148 and the chroma is low, close to the link greens.
- Hover has its own token, `--primary-hover`: darker in light mode, lighter in dark mode. It replaces `primary-600` and `primary/90`.
- Links, the focus ring, the accent and the chart slots did not change.
- This replaces row D9 (a warm off-white `primary-foreground`) in [The code wins where the map had drifted](2026-12-13-code-wins-where-the-map-drifted.md). The rest of that decision stands.

## Why

Text needs a contrast of 4.5:1. On the old middle green, white had 2.36:1 in light mode and the warm off-white had 2.70:1 in dark mode. Now it is 4.65:1 and 9.64:1. White needs a green about this dark, so do not lighten the light-mode value. `primary/90` would drop below 4.5:1 there.

## Rejected

- Dark text on the old green in both themes: readable, but heavy in light mode.
- A stronger green (chroma 0.12): more vivid than the links.
- A cooler green (hue 158): the links must change too.
