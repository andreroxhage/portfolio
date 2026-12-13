# 05 · Showcase page, dev only (Opus)

## Why

One page that shows every token and component live, in light and dark, is the fastest way to see what exists before building something new, and to see what a token change does. It is for looking: rules stay in `DESIGN.md`. It answers 404 in production, so the public site does not change.

## Non-negotiables

- `CLAUDE.md:85` — a push to `main` publishes: the route must be 404 in a production build, and absent from nav and sitemap.
- `CLAUDE.md:107` — the page renders the real components and reads the real tokens; it defines no styles of its own beyond layout.
- `.claude/rules/core.md:5` — no change to existing components, `globals.css` or other routes.
- `CLAUDE.md:102`, `CLAUDE.md:103` — the page's own markup follows squircle and reduced-motion rules.
- `~/Projects/Work/Clients/CLAUDE.md:13` — do not open the reference client repo.

## Read first

- `plans/2026-12-13-design-system-setup/00-index.md` (§0 part 5)
- expected by then: the new `DESIGN.md` (Components section), `.claude/rules/design-system.md`, `eslint/design-rules.js`
- `src/app/globals.css`, `src/app/layout.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/contexts/ThemeContext.tsx`
- `src/components/ui/`, `src/app/components/ProjectLayout.tsx`, `src/app/components/ListRow.tsx`, `src/app/lib/motion.ts`

## Design — one message, then ask, then build

Run as an `andre-run-ui` unit. One message, numbered decisions, each naming the file it lands in:

1. The sections, in the order of the map: colours (swatches read from CSS variables, so no value is typed), type hierarchy, radius scale, elevation, motion durations, then each component with its name, its file and one "use" line.
2. The production gate: `notFound()` when `process.env.NODE_ENV === 'production'`, in new: `src/app/designsystem/page.tsx`, plus `robots: { index: false }`. Check the Next.js 15 docs for `notFound` in a static route before writing it.
3. Which components need props or context to render alone (project hover context, video, three.js scenes) and whether each is shown, shown as a static frame, or listed by name only.
4. Small local helpers (a row, an example frame) that stay in `src/app/designsystem/`.

## Ask me

1. For each component in decision 3 that cannot render alone: show a static frame or list by name only.

Ask nothing else.

## Build

- new: `src/app/designsystem/page.tsx` and helper files in the same folder
- `DESIGN.md` and `.claude/rules/design-system.md`: one line each ("a new token, component or variant is also shown on `/designsystem`")
- `.claude/hooks/design_system_reminder.sh`: add the showcase to the notes

## Verify before you show me

```bash
npm run build && npm run lint && npx tsc --noEmit; echo "exit $?"
```
```bash
(npm run start >/dev/null 2>&1 &) ; sleep 5; curl -s -o /dev/null -w '%{http_code}\n' localhost:3000/designsystem; curl -s localhost:3000/sitemap.xml | grep -c designsystem; kill %1 2>/dev/null || pkill -f 'next start'
```
```bash
git diff --stat main -- src ':!src/app/designsystem' | wc -l
```

Expected: `exit 0`; `404` then `0`; `0`. In `npm run dev` the route answers 200; take light and dark screenshots at 1440 and 390 and read the browser console (no errors).

## Then stop

Show the four screenshots. Worktree branch `feat/designsystem-page`. After my yes: commit as `feat: add a dev-only design system page`, merge and push as `~/Projects/Personal/home/docs/projects-conventions.md:17` says.
