# 03 · Lint rules with a baseline (Opus)

## Why

A rule in a doc is forgotten; a lint error is not. This item turns the do's and don'ts that a pattern can check into ESLint rules, so a new raw colour or an off-scale radius fails `npm run lint` with a message that names the fix. Files that break the rules today go on a baseline list and only warn, so no component changes.

## Non-negotiables

- `.claude/rules/core.md:5` — no component file changes; not even a disable comment.
- `.claude/rules/core.md:3` — `npm run lint` stays green.
- `.claude/rules/core.md:6` — flat config, in the style of `eslint.config.mjs`.
- `DESIGN.md:278` (expected by then: the radius home item 02 chose) — bracket radii from the scale are allowed; other bracket radii are not.
- `~/Projects/Work/Clients/CLAUDE.md:13` — do not open the reference client repo.

## Read first

- `plans/2026-12-13-design-system-setup/00-index.md` (§0 part 3)
- expected by then: `plans/2026-12-13-design-system-setup/inventory.md` (section 4), `.claude/rules/tokens.md`, the new `DESIGN.md`
- `eslint.config.mjs`, `src/app/globals.css`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. The rule list, each with its pattern, its message and one passing and one failing class string. Start from: raw colour in brackets; hex in a string; a Tailwind palette class that is not one of this theme's scales (the theme defines `neutral-*` and `primary-*` itself: these are tokens here); a bracket radius outside the scale. Lands in new: `eslint/design-rules.js` as `no-restricted-syntax` entries.
2. The baseline: new: `eslint/design-baseline.js` exports the list of files from inventory section 4; for those files the rules are `warn`. Everything else gets `error`.
3. Which paths are exempt and why (shaders, three.js scenes, chart data), each with a one-line reason in the config.

## Ask me

Nothing, unless a rule would flag a pattern the new `DESIGN.md` allows; then show the case and ask.

## Build

- new: `eslint/design-rules.js`, new: `eslint/design-baseline.js`
- `eslint.config.mjs` (import and apply)
- `.claude/rules/design-system.md` and `DESIGN.md`: one line each naming the lint rules. No new dependency.

## Verify before you show me

```bash
npm run lint; echo "exit $?"
```
```bash
mkdir -p src/app/components/__lint_probe && printf "export const a = 'bg-[#ff0000] rounded-[13px] text-zinc-500';\n" > src/app/components/__lint_probe/probe.ts && npx eslint src/app/components/__lint_probe/probe.ts; echo "exit $?"; rm -r src/app/components/__lint_probe
```
```bash
npx tsc --noEmit && git diff --stat main -- src | wc -l
```

Expected: first `exit 0`, with warnings only in baseline files. Second `exit 1` with three errors, one per rule. Third prints `0`.

## Then stop

Show the rule list and the warning count per baseline file. Worktree branch `chore/design-lint`. After my yes: commit as `chore(lint): add design-system rules with a baseline`, merge and push as `~/Projects/Personal/home/docs/projects-conventions.md:17` says.
