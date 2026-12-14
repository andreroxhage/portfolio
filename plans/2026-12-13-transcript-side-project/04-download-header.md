# 04 · Download header (Opus 5.5 high)

## Why

Transcript is something to use, not just read about, so the first thing on its page should be a clear way to get it. This adds optional download fields to the experiment registry; when they are set, the experiment header shows a primary Download CTA that starts the download of the newest zip on GitHub Releases, next to the GitHub link, with the requirements under it. Experiments without the fields look exactly as today.

## Non-negotiables

- `.claude/rules/content.md:12` — the URL and labels live in the registry.
- `DESIGN.md:120`, `:133`, `:80`, `:207` — green only for clickable; primary action `bg-primary text-primary-foreground`, hover `primary-600`; 44px targets.
- `DESIGN.md:273` — no page uses the `Button` primitive; buttons are styled where they are used. Follow `RepoLink.tsx`'s pattern, or say in the design message why `buttonVariants` is better.
- `DESIGN.md:331` — Tabler icons, `currentColor`, 20px with body text.
- `CLAUDE.md:129`, `:130` — squircle with a radius from `DESIGN.md` section 5; reduced motion.
- `.claude/rules/design-system.md:10`, `:13` — this header is shared UI (every experiment page): find before you build, and a new or changed shared component updates `DESIGN.md` section 9 and `/designsystem` (`src/app/designsystem/`) in the same change.
- `.claude/rules/design-system.md:17` — the download route and the header choice get a file in `docs/decisions/` (format in its `README.md`).
- `.claude/rules/tokens.md` — colour and radius are strict; `npm run lint` refuses a raw colour or an off-scale radius.
- `CLAUDE.md:82-93` — "Check a change": 1440 and 390 wide, light and dark, reduced motion, every page that imports a changed shared component, and `/designsystem`.
- `.claude/rules/core.md:5` — other experiment pages unchanged.
- `~/.claude/skills/taste-skill/SKILL.md:228` — one Download label everywhere on the page.
- Owner, 2026-12-13 (index §1) — reusable field; the button downloads the newest release zip itself, not the release page.
- `~/Projects/Personal/transcribe/README.md:26-27` — the requirement facts.

## Read first

- `src/app/types.ts` (`ExperimentMeta`)
- `src/app/work/experiment/[slug]/ExperimentPageClient.tsx`
- `src/app/components/RepoLink.tsx` (`RepoHeaderLink`, `RepoCallout`)
- `src/app/components/WorkBreadcrumb.tsx`
- `DESIGN.md` (sections 3, 5, 9), `.claude/rules/design-system.md`, `.claude/rules/tokens.md` (open them with the `Read` tool: they load only then, `CLAUDE.md:79`), `docs/decisions/README.md`, `src/app/designsystem/`
- `~/.claude/skills/impeccable/SKILL.md`, `~/.claude/skills/better-writing/SKILL.md`

## Design — one message, then ask, then build

Run this part on Opus 5.5 high (Run settings). One message, numbered decisions, each naming the file it lands in:

0. How the button gets the newest zip. Asset names carry the version (`Transcript-1.0.0.zip`, from `gh release view -R andreroxhage/transcript --json assets`), so a fixed `releases/latest/download/<name>` URL cannot work. Decided by the owner: `new: src/app/api/download/[slug]/route.ts` reads the experiment's `repoUrl` from the registry, calls `https://api.github.com/repos/<owner>/<repo>/releases/latest`, picks the first `.zip` asset and answers 302 to its `browser_download_url`; the lookup is cached for 1 hour; on any failure it answers 302 to `<repoUrl>/releases/latest`, so the button never breaks. Only the details are open: cache length, the fallback, and how the route finds the repo.
1. The fields (`src/app/types.ts`): the smallest set — for example `download?: { url: string; label: string; note: string }`. Reason about whether `note` ("Mac with Apple silicon · macOS 26") belongs in the registry or is derived.
2. Hierarchy (`ExperimentPageClient.tsx`): primary Download vs secondary GitHub; on the title row or a new row under the title; how it looks at 390, 768 and 1440.
3. Mac-only on phones: what a phone visitor sees (same button, a "Mac app" note, or a different label). Reason it out.
4. The end of the page (`RepoLink.tsx` or a new component): does `RepoCallout` gain the download, or does a separate callout come first.
5. The Open Anyway fact: does the header say it, or only the release page. Keep it out unless there is a reason.
6. Two or three grey-box sketches of the header for 2 and 3 (use `design-grill` or a published artifact).

## Ask me

