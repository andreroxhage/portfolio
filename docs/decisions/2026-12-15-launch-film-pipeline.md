# The Transcript launch film: Remotion timeline, HTML UI, one Blender shot

Date: 2026-12-15 · Status: active; captions and poster replaced by `2026-12-19-launch-film-without-captions.md`

## Decided

- Remotion holds the timeline: a 30 s seamless loop, 16:9, 30 fps, cut to a 120 BPM beat grid.
- The UI beats are the storyboard's HTML scenes, animated in code. No screenshots of the real app.
- The opening camera move (one dot → grille → display → whole app) is one Blender shot, cut in as a clip.
- A base pulse and a tick are made in code until the owner picks a track.
- The film is built in `~/Documents/transcript-footage/film/`, outside this repo. The MP4 goes to the R2 bucket.
- Output: 1080p under 8 MB for the page, a 4K master, a WebVTT captions file, frame 2 as the poster.

Spec: `plans/2026-12-15-launch-film/spec.md`.

## Why

The owner accepted it in two grill rounds ("yes to all"). The storyboard frames are already HTML, so the UI stays sharp
and every change stays in code. Blender gives the depth and the soft background the owner liked in the test.

## Rejected

- An editor (DaVinci, Premiere) with everything pre-rendered: changes mean re-exporting by hand.
- Blender only, with the UI as textures: slow to change copy or timing.
- Square and vertical cuts: not now.
