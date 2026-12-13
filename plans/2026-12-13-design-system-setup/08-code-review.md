# 08 · Code review (Opus)

## Why

Seven sessions built the setup without the owner watching. Before the owner verifies and a pull request is made, one fresh session reviews the whole working branch against the repo's standards and against the plan, fixes what is clearly wrong, and lists the rest.

## Non-negotiables

- `.claude/rules/core.md:5` — fix only findings; no new scope.
- `.claude/rules/core.md:8` — every fix is re-verified with the command of the sprint it belongs to.
- `CLAUDE.md:85` — nothing reaches `main`; no push to `origin`.
- Out of scope in `00-index.md` §0 holds: `src/app/globals.css` token values are unchanged.

## Read first

- `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/00-index.md`, `DISPATCH.md`, `proof-run.md` (expected by then)
- `git log --oneline main..design-system-setup` and `git diff main...design-system-setup`

## Design — one message, then ask, then build

Run the `code-review` skill on `main...design-system-setup` with `--fix`. Standards axis: `CLAUDE.md`, `.claude/rules/`, the new `DESIGN.md`. Spec axis: `00-index.md` §0 (seven parts, scope, owner's answers) and each sprint's *Verify* section. Also check: each gap in `proof-run.md` is fixed or listed; `git diff main...design-system-setup -- src/app/globals.css` is empty; no client name, token name or copied text from the reference repo anywhere in the diff.

## Ask me

Nothing.

## Build

Fixes for confirmed findings only, one commit per finding, `fix: <summary>`.

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit; echo "exit $?"
```
```bash
git diff main...HEAD -- src/app/globals.css | wc -l
```

Expected: `exit 0`; `0`. Retake the 24 baseline screenshots and compare with `baseline/`: report every pair that differs.

## Then stop

Write new: `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/review.md`: findings fixed, findings left with a reason, screenshot result, and a five-line "how to verify" list for the owner. Merge into `design-system-setup` as `DISPATCH.md` says. No pull request.
