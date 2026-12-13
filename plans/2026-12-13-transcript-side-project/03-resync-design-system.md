# 03 · Re-sync with the new design system (Sonnet)

## Why

The owner is restructuring the portfolio's brand and design system in parallel. Items 04–06 were written against the old `DESIGN.md`. This item reads what changed and proposes edits to those three prompts, so the header and the visuals are built on the new system instead of being redone.

## Non-negotiables

- `CLAUDE.md:101` — `DESIGN.md` (as it is on `main` now) is the source of truth.
- `.claude/rules/core.md:5` — read-only; propose, do not change code.

## Read first

- `DESIGN.md` and `git log -p --since=2026-12-13 -- DESIGN.md src/app/globals.css .claude/rules/design.md`
- expected by then: the new brand and design-system docs on `main` (the owner names their paths)
- `plans/2026-12-13-transcript-side-project/04-download-header.md`, `05-showcase-visuals.md`, `06-assemble-and-launch.md`
- `src/app/components/RepoLink.tsx`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the prompt file it lands in:

1. Every ledger line in `00-index.md` §1 that cites `DESIGN.md`: still true, moved (new line), or changed (new clause).
2. New tokens, components or rules that 04 should reuse for the CTA (button tiers, a secondary/ghost button, icon rules).
3. New rules that bear on 05: surfaces, gradients, radii, media framing, motion durations.
4. Dates in `00-index.md` §2 that move.

## Ask me

1. Which docs hold the new brand and design system, if not obvious from `git log`.

Ask nothing else.

## Build

After my yes, edit only the files under `plans/2026-12-13-transcript-side-project/`.

## Verify before you show me

```bash
rg -n "DESIGN.md:[0-9]+" plans/2026-12-13-transcript-side-project/
```

Expected: every cited line number points at the clause it quotes (check each one with `sed -n '<n>p' DESIGN.md`).

## Then stop

Show the proposed edits as a diff. No commit, no push.
