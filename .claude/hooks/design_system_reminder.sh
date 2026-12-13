#!/usr/bin/env bash
# PostToolUse (Edit|Write): after an edit to a token file or a shared component,
# remind Claude once per file per session to keep DESIGN.md true. Never blocks.

command -v jq >/dev/null 2>&1 || exit 0

INPUT_JSON="$(cat)"
FILE_PATH="$(printf '%s' "$INPUT_JSON" | jq -r '.tool_input.file_path // empty' 2>/dev/null)"
SESSION_ID="$(printf '%s' "$INPUT_JSON" | jq -r '.session_id // "none"' 2>/dev/null)"

[[ -z "$FILE_PATH" ]] && exit 0
# In a worktree session of the desktop app CLAUDE_PROJECT_DIR is the main checkout,
# so the root comes from the edited file's own checkout.
ROOT="$(git -C "$(dirname "$FILE_PATH")" rev-parse --show-toplevel 2>/dev/null)" || ROOT="${CLAUDE_PROJECT_DIR:-}"
REL="${FILE_PATH#"$ROOT"/}"

case "$REL" in
  src/app/globals.css)
    NOTE="You edited a token home. If a token was added, renamed or removed, update its section in DESIGN.md and /designsystem (src/app/designsystem/)." ;;
  src/app/lib/motion.ts)
    NOTE="You edited the motion home. If a duration, easing or stagger name changed, update DESIGN.md section 8 and the motion rows on /designsystem (src/app/designsystem/)." ;;
  src/components/ui/*)
    NOTE="You edited a ui/ primitive. If one was added, renamed or removed, update DESIGN.md section 9 and show it on /designsystem (src/app/designsystem/)." ;;
  src/app/components/*|src/app/sections/*|src/components/experiment/*)
    NOTE="You edited a shared component. If one was added, renamed or removed, update DESIGN.md section 9 and show it on /designsystem (src/app/designsystem/)." ;;
  *) exit 0 ;;
esac

# One marker file per session lists the files already reminded.
# If the temp folder cannot be written, remind every time.
MARKER="${TMPDIR:-/tmp}/claude-design-reminder-${SESSION_ID//[^A-Za-z0-9_-]/_}"
if grep -Fxq -- "$REL" "$MARKER" 2>/dev/null; then
  exit 0
fi
{ printf '%s\n' "$REL" >>"$MARKER"; } 2>/dev/null

jq -cn --arg ctx "$NOTE Rules: .claude/rules/design-system.md." \
  '{hookSpecificOutput: {hookEventName: "PostToolUse", additionalContext: $ctx}}'
exit 0
