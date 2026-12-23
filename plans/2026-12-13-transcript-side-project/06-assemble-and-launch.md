# 06 · Assemble and launch (Opus)

## Why

Copy, header and media sit together on `feat/transcript-page`. This item checks the whole page end to end, puts Transcript on the home grid, and, after the owner's yes, publishes it by pushing to `main`.

## Non-negotiables

- `CLAUDE.md:110` — the push to `main` is the launch: only after my explicit yes.
- `CLAUDE.md:113` — the full pre-deploy checklist.
- `CLAUDE.md:82-93` — "Check a change": `/`, `/work`, one project page and the Transcript page, light and dark, 1440 and 390, reduced motion.
- `CLAUDE.md:71` — the home grid is desktop-only; check it at 1440, not on mobile.
- `.claude/rules/content.md:14`, `:16` — metadata and every mention of Transcript agree.
- `~/Projects/Personal/transcribe/README.md:51` — Ludwig is credited.
- `~/Projects/Personal/home/docs/projects-conventions.md:17` — merge `origin/main` into the branch first; no pull request.

## Read first

- `plans/2026-12-13-transcript-side-project/00-index.md` §6 (open questions to close)
- `src/app/data/experiments.ts` (the `order` values)
- `src/app/work/experiment/[slug]/page.tsx` (`generateMetadata`)
- `src/app/sitemap.ts`
- expected by then: `src/app/work/experiment/[slug]/content/transcript.tsx`, `public/resource/projects/transcript/`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. Home placement (`src/app/data/experiments.ts`): `showInPreview: true` and the new `order` values for every experiment (owner: Transcript first, `order: 1`, the others move down one).
2. Metadata: the title and description `generateMetadata` will produce, and the Open Graph image (an existing poster, or none).
3. A final read of the page for facts: every number and date checked against index §0.
4. What is still open from §6.

## Ask me

1. Go to launch, after I have seen the preview URL.

Ask nothing else.

## Build

On `feat/transcript-page`: `git fetch origin && git merge origin/main`, fix conflicts, make decision 1 and 2's edits, push the branch.

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit
```

Expected: all three pass.

```bash
curl -s http://localhost:3000/sitemap.xml | rg -c "work/experiment/transcript"
```

Expected: `1` (on `npm run start` after the build).

```bash
curl -sI <preview URL>/api/download/transcript | rg -i "^(HTTP|location)"
```

Expected: `302` with a location ending in `/Transcript-<newest version>.zip` (compare with `gh release view -R andreroxhage/transcript --json tagName`).

With Playwright on the preview URL: the page at 390 and 1440, light and dark; `/` and `/work` at 1440 and 390; the home grid at 1440 shows the Transcript card; every link on the page returns 200; tab order and focus rings in the header; reduced motion shows posters only.

## Then stop

Show the screenshots, the preview URL and the metadata. Only after my explicit "launch": `git push origin feat/transcript-page:main`, then confirm the production deployment is ready and the live page loads. Commit style `feat: …`. Delete `feat/transcript-page` after it is on `main`.

## Changed during execution

Status: done. Launched 2026-12-23 as `2ce3282` on `main`. Autonomous mode: every choice below is "assumed (autonomous mode)".

- 2026-12-14 · decision 1: `showInPreview: true`, `order: 0` kept (set by 01), no other `order` changed. The home grid sorts projects and experiments together and keeps registry order on a tie, so Join CX (project, `order: 0`) stays first and Transcript is the first side project, second overall. The plan's "`order: 1`, others move down" is dropped: the brief said order 0, first side project.
- 2026-12-14 · decision 2: metadata unchanged. `generateMetadata` gives "Transcript | André Roxhage" and the registry subtitle. No Open Graph image added (none of the other experiments has one).
- 2026-12-14 · decision 3: facts read against index §0: 6 November 2026, 444 commits, 79 boards, 85 ms to 6 ms, v1.0.0 on 13 December 2026, not notarized, Apple silicon and macOS 26. All match.
- 2026-12-14 · decision 4: §6 is still open: a profile link for Ludwig is not added. The page credits him in the lead and at the end.
- 2026-12-14 · slot B caption rewritten to match the clip (it transcribes an existing file; record was dropped in 02): "Pick a recording and the transcript is written on the Mac, offline." It names no speakers, since clip B shows raw "Speaker 1/2" and one "Tidual". The clip is unchanged.
- 2026-12-14 · light posters: at 4x zoom there is a faint darker line on the window's top edge. At page size (1440, device scale 1) it is not visible. Not re-encoded.
- 2026-12-14 · `origin/main` had nothing new over the branch, so no merge was needed.
- 2026-12-14 · verified on `next start` (dummy env): lint (only the old `ProjectCardDesktop.tsx` warning), tsc and build pass. `/api/download/transcript` gives 302 to `…/v1.0.0/Transcript-1.0.0.zip`, and v1.0.0 is the newest release. Sitemap holds the page once. `/`, `/work`, `/work/experiment/transcript`, `/work/experiment/varv` and `/work/project/join-cx` at 1440 and 390, light and dark, reduced motion on: no horizontal overflow, no broken images, 0 `<video>`. With motion on, varv's two clips and Transcript's four clips play (light MP4s only). `/api/videos` answers 500 locally because the DB env is a dummy; this is not new.
- 2026-12-23 · launched. The owner typed "launch" in the conductor session ("no need for changing any text"). The Transcript session published v1.1.0 and pushed `2ce3282` to `main`. Checked live: the page answers 200, the download gives `Transcript-1.1.0.zip` with the release's SHA-256, the film streams, the page media match the commit, and hidden experiments show only under `/work/all`.
