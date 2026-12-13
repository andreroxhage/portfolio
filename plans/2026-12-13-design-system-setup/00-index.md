# A design system setup around the portfolio's tokens and components — prompt set, 2026-12-13

Root: `~/Projects/Personal/portfolio` · Orientation: `CLAUDE.md`, `.claude/rules/{core,content,design}.md`, `.claude/settings.json`, `.claude/hooks|agents|commands|skills` listings, `.mcp.json`, `.gitignore`, `eslint.config.mjs`, `components.json`, `DESIGN.md`, `src/app/globals.css`, `src/app/lib/motion.ts`, the `src` file list, `plans/2026-12-13-transcript-side-project/`, `~/Projects/Personal/home/docs/projects-conventions.md`. The reference setup (a client repo) was read for its method only. No `plans/claude-setup-audit-*/REPORT.md` exists and no audit was run; item 01 does the inventory instead. · Window: 2026-12-14 to 2026-12-22

## 0 · Goal, scope, the method to mirror

**Goal.** Adding or changing UI in the portfolio stays coherent because the repo itself says what exists, refuses what breaks the system, and reminds a session to keep the map true.

**In scope.** Docs, rules, lint, one hook, one dev-only page, a decisions folder. Item 06 replaces raw style values with existing tokens.

**Out of scope.** New or changed token values in `src/app/globals.css`. Changes to how any page looks. The client repo's names, copy, tokens or decisions: nothing from it is copied, and no session opens it.

**The method, in this plan's own words** (seven parts; each item builds one or two):

1. **A map, not a copy.** `DESIGN.md` names every token and component and says what each is for. It holds no values. A value has one home (`globals.css`), so a change is made in one place.
2. **Rules that load by path.** A short design-system rule loads when a session touches UI files: find before you build, tokens only, keep the map true. A second rule is the one home of the token policy: how strict per kind (colour, radius, type, size), when a value becomes a token, what to check before removing one. It ends with a do / don't table of real cases from this repo.
3. **Lint that refuses.** The do's and don'ts that can be checked by pattern are ESLint rules with a message that names the fix.
4. **A hook that reminds.** After an edit to a token file, a `ui/` primitive or a shared component, a hook adds one line to the session's context: what else must change (map, showcase). Once per file per session. It never blocks.
5. **A showcase page.** One route shows every token and component live, light and dark. It is for looking; rules and reasons stay in `DESIGN.md`.
6. **Decisions, one file each.** `<date>-<slug>.md` with Decided, Why, Rejected, about 150 words. A later decision never edits an earlier one; it marks it superseded.
7. **A "check a change" list.** The commands and the pages to look at before saying a UI change is done.

**Owner's answers (2026-12-13).** `DESIGN.md` becomes a names-only map. The showcase page is dev only. Existing raw values are baselined now and fixed in a later item. Decisions are tracked in `docs/decisions/`.

## 1 · Constraints ledger

- `CLAUDE.md:101` — Follow `DESIGN.md` for all visual and styling decisions.
- `CLAUDE.md:102` — `corner-squircle` with explicit rounded classes on curved surfaces.
- `CLAUDE.md:103` — Respect reduced motion for all animation work.
- `CLAUDE.md:107` — Reuse existing patterns before inventing new abstractions.
- `CLAUDE.md:108` — Minimal, targeted edits over broad refactors.
- `CLAUDE.md:110` — Shared Claude behavior lives in `.claude/rules/`.
- `CLAUDE.md:81` — Visual verification via Playwright MCP.
- `CLAUDE.md:85` — Vercel auto-deploys from `main`: a push to `main` publishes.
- `CLAUDE.md:88` — Pre-deploy checklist: `npm run build && npm run lint && npx tsc --noEmit`.
- `CLAUDE.md:97` — `docs/` is gitignored (residual: item 02 un-ignores `docs/decisions/` only).
- `.claude/rules/core.md:3` — `npm run lint` and `npx tsc --noEmit` are the default gates.
- `.claude/rules/core.md:5` — Keep changes scoped; no unrelated refactors.
- `.claude/rules/core.md:6` — Follow the naming and patterns of the touched area.
- `.claude/rules/core.md:8` — Verify changed behavior with an explicit check.
- `.claude/rules/design.md:3` — The design rule loads for `src/**/*.{ts,tsx,js,jsx,css}`.
- `.claude/rules/content.md:11` — Residual: points at `.claude/skills/personal-voice/SKILL.md`, which is not in the repo (the skill is global).
- `.gitignore:66` — `docs/` is ignored; git ignores case here, so `DOCS/` is the same folder.
- `DESIGN.md:3` — "Single source of truth for all visual and styling decisions."
- `DESIGN.md:278` — The radius scale: nine named sizes, used as bracket classes with `corner-squircle`. They have no token in `globals.css`.
- `~/Projects/Personal/home/docs/projects-conventions.md:16` — In `Personal/**`, commit and push when a change is done.
- `~/Projects/Personal/home/docs/projects-conventions.md:17` — No pull requests; work in a worktree, `git fetch origin && git merge origin/main`, then `git push origin HEAD:main`.
- `~/Projects/Work/Clients/CLAUDE.md:13` — Never copy client material into other repos.
- `git log — commit subjects are `type: summary` (`chore:`, `fix:`, `content:`)`.

