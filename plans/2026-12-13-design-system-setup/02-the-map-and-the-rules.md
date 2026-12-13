# 02 · The map and the rules (Opus)

## Why

Today `DESIGN.md` repeats values that live in `globals.css`, the design rule is one sentence, and reasons for choices are nowhere. This item makes `DESIGN.md` a names-only map of tokens and components, adds two path-scoped rules and a decisions folder, and wires them into `CLAUDE.md`. No file under `src` changes, so nothing on screen can change.

## Non-negotiables

- `.claude/rules/core.md:5` — no edit under `src`.
- `DESIGN.md:3` — it stays the single source of truth; this item changes its form, not what it decides.
- `CLAUDE.md:102`, `CLAUDE.md:103` — squircle and reduced motion stay rules; carry them over.
- `CLAUDE.md:110` — behavior goes in `.claude/rules/`, not in long `CLAUDE.md` text.
- `.gitignore:66` — `docs/` is ignored; only `docs/decisions/` becomes tracked.
- `~/Projects/Work/Clients/CLAUDE.md:13` — write every rule in this repo's own words and examples; do not open the reference client repo.

## Read first

- `plans/2026-12-13-design-system-setup/00-index.md` (§0 parts 1, 2, 6, 7)
- expected by then: `plans/2026-12-13-design-system-setup/inventory.md`
- `DESIGN.md`, `src/app/globals.css`, `CLAUDE.md`, `.claude/rules/design.md`, `.claude/rules/content.md`, `.gitignore`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. The new outline of `DESIGN.md`: which of the nine sections stay, merge or go; where each value's home is named (file and block); a Components section that lists each component with its file and one "use" line. Section 9's recipes: keep as class names or drop.
2. The token policy per kind (colour, radius, type, size, motion): strict or relaxed, and why, for this repo. Lands in new: `.claude/rules/tokens.md`.
3. Where radius values live. `DESIGN.md:278` is their only home today, and a names-only map removes it. Reason between: (a) the map keeps this one table as the declared home, (b) additive `@theme` names in `globals.css` with the same values. Say what each costs.
4. The path globs for the two rules, and what the old `.claude/rules/design.md` becomes (renamed to `design-system.md`, or kept as a pointer).
5. The first decision files: one per owner's answer in the index §0, plus decision 3. Format: Decided, Why, Rejected, about 150 words.
6. The `.gitignore` change that tracks `docs/decisions/` while the rest of `docs/` stays ignored (an ignored folder cannot be re-included; show the exact lines).
7. `CLAUDE.md` edits: a short "The design system" section that points at the map, the rules and the decisions folder; a "Check a change" list; the residuals from the inventory.

## Ask me

1. Radius: option (a) or (b) from decision 3.

Ask nothing else.

## Build

After my yes, switch to Opus. Files:

- `DESIGN.md` (rewrite as the map)
- new: `.claude/rules/design-system.md`, new: `.claude/rules/tokens.md` (ends with a do / don't table of cases from the inventory)
- `.claude/rules/design.md` (per decision 4), `.claude/rules/content.md` (line 11 only)
- new: `docs/decisions/README.md` and the first decision files
- `.gitignore`, `CLAUDE.md`

Do not touch `src/`, `eslint.config.mjs`, `.claude/settings.json` or `.claude/hooks/`. If decision 3 is (b), stop: that edit to `globals.css` gets its own approval.

## Verify before you show me

```bash
git diff --stat main -- src | wc -l
```
```bash
grep -cE 'oklch\(|#[0-9a-fA-F]{6}\b' DESIGN.md
```
```bash
git check-ignore docs/decisions/README.md; git check-ignore docs/experiment-page-template.md
```
```bash
npm run lint && npx tsc --noEmit
```

Expected: `0`; `0`; the third prints only `docs/experiment-page-template.md`; the fourth exits 0. Every token name in the new `DESIGN.md` exists in `globals.css` (grep each; list any miss).

## Then stop

Show the new `DESIGN.md` outline, both rules and the decision file names. Work in a worktree branch `docs/design-system-map`. After my yes: commit as `docs: make DESIGN.md a map and add design-system rules`, then merge and push as `~/Projects/Personal/home/docs/projects-conventions.md:17` says. Then tell me to re-date item 03 of `plans/2026-12-13-transcript-side-project/`.
