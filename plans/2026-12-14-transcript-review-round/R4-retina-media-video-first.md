# R4 · Retina media, video first

**Goal:** every image and clip on the page is sharp on a 2x screen, in the picked treatment, and the page gallery
opens with a video.

- Re-render all stills, posters and clips from the raw shots at 2880×1800 (16:10), with the window at its native
  2560 px. Re-shoot from the Demo copy only where a raw shot is too small or wrong (e.g. 01-light without its overlay).
- WebP for stills and posters with `srcset`/`sizes` (or the house `ProgressiveMedia` sizing) so phones do not load
  the 2880 files. MP4 budget: about 2 MB for each clip at 2880, otherwise 1920 for the clips.
- Slot A becomes a clip (recommendation: the transcribe clip, re-shot with named speakers so it no longer shows
  "Speaker 1/2" and "Tidual"). The transcript still moves down.
- Every image gets a background treatment (André, 2026-12-14: "every images should be such with a bg. some need
  to be fulscreen"). Some shots run full-bleed at full screen width (`WideSection` or a full-width block), not all
  in the middle column. Vary crops, zoomed details and compositions; do not repeat one template.
- Reduced motion: posters only, as now.

**Gate D:** screenshots at 1440 and 390, light and dark, before and after, plus the home hover from R5.
**Verify:** lint, tsc, build; no image request over 600 KB on a 390 phone; Lighthouse LCP on the page not worse
than before.
