# Transcript showcase: the launch film's plate behind the app

Date: 2026-12-17 · Status: active (replaces `2026-12-14-transcript-showcase-backgrounds.md`)

## Decided

- The app shots on the Transcript page sit on the launch film's perforated plate: the film's grille (pitch, rows, hole size, the lit lip under each hole), lit from the top and falling off to black, with the film's vignette. One dark plate for both page themes, like the film and the MCP figure.
- Stills keep a light and a dark window (`<name>-light.webp`, `<name>-dark.webp`). Each clip is one file (`<name>.mp4`, `<name>-poster.webp`) on the same plate, so `PageVideo` is not `themed` here.
- The plate is drawn from the film's numbers (`film/remotion/src/board.mjs`: `GRID`, `plateLum`, `plateRgb`) by `~/Documents/transcript-footage/compose/plate.sh`; `compose-plate.sh` puts the windows on it. Colours are baked into the media, so the page adds no colour literals.
- The screens are captured from the app's `dev` branch in the demo copy with the made-up projects, ahead of the public download (owner, 2026-12-17: "Dev now"). Shots that the coming polish changes are retaken when it lands.

## Why

The owner: "lets use the same beckground etc that the video uses for reuse" and "and coherense". The film opens the page, so the screens under it read as the same piece, and the plate is already made.

## Rejected

- The warm clay cards of the first version: they read as another product next to the film's cool grey.
- A light plate for the light theme: the film has none, and the owner chose the film's look over theme matching (as for the MCP figure).
