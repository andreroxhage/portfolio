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
