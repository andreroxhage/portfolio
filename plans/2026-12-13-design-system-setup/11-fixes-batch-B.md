# 11 · Fixes B: surfaces, radius, type and states (Opus)

## Why

Sprint 09 measured the design system against the owner's design rules and wrote an exact fix for each failure. This sprint applies batch B, one commit per finding, on a branch of its own, so the owner can accept or drop each fix after seeing it before and after.

## Non-negotiables

- `DISPATCH.md` rule 11 — all commits land on the local branch `design-system-fixes`; `design-system-setup` and `main` do not move; nothing is pushed.
- `.claude/rules/design-system.md` and `.claude/rules/tokens.md` — a value changes in its one home; the map and `/designsystem` change in the same commit.
- `.claude/rules/core.md:5` — one finding, one commit; nothing rides along.
- `CLAUDE.md:103` — reduced motion holds for every fix.

## Read first

- `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/design-rules-audit.md` (batch B rows), `DISPATCH.md`, `inventory.md`
- `DESIGN.md`, `src/app/globals.css`, `.claude/rules/tokens.md`, `docs/decisions/`
- The Notion page each finding cites, when the fix needs its detail.

## Design — one message, then ask, then build

No gate. For each batch B finding, in the audit's order: take "before" screenshots (light and dark) of the page that shows it, apply the smallest change that makes the rule pass, re-measure, take "after" screenshots from the same viewport and scroll position, commit. A contrast fix moves lightness the least that reaches AA and keeps hue and chroma. A border-as-shadow fix reuses an existing utility or token in `globals.css` before adding one. If a fix turns out to need a layout change or a taste call, skip it and move it to "needs your call".

## Ask me

Nothing.

## Build

- `src/app/globals.css`, shared components, `DESIGN.md`, `src/app/designsystem/`
- One decision file in `docs/decisions/` for the batch: each fix, its before and after value, the rule it answers.
- Screenshots in `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/fixes/`, named `<finding>-<before|after>-<light|dark>.png`.
- Append to `fixes/log.md`: finding · commit hash · value before and after · measured result · screenshot names.

## Verify before you show me

```bash
npm run lint && npx tsc --noEmit; echo "exit $?"
```
```bash
git rev-parse design-system-setup main; git log --oneline design-system-setup..design-system-fixes | wc -l
```

Expected: `exit 0`; the two hashes are the same as before you started; the count equals the rows in `fixes/log.md`. Build with placeholder values for `DATABASE_URL` and the `CLOUDFLARE_R2_*` variables if the worktree has no `.env`.

## Then stop

Final report: fixed, skipped and why. No merge into `design-system-setup`, no push, no pull request.
