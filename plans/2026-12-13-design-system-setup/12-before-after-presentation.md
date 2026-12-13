# 12 · Before and after presentation (Opus)

## Why

The owner reviews everything at the end, in one place. This sprint builds one page that shows what the setup added and, for every design fix, the screen before and after, so each fix can be accepted or dropped by its commit.

## Non-negotiables

- Read-only for the repo: no commit, no branch change, no push.
- The page is private: publish it as a private artifact, or if no artifact tool is available write a self-contained `review.html` in the plans folder. Never make it public.
- Every number and screenshot comes from `fixes/log.md`, `design-rules-audit.md`, `review.md` or the files themselves; nothing is redrawn or estimated.
- No client names anywhere on the page.

## Read first

- `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/`: `00-index.md`, `inventory.md`, `proof-run.md`, `review.md`, `design-rules-audit.md`, `fixes/log.md`, `fixes/*.png`, `showcase/*.png`, `baseline/*.png`
- `git log --oneline main..design-system-setup` and `git log --oneline design-system-setup..design-system-fixes`
- The portfolio's own tokens in `src/app/globals.css` and `DESIGN.md`: style the page with them, so it reads as part of the portfolio.

## Design — one message, then ask, then build

No gate. Sections, in order:

1. **Summary:** what is on `design-system-setup` (no visible change) and what is on `design-system-fixes` (visible changes), in six lines.
2. **The setup:** the seven parts from `00-index.md` §0, each with the file that carries it and one line on what the proof run and the review found.
3. **Fixes:** one block per finding: the rule and its source page, the value before and after, the measured result (for example the contrast ratio), before and after screenshots side by side with a light and dark switch, and the commit hash. Group by batch A and B.
4. **Needs your call:** each open question with its two options.
5. **Not fixed, only listed.**
6. **How to accept:** the exact commands to merge everything, or to take single fixes by commit.

Make comparing easy: same crop and scale for each pair, a slider or a toggle between before and after, and the page works at laptop width.

## Ask me

Nothing.

## Build

- The artifact (title "Portfolio design system: before and after"), or new: `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/review.html` with images embedded.

## Verify before you show me

Open the page, switch every pair once, and check that each fix in `fixes/log.md` has a block and each block has four images that load. Count: blocks on the page equal rows in `fixes/log.md`.

## Then stop

Report the link or the file path, and the counts. Nothing else changes.
