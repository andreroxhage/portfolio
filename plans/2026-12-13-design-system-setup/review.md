# Review — sprint 08 (2026-12-13)

Reviewed `main...design-system-setup` with the `code-review` skill (two fresh agents: standards and spec). Eleven `fix:` commits are now on the local branch `design-system-setup` (`8f8ddf0..7bd259a`). Nothing was pushed to `origin`; `main` is untouched.

## Verify

- `npm run build && npm run lint && npx tsc --noEmit` → `exit 0`. Lint: 0 errors, 15 warnings (14 named radii on the new baseline, 1 in `ProjectCardDesktop.tsx:70`).
- `git diff main...HEAD -- src/app/globals.css | wc -l` → `0`.
- Under `src`, the branch changes only `src/app/designsystem/` (3 files).
- Production build: `/designsystem` answers 404 with `noindex`; `/` and a detail page answer 200.
- No client name, client token name or copied text found in the diff (grep and the standards agent).
- DISPATCH rule 10: "Content pages are free ground" is in `.claude/rules/design-system.md:21-27`, the decision file exists, and no file contradicts it. Loose wording only: `frontend-dev.md:24` and `evaluator.md:15` repeat "find before you build" without the carve-out.

## The hook in a worktree (proof-run gap 1)

**Cause, proven.** In a worktree session of the desktop app, Claude Code reads the hook settings from the **main checkout** and sets `CLAUDE_PROJECT_DIR` to it. Test: a log line added to the worktree's copy of `block_dangerous_bash.sh` never ran; the same line in the main checkout's copy logged `CPD=/Users/andre/Projects/Personal/portfolio PWD=/Users/andre/Projects/Personal/portfolio`. The docs say the same (code.claude.com/docs/en/worktrees: project configuration is read "from the main checkout's root"). `CLAUDE.md` and `.claude/rules/` still load from the worktree.

So two things were wrong: `main` has no reminder hook yet, and the script compared the edited path with the main checkout's root, so a worktree file never matched.