1. Which sketch, and the button label.
2. Whether the end-of-page callout changes.

Ask nothing else. Then build in the same session.

## Build

On a worktree branch from `feat/transcript-page`. Expected changes: `src/app/types.ts`, `src/app/work/experiment/[slug]/ExperimentPageClient.tsx`, `src/app/components/RepoLink.tsx` (or `new: src/app/components/DownloadLink.tsx`), the `download` field on the Transcript entry in `src/app/data/experiments.ts`, and (if decision 0 holds) `new: src/app/api/download/[slug]/route.ts`. The route answers 404 for a slug without a `download` field; it uses no GitHub token (the 1-hour cache keeps it under the unauthenticated rate limit; mark that with a `shortcut:` comment). Reuse `RepoHeaderLink`'s focus ring and icon pattern; Tabler icons only. The GitHub link opens in a new tab with an accessible name that says so; the Download button is a same-site link with an accessible name like "Download Transcript for Mac (zip)".

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit
```

Expected: all three pass.

```bash
rg -n "download" src/app/data/experiments.ts
```

Expected: only the Transcript entry has it.

```bash
curl -sI http://localhost:3000/api/download/transcript | rg -i "^(HTTP|location)"
curl -sI http://localhost:3000/api/download/varv | rg -i "^HTTP"
```
Expected: `302` with a location ending in `/Transcript-<version>.zip` (today `1.0.0`); `404` for `varv`. Then break the GitHub URL on purpose once (for example a wrong repo in a scratch copy of the route): it answers 302 to the releases page.

With Playwright on `npm run dev`: screenshots of `/work/experiment/transcript` and `/work/experiment/varv` at 390 and 1440, light and dark, plus `/designsystem` showing the new header part. Clicking Download starts a download of `Transcript-*.zip` (Playwright download event). Tab through the header: focus order is Download, then GitHub, each with a visible ring. With reduced motion on, nothing in the header animates.

## Then stop

Show the screenshots and the `docs/decisions/` file. After my yes: merge into `feat/transcript-page`, push that branch, give me the preview URL. Commit style `feat: …`. No push to `main`.

## Changed during execution

Status: done (2026-12-14), merged into `feat/transcript-page`.

- 2026-12-14 · assumed (autonomous mode), decision 0: route as decided. Cache 1 hour through `fetch`'s `next.revalidate`, no token (`shortcut:` comment in the route). The repo comes from the entry's `repoUrl`. Fallback is a 302 to `<repo>/releases/latest`. The route only follows a `browser_download_url` on `https://github.com/`. 404 for a slug without `download` or without `repoUrl`.
- 2026-12-14 · assumed, decision 1: `download?: { label, note }`. No `url`: it is always `/api/download/<slug>`. `note` lives in the registry, since requirements differ per app and cannot be derived. Transcript: "Download for Mac" and "Free · Mac with Apple silicon · macOS 26 or later".
- 2026-12-14 · assumed, decision 2: a new row under the title with Download (primary) and the GitHub link (secondary, icon-only below `sm`), the note under both. Entries without `download` keep GitHub on the title row, unchanged.
- 2026-12-14 · assumed, decision 3: phones see the same button and label; "for Mac" and the note say who it is for.
- 2026-12-14 · assumed, decision 4 and Ask me 2: the end-of-page `RepoCallout` stays as it is.
- 2026-12-14 · assumed, decision 5: no Open Anyway line in the header.
- 2026-12-14 · assumed, decision 6 and Ask me 1: no sketches published; the owner asked for no questions, so the build went straight to the layout above. The owner iterates after 06's preview.
- 2026-12-14 · `DownloadLink` lives in `RepoLink.tsx` (shares the focus ring and `repoPath`), not a new file. Accessible name: "Download for Mac (Transcript, zip)". Plain `<a>`, not `next/link`, because the target is a redirect to a file.
- 2026-12-14 · built inline, not by subagents: five small edits. Decision file: `docs/decisions/2026-12-14-experiment-download-header.md`.
- 2026-12-14 · verified: lint (one old warning in `ProjectCardDesktop.tsx`), tsc and build pass. `curl` gives 302 to `…/v1.0.0/Transcript-1.0.0.zip`; `varv` gives 404; a broken `repoUrl` gives 302 to the releases page. Playwright: transcript, varv and meal-planning-agents at 390 and 1440, light and dark, reduced motion on; `/designsystem` entry. Download click fires a download of `Transcript-1.0.0.zip`. Tab order Download then GitHub, 2px outline ring. Button is 44px tall.
