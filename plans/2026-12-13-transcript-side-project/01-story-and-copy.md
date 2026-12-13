# 01 · Story and copy (Opus)

## Why

The page needs a story that says why a designer built their own transcription app and how they worked, in André's voice, before any visual work starts. This item writes the registry entry and the page prose with slots for media that items 02 and 05 fill. Nothing on `main` changes; the page lives on the integration branch only.

## Non-negotiables

- `CLAUDE.md:68` — registry entry → `content/transcript.tsx` → `content-map.ts`.
- `~/.claude/skills/personal-voice/SKILL.md:55-62`, `:71-76` — storytelling flow; simple punctuation, no em-dashes.
- `src/components/experiment/Prose.tsx:6-8` — use `Lead`, `P`, `SectionHeading` only.
- `.claude/rules/content.md:11` — personal-voice for every user-facing line (skill at `~/.claude/skills/personal-voice/SKILL.md`, see ledger residual).
- `.claude/rules/content.md:12`, `:14` — copy in the registry first; metadata stays aligned.
- `.claude/rules/content.md:15` — semantic HTML, alt text.
- `~/Projects/Personal/transcribe/README.md:51` — credit Ludwig Cederberg.
- `CLAUDE.md:85` — never push to `main` in this item.
- Ledger residual — `docs/experiment-page-template.md` is missing; follow `content/varv.tsx`.

## Read first

- `plans/2026-12-13-transcript-side-project/00-index.md` §0 (the facts, each with its source)
- `src/app/data/experiments.ts`, `src/app/types.ts`
- `src/app/work/experiment/[slug]/content/varv.tsx` (structure, `Lead`/`P`/`SectionHeading`, `MiddleSection`/`WideSection`)
- `src/components/experiment/Prose.tsx`, `src/app/components/ProjectLayout.tsx`
- `src/app/work/experiment/content-map.ts`
- `~/Projects/Personal/transcribe/README.md`, `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/ROADMAP.md`
- `~/.claude/skills/personal-voice/SKILL.md`, `~/.claude/skills/no-ai-slop/SKILL.md`, `~/.claude/skills/andre-run-content/SKILL.md`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. Registry entry (`src/app/data/experiments.ts`): `id`, slug `transcript`, title, subtitle, `previewSubtitle`, `date: '2026'`, tags (two, from tags already in use), `repoUrl`, `order`.
2. Section outline (`new: src/app/work/experiment/[slug]/content/transcript.tsx`): 4–6 headings, one line each on what it says, and where each media slot sits. Lead with how André works as a designer (owner's answer, index §1); the app is the proof. Follow the storytelling flow in `personal-voice/SKILL.md:55-62` and end with what André learned. Material to choose from: the €65 moment and the need (confidential meetings), being the only user, the Instrument and boards 1:1, cutting scope (iPhone out, rename), privacy tested on real transcripts, shipping 1.0. Reason about the order, do not copy this list.
3. Media slots: for each, the shot from item 02's list it expects and a one-line alt text.
4. Every number on the page, with the file it comes from (§0 only; no new numbers).
5. How Ludwig is credited (index §6 assumption).

## Ask me

1. The outline and the title/subtitle wording.
2. Anything in §0 I want left off the page (for example the MacWhisper price).

Ask nothing else.

## Build

On a worktree branch from `feat/transcript-page` (create it from `main` and push it if it does not exist). Change only `src/app/data/experiments.ts`, `new: src/app/work/experiment/[slug]/content/transcript.tsx` and `src/app/work/experiment/content-map.ts`. Media slots render a plain placeholder box at the final aspect ratio. Set `showInPreview: false` until item 06. Run the draft through `no-ai-slop` before showing it.

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit
```

Expected: all three pass; the build lists `/work/experiment/transcript` among the static pages.

```bash
rg -n "transcript" src/app/work/experiment/content-map.ts src/app/data/experiments.ts
```

Expected: one content-map entry, one registry entry.

Then open the page on `npm run dev` with Playwright at 1280 and 375 wide, light and dark, and screenshot it.

## Then stop

Show the four screenshots and the full prose as plain text. After my yes: merge the worktree branch into `feat/transcript-page` and push that branch (`projects-conventions.md:17`); give me the Vercel preview URL. Commit message in the repo's style (`content: …`). No push to `main`.
