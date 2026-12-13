# Decisions live in docs/decisions

Date: 2026-12-13 · Status: active

## Decided

Decisions are files in `docs/decisions/`, one each, tracked in git. The rest of `docs/` stays ignored. `.gitignore` does this with two lines: `docs/*` ignores what is inside the folder, and `!docs/decisions/` brings this one back. Ignoring `docs/` itself would not work, because git cannot re-include a path inside an ignored folder.

## Why

Reasons were nowhere before. `DESIGN.md` says what to do, and a session that does not know why a rule exists will remove it at some point. The files must be tracked so that a fresh checkout or a worktree has them.

## Rejected

- A "why" column in `DESIGN.md`: it makes the map long and mixes two kinds of text.
- An untracked folder: worktrees and other machines would not see it.
- Track all of `docs/`: it holds local working notes that do not belong in a public repo.
