# R2 · Tags

**Goal:** Transcript's two tags follow the [discipline, domain] pattern of the other entries and say what it is.

**Gate B:** options shown to André (conductor, 2026-12-14). On the pick, change `tags` in
`src/app/data/experiments.ts` (entry `transcript`) and check `/work` and the page header at 1440 and 390.

**Verify:** `npm run lint && npx tsc --noEmit`; the tags show on `/work` and the page.