## 2 · Items

| N | Item | Model | Orchestration | Date | Depends on | Verification |
|---|---|---|---|---|---|---|
| 01 | Inventory and baseline | Sonnet | Single session, read-only | 2026-12-14 | — | Counts in the report match the grep commands; screenshots exist |
| 02 | The map and the rules | Fable → Opus | Single session, `/model` switch after approval | 2026-12-15 | 01 | `git diff --stat main -- src` is empty; no value left in `DESIGN.md` |
| 03 | Lint rules with a baseline | Opus | Single session | 2026-12-16 | 01, 02 | `npm run lint` exits 0; a planted raw colour fails |
| 04 | Reminder hook and agents | Opus | Single session | 2026-12-16 | 02 | Hook prints one reminder, then nothing on the second run |
| 05 | Showcase page, dev only | Opus | Single session (`andre-run-ui`) | 2026-12-20 | 02 | 200 in dev, 404 after `npm run build && npm run start` |
| 06 | Replace raw values with tokens | Opus | Single session (`andre-run-ui`) | 2026-12-21 | 01, 03 | Baseline list is empty; screenshots match item 01's |
| 07 | Proof run | Sonnet | Single fresh session | 2026-12-22 | 02–06 | Report says which part fired for a small real change |
| 08 | Code review | Opus | Single session (`code-review --fix`) | after 07 | 01–07 | Build, lint and typecheck pass; `globals.css` unchanged |
| 09 | Design rules audit | Opus, high effort | Single session, read-only | after 08 | 08 | Every finding has a measurement and a batch; repo unchanged |
| 10 | Fixes A: colour, contrast and focus | Opus, high effort | Single session (`andre-run-ui`) | after 09 | 09 | One commit per finding on `design-system-fixes` |
| 11 | Fixes B: surfaces, radius, type and states | Opus, high effort | Single session (`andre-run-ui`) | after 10 | 10 | One commit per finding on `design-system-fixes` |
| 12 | Before and after presentation | Opus, high effort | Single session | after 11 | 08, 11 | One block per fix, four images each |

## 3 · Model and orchestration reasoning

- 01 — Reading, counting and reporting: Sonnet.
- 02 — The one real design gate: the shape of the map, the token policy, and where radius values live. Fable writes the design message, Opus builds after approval.
- 03 — The rules are pinned by item 02's do's and don'ts: Opus, one session.
- 04 — Pinned: one hook in the style of the existing ones, plus pointer edits in agents: Opus.
- 05 — Pinned by the map; a UI unit, so `andre-run-ui` gives screenshots and accessibility checks.
- 06 — About 48 spots in a handful of files; fewer than a workflow needs. One session with screenshot checks.
- 07 — Checking and reporting: Sonnet, in a fresh session so it has only what the repo gives it.

## 4 · Sequence rationale

- 01 first: every later item needs the exact lists and the "before" screenshots.
- 02 on 2026-12-15 so that item 03 of `plans/2026-12-13-transcript-side-project/` (re-sync with the new design system) can read the new `DESIGN.md` on 2026-12-16. That plan's ledger cites `DESIGN.md` line numbers, which 02 moves.
- 03 and 04 are small and touch different files; same day.
- 05 and 06 touch `src`. They wait until after the Transcript page launch (2026-12-19 in the other plan), so the two efforts do not edit the same components at once.
- One design-gated item only (02); the other plan has its gates on 17 and 18 December.

## 5 · Existing tasks — proposed merges

Todoist is not connected in this session, so nothing was read or written. Proposed new tasks:

| Task | Due | State |
|---|---|---|
| 1 · Inventory and baseline (Sonnet) | 2026-12-14 | proposed |
| 2 · The map and the rules (Fable → Opus) | 2026-12-15 | proposed |
| 3 · Lint rules with a baseline (Opus) | 2026-12-16 | proposed |
| 4 · Reminder hook and agents (Opus) | 2026-12-16 | proposed |
| 5 · Showcase page, dev only (Opus) | 2026-12-20 | proposed |
| 6 · Replace raw values with tokens (Opus) | 2026-12-21 | proposed |
| 7 · Proof run (Sonnet) | 2026-12-22 | proposed |

Existing: `plans/2026-12-13-transcript-side-project/03-resync-design-system.md` — re-date to 2026-12-16 (after item 02 here); its "Ask me" answer is `DESIGN.md`, `.claude/rules/design-system.md`, `.claude/rules/tokens.md`, `docs/decisions/`.

## 6 · Open questions for the owner

None open. One is asked inside item 02 (whether the radius scale gets `@theme` names or keeps its home in the map), because it needs item 01's findings.
