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

## Changed during execution

Status: done (2026-12-14), merged into `feat/transcript-page`. Autonomous mode: no design message, no gate; every choice below is "assumed (autonomous mode)".

- 2026-12-14 · decision 1 and Ask me 1: one direction, "desk light". A warm card with a soft lamp light top left, a clay glow behind the window low right, fine static grain, and a two-layer shadow under the window. Light: cream to clay. Dark: umber with a dim ember glow. No published direction boards.
- 2026-12-14 · decision 2: earth tones only, baked into the media. No green, no coral outside the window, no CSS gradient and no new token. Decision file: `docs/decisions/2026-12-14-transcript-showcase-backgrounds.md`.
- 2026-12-14 · decision 3 and Ask me 2: window static on the card, no camera move. Loops at the clip's own length (12 to 20 s). No cursor (02's background input has none). Poster is the clip's last frame, so reduced motion shows the result.
- 2026-12-14 · decision 4: ffmpeg overlay on a rendered background (`~/Documents/transcript-footage/compose/compose.sh`). The MOVs have no alpha, so the window's corners are cut with the alpha of a still of the same mode. Reproducible in about 40 s; no browser recording needed.
- 2026-12-14 · decision 5: card 1920 × 1200 (16:10), window 1600 × 950. Stills WebP q82, budget 150 KB (largest 115 KB). MP4 H.264, CRF 26, 30 fps, no audio, faststart, budget 1 MB (largest 842 KB). Every file has a light and a dark card; videos shot in one mode keep that window in both.
  - A `transcript-{light,dark}.webp` (09), B `transcribe-*` (07, light window), C `naming-*` (10, light window), D `summary-*.webp` (12), E `anonymize-*` (15, dark window), F `sample-*` (03, light window). Videos: `<name>-<theme>.mp4` and `-poster.webp`.
- 2026-12-14 · `PageVideo` moved from `varv.tsx` to `src/app/components/PageVideo.tsx` (`src` prop instead of `name`), since a second page uses it (`.claude/rules/design-system.md:26`). Added to `DESIGN.md` section 9 and `/designsystem`. Varv renders the same.
- 2026-12-14 · stills use a page-local `Still` in `transcript.tsx`: two images, the `.dark` class hides one, no theme state. Radius 20px for stills and videos, like varv's clips, so the page has one media edge (not 40px for videos).
- 2026-12-14 · home card `posterImage`: `transcript-light.webp`. `showInPreview` stays false for 06.
- 2026-12-14 · alt text rewritten for B and F to match the footage (B transcribes a file, F is Try a Sample). Captions untouched.
- 2026-12-14 · built inline, not by subagents: one script and three small file edits.
- 2026-12-14 · verified: lint (only the old `ProjectCardDesktop.tsx` warning), tsc and build pass. Playwright on the production build: 1440 and 390, light and dark; only the active theme's MP4s load; with reduced motion, 0 `<video>` and 0 `.mp4` requests. Shots in the conductor's notes folder, `05-shots/`.

### For 06

- Slot B's caption says "Record, stop, and the transcript is written offline", but the clip transcribes an existing file (record was dropped in 02). Reword the caption or accept it.
- Clip B (07) shows Whisper's raw output: "Speaker 1/2" and once "Tidual" for Tidewell. The stills show the fixed text.
- Set `showInPreview: true` at launch; the poster is in place.
- **2026-12-17, recapture (owner):** "we now need to redo the images of the applicatino". Asked where from: "Release first"
  (a new public release from main with the grey look, then capture from that build, so the Download and the screens match).
  Scope: "All 6 + 2 new" (transcript, transcribe, summary, naming, anonymize, sample, plus Find in Transcript and Agents in
  Settings). Background: "lets use the same beckground etc that the video uses for reuse" / "and coherense": the cards move
  from the curved microphone grille to the launch film's dark perforated plate.
- **2026-12-17, later (owner):** the dispatch session proposed capturing from the app's `dev` branch now. Owner: "Dev now"
  (replaces "Release first"). Screens are ahead of the v1.0.0 download until the next release; the shots the coming polish
  changes get retaken when it lands.
