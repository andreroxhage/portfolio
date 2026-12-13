# 06 · Replace raw values with tokens (Opus)

## Why

About 48 spots in `src` use a raw colour or a palette class where a token exists. While they stay, the lint baseline keeps warning and a token change misses them. This item swaps each for the token with the same value, so the screen stays the same and the baseline list becomes empty. Token values do not change.

## Non-negotiables

- `.claude/rules/core.md:5` — only the class or value swap; no restyle, no refactor.
- `CLAUDE.md:101` — the token comes from the map; no new token and no edit to `globals.css` in this item.
- `.claude/rules/core.md:8` — every changed page is compared with its item 01 screenshot.
- `CLAUDE.md:85` — nothing reaches `main` before I have seen the comparison.

## Read first

- expected by then: `plans/2026-12-13-design-system-setup/inventory.md` (section 4), `plans/2026-12-13-design-system-setup/baseline/`
- expected by then: `eslint/design-baseline.js`, `eslint/design-rules.js`, `.claude/rules/tokens.md`, the new `DESIGN.md`
- `src/app/globals.css`

## Design — one message, then ask, then build

Run as an `andre-run-ui` unit. One message with one table, landing in the files it names: file and line · current value · token with the same computed value · or "no exact token". Group the "no exact token" rows: for each, say whether it is exempt by nature (shader, chart, third-party colour) and moves to the lint exemptions with a reason, or needs my choice.

## Ask me

1. Each "no exact token" row that is not exempt by nature: nearest token (visible change, show both), or leave on the baseline.

Ask nothing else.

## Build

- The files listed in `eslint/design-baseline.js` (swaps only)
- `eslint/design-baseline.js` (remove each cleaned file) and `eslint.config.mjs` (new exemptions, each with a reason)
- If the Transcript page work has added files since item 01, re-run the three greps from `01-inventory-and-baseline.md` first and add the new hits to the table.

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit; echo "exit $?"
```
```bash
npx eslint . 2>&1 | grep -c 'warning.*no-restricted-syntax'
```
```bash
git diff --stat main -- src/app/globals.css | wc -l
```

Expected: `exit 0`; `0`, or the count of rows I chose to leave; `0`. Retake the 24 screenshots of item 01 and compare each pair: report any pixel difference with the file and line that caused it.

## Then stop

Show the swap table with its result column and any screenshot pair that differs. Worktree branch `refactor/raw-values-to-tokens`. After my yes: commit as `refactor: replace raw style values with tokens`, merge and push as `~/Projects/Personal/home/docs/projects-conventions.md:17` says.
