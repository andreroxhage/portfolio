# 04 · Reminder hook and agents (Opus)

## Why

The map only helps if it stays true. After a session edits a token file, a `ui/` primitive or a shared component, a hook adds one line to its context: what else must change. It reminds once per file per session and never blocks. The repo's agents also get a pointer to the map and rules, so they follow the same system.

## Non-negotiables

- `.claude/rules/core.md:6` — bash with `jq`, like `.claude/hooks/format_and_lint_file.sh`; registered in `.claude/settings.json` beside the existing `PostToolUse` entry.
- `CLAUDE.md:110` — the hook text points at the rule; it does not restate it.
- `.claude/rules/core.md:5` — existing hooks and permissions stay as they are.
- `~/Projects/Work/Clients/CLAUDE.md:13` — do not open the reference client repo.

## Read first

- `plans/2026-12-13-design-system-setup/00-index.md` (§0 part 4)
- `.claude/settings.json`, `.claude/hooks/format_and_lint_file.sh`, `.claude/hooks/typecheck_on_stop.sh`
- expected by then: `.claude/rules/design-system.md`, `.claude/rules/tokens.md`, the new `DESIGN.md`
- `.claude/agents/frontend-dev.md`, `.claude/agents/evaluator.md`, `.claude/agents/design-discoverer.md`

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. The path patterns and the one-line note for each: `src/app/globals.css`; `src/components/ui/**`; `src/app/components/**` and `src/app/sections/**`; `src/app/lib/motion.ts`. Lands in new: `.claude/hooks/design_system_reminder.sh`.
2. How "once per file per session" is kept (a marker file in the temp folder, keyed by `session_id` and path) and what happens when the temp folder cannot be written (remind every time).
3. The output shape: JSON with `hookSpecificOutput.additionalContext`, exit 0 always. Check the current hook output format in the Claude Code docs before writing it.
4. The pointer lines for the three agents.

## Ask me

Nothing.

## Build

- new: `.claude/hooks/design_system_reminder.sh` (executable)
- `.claude/settings.json` (one more `PostToolUse` hook under the `Edit|Write` matcher)
- `.claude/agents/frontend-dev.md`, `.claude/agents/evaluator.md`, `.claude/agents/design-discoverer.md` (pointer lines only; the last one writes to `DOCS/`, which `.gitignore:66` ignores: say so, do not change it)

## Verify before you show me

```bash
S=probe-$RANDOM; IN="{\"session_id\":\"$S\",\"cwd\":\"$PWD\",\"tool_input\":{\"file_path\":\"$PWD/src/app/globals.css\"}}"; echo "$IN" | CLAUDE_PROJECT_DIR="$PWD" bash .claude/hooks/design_system_reminder.sh | jq -r .hookSpecificOutput.additionalContext; echo "$IN" | CLAUDE_PROJECT_DIR="$PWD" bash .claude/hooks/design_system_reminder.sh | wc -c
```
```bash
echo "{\"session_id\":\"x\",\"tool_input\":{\"file_path\":\"$PWD/README.md\"}}" | CLAUDE_PROJECT_DIR="$PWD" bash .claude/hooks/design_system_reminder.sh | wc -c; jq . .claude/settings.json > /dev/null && echo valid
```

Expected: the first prints one reminder line that names `DESIGN.md`, then `0`. The second prints `0` and `valid`. Then edit `src/app/globals.css` with a no-op in a real session and confirm the reminder shows once; revert the no-op.

## Then stop

Show the four notes and the settings diff. Worktree branch `chore/design-reminder-hook`. After my yes: commit as `chore: add a design-system reminder hook`, merge and push as `~/Projects/Personal/home/docs/projects-conventions.md:17` says.
