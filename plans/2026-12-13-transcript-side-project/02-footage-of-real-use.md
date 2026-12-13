# 02 · Footage of real use (Opus)

## Why

The page should show Transcript doing real work, not mockups. Claude installs the public v1.0.0 build, feeds it believable English meetings from realistic made-up projects, spoken by generated voices, and captures clean window screenshots and screen recordings of each step. These are raw materials; item 05 frames them. The owner's own recordings and library are never touched.

## Non-negotiables

- `~/Projects/Personal/transcribe/docs/PRODUCT.md:54` — never open, show or copy the owner's real recordings or library.
- `~/Projects/Personal/transcribe/README.md:26-27` — Apple silicon, macOS 26.
- `~/Projects/Personal/transcribe/mac/build.sh:2-3` — `TRANSCRIBE_APP=<path> ./build.sh` builds and installs a copy of Transcript with its own bundle id, so its settings, library and window state are not the owner's. Use it: `TRANSCRIBE_APP="$HOME/Applications/Transcript Demo.app" ./build.sh` from `~/Projects/Personal/transcribe/mac`, without changing any tracked file there. No download, no Open Anyway. Never touch the owner's `~/Applications/Transcript.app`.
- Owner, 2026-12-13 (index §1) — Claude drives the app.
- Owner, 2026-12-13 (index §1) — every mock meeting, transcript, summary, project and name on screen is in English and looks like real work. No Swedish anywhere in the footage, Try a Sample included.
- `~/Projects/Personal/transcribe/docs/sprints/S47-no-terminal.md:88-89` — Try a Sample speaks the Mac's language (Swedish if the Mac is set to Swedish), so run Transcript in English for the capture (for example `open -a Transcript --args -AppleLanguages '(en)'`, or the app's language setting) and check the sample comes out in English.

## Read first

- `~/Projects/Personal/transcribe/README.md` (install, Try a Sample)
- `~/Projects/Personal/transcribe/mac/tools/make-test-audio.sh` (how voices are made with `say`)
- `~/Projects/Personal/transcribe/docs/sprints/S56-projects.md` (a project has its own folder)
- `~/Projects/Personal/transcribe/docs/DESIGN.md` (what each screen is meant to look like)
- `plans/2026-12-13-transcript-side-project/01-story-and-copy.md` (which media slots the page expects)

## Design — one message, then ask, then build

One message, numbered decisions, each naming the file it lands in:

1. Isolation and a lived-in library, inside the `Transcript Demo` copy only: 3–4 made-up but realistic projects (for example a fintech onboarding redesign, a usability study for a booking app, a design system rollout), each with its folder under `new: ~/Documents/transcript-footage/library/<project>/` and 2–4 transcripts with believable titles and dates, so the sidebar and library look like real use. Nothing lands in the owner's library. Say how you confirm the owner's library is not visible on screen (sidebar, search).
2. The audio (`new: ~/Documents/transcript-footage/audio/`): English scripts in the style of `make-test-audio.sh` (English `say` voices only), one per transcript in decision 1. The hero ones: a UX research interview (researcher and participant, about 2 minutes, with real-sounding quotes worth starring), a design critique or sprint planning with 3 voices (decisions and action items for the summary), and a client call that names people, companies and places, so Anonymize has something to replace. Write the lines; made-up names, companies and places that are not real, nothing that reads like a test ("lorem", "test 1").
3. The shot list (`new: ~/Documents/transcript-footage/SHOTS.md`): one row per shot — scene, light/dark, still or video, length, window size. Cover at least: Record, transcribing, the transcript with speakers, naming a speaker, the summary, Anonymize before/after, Try a Sample in onboarding.
4. Capture method: window-only captures with a transparent background (`screencapture -l<windowID> -o` for stills; a window-cropped recording for video), at 2x, the cursor visible in videos.

## Ask me

1. The project names, the scripts and the shot list.
2. Nothing else: install comes from the local build above (owner's autonomous mode, 2026-12-13).

Ask nothing else.

## Build

Generate the audio, set up the projects and transcribe every recording in English, then capture every shot. Use the system appearance switch for light and dark. If a step shows the owner's data, stop and delete that capture. Write each file as `NN-scene-light|dark.png|mov` in `~/Documents/transcript-footage/raw/` and build `new: ~/Documents/transcript-footage/contact-sheet.png` (all stills on one sheet). No change to the portfolio repo.

## Verify before you show me

```bash
ls ~/Documents/transcript-footage/raw | wc -l
```

Expected: at least the number of rows in `SHOTS.md`.

```bash
for f in ~/Documents/transcript-footage/raw/*.mov; do ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"; done
```

Expected: every duration within ±2 s of the length in `SHOTS.md`.

Look at every still yourself and confirm: no real name, file or folder of the owner's appears, and every word on screen (titles, transcript, summary, sidebar, onboarding) is English.

## Then stop

Show the contact sheet and a list of videos with their lengths. No commit, no push. Remove the made-up projects from Transcript only when I say so.
