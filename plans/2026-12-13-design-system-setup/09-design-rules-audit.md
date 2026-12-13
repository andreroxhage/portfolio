# 09 · Design rules audit (Opus)

## Why

The setup sprints kept the look frozen. This sprint is the first that may change it: it checks the design system against the owner's own design rules in Notion (contrast, borders drawn as 1px shadows, nested radius, line height, states and the rest), and turns each failed rule into a suggested fix the owner can look at and accept or drop one by one. Every fix lives on a separate branch, so the setup branch stays free of visible changes.

## Non-negotiables

- `DISPATCH.md` rule 11 — all work lands on the local branch `design-system-fixes`, never on `design-system-setup` or `main`; nothing is pushed.
- `.claude/rules/design-system.md` (rules 2 to 5) and `.claude/rules/tokens.md` — a fix changes a value in its one home and keeps the map true in the same commit.
- `.claude/rules/design-system.md` ("Content pages are free ground") — content pages are audited for colour, radius, squircle and reduced motion only.
- `.claude/rules/core.md:5` — one finding, one commit; no refactor rides along.
- `CLAUDE.md:103` — reduced motion holds for every fix.

## Read first

- Notion: `https://app.notion.com/p/Design-rules-42b3a69e764781029843d74ff919a48a` and all eleven subpages (Radius and nesting; Spacing, alignment and optical padding; Type and line height; Cards, lists and type icons; Surfaces, borders and shadows; Color and contrast; Motion; Interaction states and details; Copy; Accessibility; Design-system consistency and stress tests). Fetch each with the Notion connector. If the connector is not available, stop: that is a blocker.
- `DESIGN.md`, `src/app/globals.css`, `src/app/lib/motion.ts`, `.claude/rules/tokens.md`, `docs/decisions/`
- `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/inventory.md`, `baseline/`, `review.md` (expected by then)
- The dev-only page `/designsystem` (`src/app/designsystem/`) in `npm run dev`: it shows every token and component, light and dark.

## Design — one message, then ask, then build

No gate (`DISPATCH.md` rule 2). Work in this order:

1. **Audit.** For each Notion rule that can be checked on this site, record pass or fail with evidence: the file and line, and a measurement where the rule has a number. Contrast is measured, not judged by eye: every text and UI pair in `DESIGN.md` section 3, on the surface it really sits on, light and dark, as a WCAG ratio (use the `better-colors` skill's method). Borders and depth: every hard `border` that the "Surfaces, borders and shadows" page says should be a 1px shadow or outline, with the existing utilities in `globals.css` that already do this. Also: nested radius (outer = inner + padding), card title and body line height, `tabular-nums`, icon stroke, states per component, and the stress tests (320px, dark, 200% zoom, long and empty data).
2. **Rank.** Sort findings: accessibility failures first (contrast below AA, missing focus-visible), then system-wide token fixes, then single-component fixes. Mark each as "token value change", "new token", "class swap" or "component change".
3. **Split the fixes into two batches** for sprints 10 and 11: batch A is colour, contrast and focus; batch B is surfaces and borders, radius nesting, type and line height, states. For each finding write the exact fix: file, token or class, value before and after, and the page that shows it. This sprint changes no file in the repo.
4. **Do not fix, only list:** anything that changes layout or content of a page, a new font, anything on a content page beyond colour, radius, squircle and reduced motion, and any finding where two Notion rules disagree.

## Ask me

Nothing. A finding that needs my taste goes in the report as "needs your call" with two options shown.

## Build

- new: `/Users/andre/Projects/Personal/portfolio/plans/2026-12-13-design-system-setup/design-rules-audit.md` only. No commit.

## Verify before you show me

```bash
git status --short | grep -v '^?? plans/' | wc -l
```

Expected: `0`. Every contrast row has a measured ratio, and every finding has a batch (A, B, "needs your call" or "only listed").

## Then stop

`design-rules-audit.md` ends with one table: finding number · rule (Notion page) · evidence · exact fix · batch · visible change (yes or no). Then a "needs your call" list with two options each, and a "not fixed, only listed" list.
