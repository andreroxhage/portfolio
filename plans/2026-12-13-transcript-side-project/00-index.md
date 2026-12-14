# Transcript as a side project on the portfolio — prompt set, 2026-12-13

Root: `~/Projects/Personal/portfolio` · Orientation: `CLAUDE.md`, `.claude/rules/{core,content,design}.md`, `.claude/skills|agents|hooks|commands` listings, `.mcp.json`, `DESIGN.md`, `src/app/types.ts`, `src/app/data/experiments.ts`, `ExperimentPageClient.tsx`, `RepoLink.tsx`, `content/varv.tsx`; Transcript's `README.md`, `docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/ROADMAP.md`, `docs/sprints/S53-ship.md`; Goldfish (MacWhisper visits 2026-11-06, the transcribe repo history); the Claude memory indexes under `~/.claude/projects/*/memory/`. No `plans/claude-setup-audit-*/REPORT.md` exists and the `audit-claude-setup` skill is not installed, so no audit was run (residuals found by hand are in §1). · Window: 2026-12-14 to 2026-12-27

## 0 · Background, goal, scope

**Background (for the page's story; every fact has a source).**

- On 2026-11-06 André looked at MacWhisper and its €65 Pro upgrade (Goldfish snapshots `dd17acd1…`, `02d7e035…`). The same day the first commit landed: "Transcribe Swedish meetings offline with named speakers and a local summary" (`~/Projects/Personal/transcribe`, `git log --reverse`).
- The need came from André's own work: client meetings, UX research interviews, adviser conversations that must be shared without names, and voice memos (`~/Projects/Personal/transcribe/docs/PRODUCT.md:11`). Positioning: "A simpler MacWhisper", correctness over speed (`docs/PRODUCT.md:24`).
- Made with Ludwig Cederberg (`~/Projects/Personal/transcribe/README.md:51`).
- How André worked, as a designer who is also the only user (`docs/PRODUCT.md:52`):
  - 444 commits from 2026-11-06 to 2026-12-12, run as sprints S1 to S56, each a written plan handed to agent sessions (`docs/ROADMAP.md`).
  - Tried a look and threw it away: the Aurora theme (S6, `ROADMAP.md:36`) gave way to "the Instrument", picked on a design canvas on 2026-11-25 (S21, `ROADMAP.md:44`; `docs/DESIGN.md`).
  - Held the build to the drawings: 79 boards checked 1:1 by a script (S33, `ROADMAP.md:55`).
  - Wrote the taste down as rules: "Show, don't explain" after "a bad pattern of overexplaining" (`docs/DESIGN.md:34`).
  - Measured instead of guessing: naming a speaker went from 85 ms to 6 ms a key (S39, `ROADMAP.md:59`).
  - Cut scope: deleted the iPhone app (S46, `ROADMAP.md:66`), renamed Transcribe to Transcript (S45, `ROADMAP.md:65`).
  - Tested privacy on André's own real transcripts, found leaks, fixed them (S54 and S55, `ROADMAP.md:74-75`).
  - Shipped v1.0.0 on 2026-12-13: a signed zip, not notarized by choice (`docs/sprints/S53-ship.md:3`, `:16`; `gh release view -R andreroxhage/transcript`).

**Goal.** A side-project page at `/work/experiment/transcript` that says why and how André built Transcript, shows it in real use, and lets a Mac visitor download v1.0 from the top of the page.

**In scope.** Registry entry and page copy; a reusable header with a primary Download CTA (fetches the newest release zip) and a GitHub link; screenshots and screen recordings of real use (Claude drives the app with generated audio), shown as app windows on designed background cards; the home grid card; metadata.

**Out of scope.** Changes to the Transcript app; the site-wide brand and design-system work (the owner runs it in parallel); download analytics; a separate marketing site.

## 1 · Constraints ledger

- `CLAUDE.md:68` — To add a page: registry entry → `content/<slug>.tsx` → register in the route's `content-map.ts`. Experiment pages follow `docs/experiment-page-template.md`.
- `CLAUDE.md:69` — The project grid on home is desktop-only by design.
- `CLAUDE.md:85` — Vercel auto-deploys from `main`: a push to `main` publishes.
- `CLAUDE.md:86` — Every push to a non-main branch creates a Vercel preview URL.
- `CLAUDE.md:88` — Pre-deploy checklist: `npm run build && npm run lint && npx tsc --noEmit`.
- `CLAUDE.md:81` — Visual verification via Playwright MCP.
- `CLAUDE.md:101` — Follow `DESIGN.md` for all visual and styling decisions.
- `CLAUDE.md:102` — `corner-squircle` with explicit rounded classes on curved surfaces.
- `CLAUDE.md:103` — Respect reduced motion for all animation work.
- `.claude/rules/core.md:5` — Keep changes scoped; no unrelated refactors.
- `.claude/rules/core.md:8` — Verify changed behavior with an explicit check.
- `.claude/rules/content.md:11` — Follow the personal-voice skill for all user-facing copy.
- `.claude/rules/content.md:12` — Edit the registries in `src/app/data/` before hardcoding copy.
- `.claude/rules/content.md:14` — Keep metadata aligned (`generateMetadata` reads registry title/subtitle).
- `.claude/rules/content.md:15` — Semantic HTML, accessible labels and alt text.
- `DESIGN.md:104` — Green means clickable; nothing that can't be clicked is green.
- `DESIGN.md:194` — Primary button: `bg-primary text-primary-foreground`, `corner-squircle`, hover `bg-primary-600`.
- `DESIGN.md:287` — XL radius 40px for video previews.
- `DESIGN.md:369` — 44px minimum for interactive elements.
- `~/Projects/CLAUDE.md` → `~/Projects/Personal/home/docs/projects-conventions.md:16` — In `Personal/**`, commit and push when a change is done, without asking.
- `~/Projects/Personal/home/docs/projects-conventions.md:17` — No pull requests in `Personal/**`; work in a worktree on its own branch; ask first only at an owner gate.
- `~/Projects/Personal/transcribe/docs/PRODUCT.md:54` — Real recordings live only in the owner's library folder and must not be copied anywhere.
- `~/Projects/Personal/transcribe/README.md:51` — Credit: "made by André Roxhage and Ludwig Cederberg".
- `~/Projects/Personal/transcribe/README.md:26-27` — Needs a Mac with Apple silicon and macOS 26 or later.
- `~/Projects/Personal/transcribe/docs/sprints/S53-ship.md:16` — Not notarized: first open needs Open Anyway.
- Residual — `docs/experiment-page-template.md` is cited by `CLAUDE.md:68` and `.claude/rules/content.md:13` but does not exist (`docs/` is gitignored, `.gitignore:66`). Use `content/varv.tsx` as the pattern until it is restored.
- `~/.claude/skills/personal-voice/SKILL.md:55-62` — storytelling flow: the problem, what I did, what changed, what I learned.
- `~/.claude/skills/personal-voice/SKILL.md:71-76` — simple punctuation, no em-dashes; past tense for what I did, present for how I work.
- `~/.claude/skills/personal-voice/SKILL.md:67-69` — the CS plus psychology bridge: show it, don't force it.
- `~/.claude/skills/taste-skill/SKILL.md:228` — one label per CTA intent: the Download button has the same label everywhere on the page.
- `src/components/experiment/Prose.tsx:6-8` — `Lead`, `P`, `SectionHeading` keep one reading rhythm across the short-form pages (the stand-in for the missing template).
- Residual — `.claude/rules/content.md:11` points to `.claude/skills/personal-voice/SKILL.md`, which is not in the repo; the skill is at `~/.claude/skills/personal-voice/SKILL.md`.
- Owner, 2026-12-13 (this planning chat) — The page goes live only after v1.0.0 (now out). The Download button downloads the newest release's zip directly, not a GitHub page (owner, follow-up the same day): the site looks up the latest `Transcript-*.zip` asset, so a new release needs no site change. The GitHub link stays next to it. The header is a reusable registry field. Claude drives the app for footage. Videos show the app window on designed backgrounds. The brand and design system are being restructured in parallel; the plan may be re-planned when that lands. Follow-up answers: Download goes through a small site route that redirects to the newest zip; the story leads with how André works as a designer; Transcript is the first side project on the home grid; every mock meeting and project in the footage is English and realistic; 04 and 05 start only after the design-system work lands (via 03).

**Branching for this set.** `CLAUDE.md:85` makes a push to `main` a public launch, so every item merges into one integration branch, `feat/transcript-page` (pushed, for preview URLs per `CLAUDE.md:86`). Only item 06 pushes to `main`, at the launch gate.

## 2 · Items

| N   | Item                               | Model        | Orchestration                                  | Date                                                   | Depends on                 | Verification                                                                                                         |
| --- | ---------------------------------- | ------------ | ---------------------------------------------- | ------------------------------------------------------ | -------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 01  | Story and copy                     | Opus         | Single session (`andre-run-content`)           | 2026-12-14                                             | —                          | build/lint/tsc pass; page renders on the preview URL with prose and media slots                                      |
| 02  | Footage of real use                | Opus         | Single session, computer use                   | 2026-12-15                                             | —                          | raw PNG/MOV per shot in the footage folder; owner approves the contact sheet                                         |
| 03  | Re-sync with the new design system | Sonnet       | Single session, read-only                      | now (design system merged: PR #29, `677cdbb`)           | owner's design-system work | a diff report of items 04–06 against the new docs, owner says go                                                     |
| 04  | Download header                    | Fable → Opus | Single session, `/model` switch after approval | 2026-12-17                                             | 03                         | build/lint/tsc pass; `/api/download/transcript` answers 302 to the newest `.zip`; Playwright shots of header at 375/1280 in light and dark; existing experiment headers unchanged |
| 05  | Showcase visuals                   | Fable → Opus | Single session, `/model` switch after approval | 2026-12-18                                             | 02, 03                     | encoded MP4 + posters under `public/resource/projects/transcript/`; reduced-motion shows posters only                |
| 06  | Assemble and launch                | Opus         | Single session                                 | 2026-12-19                                             | 01, 04, 05                 | full checklist passes; owner approves preview; push to `main`                                                        |

## Run settings (binding, owner 2026-12-13)

Run as a sprint chain by a conductor session (`andre-session-loop`). These settings win over §2 and §3 where they differ.

| Unit | Skill | Model | Effort |
|---|---|---|---|
| 01 Story and copy | `andre-run-content` | Opus 5.5 | medium |
| 02 Footage of real use (computer use) | `andre-run-ui` | Opus 5.5 | high |
| 03 Re-sync with the design system | conductor does it itself, read-only | Opus 5.5 | medium |
| 04 Download header | `andre-run-ui` | Opus 5.5 | high |
| 05 Showcase visuals | `andre-run-ui` | Opus 5.5 | high |
| 06 Assemble and launch | `andre-run-ui` | Opus 5.5 | medium |

- One fresh session per unit, in table order, started by the conductor with `start_session` (model and effort from the table, own worktree). The brief points at the unit's plan file by its path and says to follow it exactly, gates included.
- Fable is replaced by Opus 5.5 high wherever a plan says "Fable → Opus". No `/model` switch is needed.
- Every unit merges into `feat/transcript-page`. No pull requests. Only 06 pushes to `main`, after the owner says "launch".
- Owner gates are the "Ask me" sections in each plan. The unit session asks the owner there and records the result and the owner's answers in the plan's file, under "Changed during execution".
- 03 changes plan files 04–06 only. The owner sees its diff before 04 starts.
- After each unit the conductor reads its diff, runs its "Verify" commands itself, then starts the next unit, and confirms with `get_session` that the new session runs with the right effort.
- **Autonomous mode (owner, 2026-12-13: "assume what I want and don't ask questions… in the end of the sprints I might want to iterate instead").** Units do not stop at "Ask me". Each takes its own recommended option, records it under "Changed during execution" in its plan as "assumed (autonomous mode)", and continues to merge into `feat/transcript-page`. A unit that truly needs an answer asks the conductor, who answers for the owner. The one gate left is 06's push to `main`: it waits for the owner's "launch". The owner iterates on the result after 06's preview.
- The conductor can start a session only on a turn the owner began, or on the event turn right after a unit ends. Otherwise it shows a card and says so in one line.

## 3 · Model and orchestration reasoning

- 01: the facts are pinned in §0 and the pattern in `varv.tsx`; it is writing in a known voice, so Opus with `andre-run-content`.
- 02: the shot list is pinned in the prompt; the work is careful computer use and file handling, so Opus in one session.
- 03: pure reading and comparing docs, so Sonnet.
- 04: a real UI choice (CTA hierarchy, Mac-only on mobile, requirements line) on a design system that is moving, so Fable designs, Opus builds.
- 05: the most open creative choice in the set (backgrounds, framing, motion), so Fable designs with options, Opus produces.
- 06: integration and checks with a fixed list, so Opus.

## 4 · Sequence rationale

01 and 02 touch nothing the design-system work will change, so they start now and can run on the same days. 03 waits for the owner's design-system work and turns any change into edits to 04–06 before they run. 04 and 05 are design-gated and get one day each. 06 is last because it needs the copy, the header and the media, and it is the only item that publishes.

## 5 · Existing tasks — proposed merges

No `--project` was given, so Todoist was not read. Proposed new tasks:

| Task                                             | Due        | Status   |
| ------------------------------------------------ | ---------- | -------- |
| 01 · Story and copy (Opus)                       | 2026-12-14 | proposed |
| 02 · Footage of real use (Opus)                  | 2026-12-15 | proposed |
| 03 · Re-sync with the new design system (Sonnet) | 2026-12-16 | proposed |
| 04 · Download header (Fable → Opus)              | 2026-12-17 | proposed |
| 05 · Showcase visuals (Fable → Opus)             | 2026-12-18 | proposed |
| 06 · Assemble and launch (Opus)                  | 2026-12-19 | proposed |

## 6 · Open questions for the owner

- Ludwig's credit on the page: the plan assumes "Made with Ludwig Cederberg" in the lead and the end callout, matching `README.md:51`. Ask Ludwig before launch if a link to a profile is wanted.

## Changed during execution

- 2026-12-13 · 03 done by the conductor: plans 04–06 re-synced to the design system from PR #29 (`677cdbb`): new line citations, 1440/390 checks, shared-UI rules for the header (map, `/designsystem`, `docs/decisions/`), gradient backgrounds allowed on the content page under "free ground", Fable replaced by Opus 5.5 high. Owner: "Approve 03".
