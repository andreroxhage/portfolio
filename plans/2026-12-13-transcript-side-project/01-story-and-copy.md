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

## Changed during execution

2026-12-13, unit 01 session.

- Owner on the outline and title: "Go as drafted". Title `Transcript`, subtitle "An offline transcription app I designed for meetings I can't upload."
- Owner on what to leave off: "dont mention competitors at all. instead frame it as I ahd the need for an offline compliant transcription service. And built anonymisation feature and other stuff based on my data driven design research work etc. also that all context is good for iterating and building the right products in the age of ai". So MacWhisper and the €65 price are off the page. The lead frames it as my own need for offline transcription. A new section, "Built from my research work", ties stars/quotes, Anonymize and summaries to `PRODUCT.md`'s four kinds of recordings. "What I learned" is about written context with AI. "Compliant" is phrased as "none of that audio should go to a cloud service", with no legal claim.
- Agent sessions stay on the page (the owner's AI framing keeps them).
- The media slots moved from the design message: A stays after the lead. B (record) and D (summary) sit under "Built from my research work". C (naming) and E (Anonymize) sit under "Measuring instead of guessing". F (Try a Sample) sits under "Cutting to ship". "Working from written plans" has no slot. All are 16/10 placeholders.
- No sprint count on the page: the numbers go up to S56, but some sprints were dropped or are still todo.
- `npm run build` in a worktree needs the env vars. With no `.env` present, the build ran with dummy placeholder values for `DATABASE_URL` and `CLOUDFLARE_R2_*`. The failure is in `/api/videos` and has nothing to do with this unit.
- `id: 'i9'`, `order: 0`, `showInPreview: false` (06 turns it on).
- Final approval: owner, 2026-12-14: "Yes, push it". The owner will iterate on the copy at the end of the chain (conductor, autonomous mode).
