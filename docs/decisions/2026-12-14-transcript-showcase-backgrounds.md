# Transcript showcase: the app window on baked warm cards

Date: 2026-12-14 · Status: active

## Decided

- The Transcript page shows the app window on a warm card: a soft lamp light top left, a clay glow behind the window low right, fine grain, and a two-layer shadow under the window. Light: cream to clay. Dark: umber with a dim ember glow.
- The gradient is baked into the media (WebP stills, H.264 MP4s and WebP posters under `public/resource/projects/transcript/`), one file per theme. No CSS gradient, so no colour literal or new token in the code.
- The compose script is `~/Documents/transcript-footage/compose/compose.sh` (ffmpeg only), outside the repo with the raw footage.
- `PageVideo` moved from `varv.tsx` to `src/app/components/PageVideo.tsx`, since a second page uses it.

## Why

The owner asked for the window on designed backgrounds. `DESIGN.md`'s "no complex gradients" is a shared-UI rule; content pages are free ground (`2026-12-13-content-pages-are-free-ground.md`). Earth tones keep it in the portfolio's palette. No green (it means clickable) and no coral (the app's own accent stays inside the window).

## Rejected

- A CSS gradient behind plain window captures: needs colour literals or new tokens for one page.
- A slow camera move in the videos: costs bitrate and competes with the state changes the clips show.
