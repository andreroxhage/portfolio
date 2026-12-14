# 05 · Showcase visuals (Opus 5.5 high)

## Why

Raw window captures look like documentation. The owner wants the app window shown on designed background cards (gradients or textures) that extend the portfolio's look in a new, more creative direction, as stills and short videos. This item picks that direction with the owner, then produces web-ready media for every slot in the page.

## Non-negotiables

- `CLAUDE.md:128` — `DESIGN.md` names what exists; values live in `src/app/globals.css` and `src/app/lib/motion.ts`.
- `.claude/rules/design-system.md:21-27` and `docs/decisions/2026-12-13-content-pages-are-free-ground.md` — on a content page new layouts and visuals are welcome and stay in that page's file; colour, radius, squircle and reduced motion stay strict, and lint checks them.
- `DESIGN.md:334` — "No textures or complex gradients" is a shared-UI rule. The owner asked for gradient backgrounds, so they are allowed on this content page under free ground, either baked into the media assets or built in CSS from tokens only (`var(--token)`, no colour literal). Record this choice in `docs/decisions/` so a later session does not undo it.
- `DESIGN.md:183`, `:185` — `rounded-[20px]` for media containers, `rounded-[40px]` for video previews, each with `corner-squircle`.
- `CLAUDE.md:129`, `:130` — squircle with explicit radius; reduced motion gets posters only, no video request (the pattern in `varv.tsx` around line 276).
- `DESIGN.md:120`, `:127` — backgrounds are not green and not chart colours, so green keeps meaning clickable.
- `.claude/rules/content.md:15` — alt text for every still and poster.
- `~/Projects/Personal/transcribe/docs/PRODUCT.md:54` — only item 02's footage; nothing from the owner's library.

## Read first

- `~/Documents/transcript-footage/SHOTS.md`, `contact-sheet.png`, `raw/` (from item 02)
- `src/app/work/experiment/[slug]/content/varv.tsx` (how `ProgressiveMedia` and light/dark video variants are used)
- `src/app/components/ProgressiveMedia.tsx`, `src/app/hooks/useVideo.ts`
- `public/resource/projects/varv/` (file naming: `*-dark.mp4`, `*-light-poster.webp`)
- `~/Projects/Personal/transcribe/docs/DESIGN.md` (the app's own look, so the background suits it: warm plate, one coral)
- `~/.claude/skills/animate/SKILL.md`, `~/.claude/skills/impeccable/SKILL.md`

## Design — one message, then ask, then build

Run this part on Opus 5.5 high (Run settings). One message, numbered decisions, each naming the file it lands in:

1. Three background directions, each shown as a real composite of one still from `raw/` (a published artifact or a page under `~/Documents/transcript-footage/directions/`): what the background is (gradient, grain, a large crop of the app's own parts), how it changes between light and dark, the window's shadow and scale.
2. How the background relates to the portfolio's system (warm neutrals, earth tones, `DESIGN.md:29`) and to Transcript's coral without turning green or coral into decoration; for any CSS part, the token names it uses.
3. Video treatment: window static on the background, or a slow camera move; loop length; whether a cursor stays.
4. The production path: compose with HTML/CSS and record, or ffmpeg overlay on a rendered background. Pick one and say why.
5. Files per slot (`new: public/resource/projects/transcript/`): name, size, format (MP4 H.264 + WebP poster, light and dark), and a weight budget per file.

## Ask me

1. Which direction, and any change to it.
2. The video treatment (3).

Ask nothing else. Then produce in the same session.

## Build

Open `.claude/rules/design-system.md` and `.claude/rules/tokens.md` with the `Read` tool first (`CLAUDE.md:79`). Add `new: docs/decisions/2026-12-<dd>-transcript-showcase-backgrounds.md` for the gradient choice.

On a worktree branch from `feat/transcript-page`. Produce every file from decision 5, then replace the placeholder boxes in `src/app/work/experiment/[slug]/content/transcript.tsx` with `ProgressiveMedia` (or the new system's media component), set the registry's `posterImage` for the home card, and write alt text. Keep the composition source (HTML or script) in `~/Documents/transcript-footage/compose/`, not in the repo.

## Verify before you show me

```bash
du -h public/resource/projects/transcript/* | sort -h | tail -5
```

Expected: no file over its budget from decision 5.

```bash
for f in public/resource/projects/transcript/*.mp4; do ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height -of csv=p=0 "$f"; done
```

Expected: `h264` and the sizes from decision 5.

```bash
npm run build && npm run lint && npx tsc --noEmit
```

Expected: all three pass.

With Playwright: the page at 390 and 1440, light and dark; then with reduced motion emulated, confirm no `.mp4` request in the network log.

## Then stop

Show the screenshots and the file list with sizes. After my yes: merge into `feat/transcript-page`, push, give me the preview URL. Commit style `feat: …`. No push to `main`.
