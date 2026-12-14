# R5 · Home preview video

**Goal:** hovering Transcript on the home grid plays its clip, like the other projects.

The hover panel reads videos only from `/api/videos` (Neon + R2). Two ways:
- **Local file (not chosen):** add an optional `videoSrc` to `ExperimentMeta`/`ProjectMeta`/`GridItem` and let
  `ProjectsGrid` use it before `useVideo`. No database or bucket change. Clip from R4, 16:10, under 2 MB.
- **R2 + Neon (André's pick, 2026-12-14):** upload the clip to the bucket and add a row. Same code path as the others, but it writes to live
  infrastructure, so only with André's yes.

**Verify:** hover at 1440 plays the clip in light and dark; reduced motion shows the poster; other cards unchanged.
`DESIGN.md` if a shared component changed.
