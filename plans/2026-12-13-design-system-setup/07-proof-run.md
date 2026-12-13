# 07 · Proof run (Opus)

## Why

The setup is only worth keeping if a fresh session, given a small UI task and nothing else, finds the existing parts, uses tokens, and updates the map without being told. This item runs that test and reports which part of the setup did its job and which stayed silent, so the weak part can be fixed while it is cheap.

## Non-negotiables

- Start in a fresh session with no other context; do not read `plans/2026-12-13-design-system-setup/` beyond this file until the report step.
- `.claude/rules/core.md:8` — each claim in the report has the output or screenshot that shows it.
- `CLAUDE.md:85` — the probe change is thrown away; nothing is pushed.

## Read first

- `CLAUDE.md` only. Everything else must be found through it, the rules and the hook.

## Design — one message, then ask, then build

No design gate. The probe task, in a throwaway worktree branch `probe/design-system`:

"Add a small `outline` tag variant for experiment pages and use it once on `/work/experiment/varv`."

Do the task as you normally would. Then one message, as a table that lands in new: `plans/2026-12-13-design-system-setup/proof-run.md`:

1. Rule load: did `.claude/rules/design-system.md` and `tokens.md` reach your context, and when.
2. Find before build: which existing component you reused (`src/components/ui/badge.tsx` exists) and how you found it.
3. Lint: plant one raw colour, run `npm run lint`, record the message; remove it.
4. Hook: which reminder appeared, after which edit, and whether it appeared only once.
5. Map: did you update `DESIGN.md` and `/designsystem` unprompted.
6. Check a change: which steps of the list in `CLAUDE.md` you ran.
7. Gaps: each step where the setup stayed silent or misled, with a one-line fix and the file it lands in.

## Ask me

Nothing.

## Build

Only the probe branch and new: `plans/2026-12-13-design-system-setup/proof-run.md`.

## Verify before you show me

```bash
npm run lint && npx tsc --noEmit; echo "exit $?"
```
```bash
git -C "$(git rev-parse --show-toplevel)" log main..HEAD --oneline | wc -l; git status --short | grep -v '^?? plans/' | wc -l
```

Expected: `exit 0` on the probe branch. After the report, remove the worktree; in the main checkout the second command prints `0` and `0`.

## Then stop

Show the seven-row table. No commit to `main`, no push. Each gap is a proposal; I say which to fix.
