# 01 · Inventory and baseline (Opus)

## Why

Every later item needs exact lists: which tokens exist, which components exist, where `DESIGN.md` and the code disagree, and where raw values are used. It also takes the "before" screenshots that prove later items changed nothing on screen. Nothing in the repo changes.

## Non-negotiables

- `.claude/rules/core.md:5` — read-only for `src`, `DESIGN.md` and `.claude/`; write only under `plans/2026-12-13-design-system-setup/`.
- `CLAUDE.md:81` — screenshots through Playwright MCP.
- `~/Projects/Work/Clients/CLAUDE.md:13` — do not open the reference client repo; the method is in `plans/2026-12-13-design-system-setup/00-index.md` §0.

## Read first

- `plans/2026-12-13-design-system-setup/00-index.md`
- `DESIGN.md`, `src/app/globals.css`, `src/app/lib/motion.ts`
- `src/components/ui/`, `src/app/components/`, `src/app/sections/`, `src/components/experiment/Prose.tsx`
- `CLAUDE.md`, `.claude/rules/design.md`, `.claude/rules/content.md`, `.claude/agents/`

## Design — one message, then ask, then build

No design gate. One message with the outline of the report, then write it. Report sections, each landing in new: `plans/2026-12-13-design-system-setup/inventory.md`:

1. Tokens: every custom property and `@theme` name in `globals.css`, by kind, with a use count in `src`. Mark unused and single-use.
2. Drift: every value in `DESIGN.md` that differs from `globals.css`, with both line numbers.
3. Components: every file in `src/components/ui/`, `src/app/components/`, `src/app/sections/`, with one line on what it is and who imports it.
4. Raw values: file, line and match for each of the three greps below, and the token that would replace it where one exists.
5. Setup residuals: stale paths in `CLAUDE.md`, rules and agents (start with `.claude/rules/content.md:11`).

## Ask me

Nothing. If the dev server will not start, say so and stop.

## Build

- new: `plans/2026-12-13-design-system-setup/inventory.md`
- new: `plans/2026-12-13-design-system-setup/baseline/` — full-page screenshots, light and dark, at 1440 and 390 wide, of `/`, `/work`, one project page, one experiment page, one writing page and the 404 page. File names say route, theme and width.

## Verify before you show me

```bash
grep -rnoE '\[#[0-9a-fA-F]{3,8}\]|rounded-\[[^]]+\]|(bg|text|border)-\[(oklch|rgb|hsl)[^]]*\]' src | wc -l
```
```bash
grep -rnoE '#[0-9a-fA-F]{6}\b' src --exclude=globals.css | wc -l
```
```bash
grep -rnoE '\b(bg|text|border)-(gray|zinc|slate|neutral|stone|red|green|blue)-[0-9]+' src | wc -l
```
```bash
ls plans/2026-12-13-design-system-setup/baseline | wc -l
```

Expected: the three counts equal the row counts in report section 4 (35, 8 and 5 on 2026-12-13; say so if they moved). The last prints 24. `git status --short` shows only `plans/`.

## Then stop

Show the report's five headline numbers and the three worst drifts. No commit: `plans/` stays untracked.