**Fix** (`976555a`). `design_system_reminder.sh` and `format_and_lint_file.sh` take the root from the edited file's own checkout (`git -C <file's folder> rev-parse --show-toplevel`). `.claude/settings.json` needs no change: `$CLAUDE_PROJECT_DIR/.claude/hooks/…` is the right place, because the settings are read there too.

**Shown to fire.** With the branch's `settings.json` and the two scripts copied into the main checkout for one edit (restored at once, `git status` clean), an `Edit` of `src/components/ui/badge.tsx` in this worktree session returned the reminder "You edited a ui/ primitive…", and the format hook reformatted the line.

**What the owner must do.** Nothing more than the merge: the hooks start to work in worktree sessions when `design-system-setup` is on the branch the main checkout has checked out (`main`). Until then no worktree session gets the reminder.

## Findings fixed (one commit each)

| Commit | Finding |
| --- | --- |
| `976555a` | Hooks silent in worktree sessions (gap 1), see above |
| `8bdebdb` | Lint let named radii pass (gap 2). `tokens.md` refuses them, so a new rule `design/named-radius` errors on `rounded-sm` … `rounded-4xl`. The 9 files that use one are on a baseline of their own, so the colour rules stay errors there. Decision: `docs/decisions/2026-12-13-named-radii-are-refused.md` |
| `61823de` | Map rows did not name variants (gap 5): `Badge`, `Button`, `Separator` rows in `DESIGN.md` section 9 |
| `b0ce397` | Rules load only on a `Read` (gap 4): one line in `CLAUDE.md` |
| `6a75d25` | "Check a change" step 3 too heavy (gap 6): scaled to one page / a shared component / a token |
| `ba90ebe` | Showcase did not show every token: new Size section (`max-w-2.5xl`, `max-w-8xl`), the rest named |
| `781e9a4` | The motion reminder did not name the showcase, which lists the motion names |
| `24288f6` | Decisions index lacked two files (now three with the new one) |
| `1de62ba` | `DESIGN.md` sections 9 and 10 said "nothing in `src` uses them"; the showcase does |
| `6d8b497` | `tokens.md` exceptions lacked the `layout.tsx` `themeColor`, which lint exempts |
| `7bd259a` | Stale pointers: `DOCS/` in two agents, and the charts skill pointing at a `DESIGN.md` table and heading that no longer exist |

## Findings left, with the reason

For sprint 11 (visible changes):

1. `Badge` base is `rounded-md` with no `corner-squircle` (gap 3). Same family: the 14 named radii on the new baseline (`ProjectLayout.tsx`, `not-found.tsx`, the three `*PageClient.tsx`, `ui/badge|button|card|tabs.tsx`).
2. `Badge` and `Button` have a `destructive` variant, but `globals.css` has no `destructive` token, so the variant has no fill. Needs a token (owner's yes) or the variant removed.
3. `ProjectCardDesktop.tsx:70`: one lint warning left on purpose. No token has that shadow (`docs/decisions/2026-12-13-raw-values-left-after-sprint-06.md`).

For the owner to decide (not clearly wrong, or new scope):

4. `typecheck_on_stop.sh` still checks the main checkout in a worktree session. Not changed: a fresh worktree has no `next-env.d.ts`, so a correct check would fail on every stop there.
5. Lint gaps: `text-white` / `bg-black` (in `ui/button.tsx:15`, `ui/badge.tsx:16`, `work/project/[slug]/layout.tsx:49`), and the do/don't rows with no rule (`text-muted-foreground/70`, `text-accent` as text, `font-bold`, raw `duration:`). False positives are possible on strings like `'#decade'`.
6. `DESIGN.md:207` (44px touch target) and `:329` (icon sizes 16/20/24) are values with no other home.
7. Name-only showcase entries (`SimpleList`, `AtWorkSection`, `ElsewhereSection`, `Footer`, `PhotoCollage`, `ZoomParallax` and others): DISPATCH rule 3 default, not tested in a frame.
8. Sprint 04 edited the agent files more than "pointer lines only" (`design-discoverer.md` rewritten in part, `content-editor.md`, `frontend-dev.md`). They fix stale references; not reverted.
9. Decision texts: "48 values on a baseline" and "35 baselined radii" do not match the real baseline (2 files); two files have an extra heading and run over 150 words. Decisions are not edited after the fact.
10. The showcase's client chunk (about 51 kB) is built in production, though no 200 page serves it.
11. `devops-eng.md:36` names `.eslintrc.json`, which does not exist. Not in the diff.
12. Duplication by design: the radius scale is in `DESIGN.md`, `eslint/design-rules.js` and `Showcase.tsx`.

Recorded, no action:

- Commit `89e2ed0` is titled "refactor: replace raw style values with tokens" but only changes lint config (`layout.tsx` moved to the exemptions). History not rewritten.
- `npm run build` in a worktree needs placeholder values for `DATABASE_URL` and `CLOUDFLARE_R2_ACCESS_KEY_ID`, `_SECRET_ACCESS_KEY`, `_ENDPOINT` (no `.env` there). Placeholders are enough; never real credentials.
- A fresh worktree also lacks the gitignored `next-env.d.ts`; `npx tsc --noEmit` fails until it is copied or `next dev`/`build` has run.

## Screenshots

24 retaken from the production build (reduced motion, 1440×900 and 390×844, full page) and compared with `baseline/` pixel by pixel. All 24 have the same size. All 24 differ, by 0.01 % to 0.44 % of pixels, only in one band at the bottom of the first viewport (rows about 787–884), plus 1 pixel in `experiment-varv--light--1440`. Two causes seen in the crops: the baseline has the Next.js dev badge (it was taken on the dev server), and the nav pill shows "Find" without its menu icon in the baseline and with it now (a timing state of the pill). No file of those pages differs from `main`, so neither is a change from this branch.

## How to verify (owner)

1. `git log --oneline main..design-system-setup` shows 20 commits, the last eleven are `fix:`; `git diff main...design-system-setup -- src/app/globals.css` prints nothing.
2. With `.env` in place: `npm run build && npm run lint && npx tsc --noEmit; echo "exit $?"` → `exit 0`, 15 lint warnings.
3. `npm run dev`, open `/designsystem` in light and dark; then `npm run build && npm run start` and see it answer 404.
4. Add `className="rounded-xl text-[#ff0000]"` to any file under `src/app/designsystem/` and run `npm run lint`: two errors. Remove it.
5. After the merge to `main`, start a worktree session, edit a file in `src/components/ui/` and see the one-line reminder (once per file).
