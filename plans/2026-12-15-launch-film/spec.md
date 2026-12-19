# Spec · Transcript launch film ("Quiet room v2")

Date: 2026-12-15 · Status: approved (grill rounds 1 and 2: "yes to all") · Replaces the approach part of
`plans/2026-12-14-transcript-review-round/R6-launch-video.md`. R6's Verify list still holds.

Storyboard (the film's script): the "Quiet room v2 · final storyboard" board in the R3 design artifact,
https://claude.ai/artifact/C8o9Gg5xwj99qskU9KsrZQ. Frame stills and the generator that drew them:
`~/Documents/transcript-footage/compose/r3-board/quiet-room-v2/` (`q1.mjs`, `final/`, `final/final.json`).

## Problem

The Transcript page needs a short film for its top and for sharing. It has to show what the app does
(record, transcribe, name the speakers, anonymize, summarise, all on the Mac) in the app's own materials, without
screenshots of the real app and without André's own recordings. The storyboard is settled; the film does not exist yet.

## Solution

A 30 s seamless loop, 16:9, cut to a 120 BPM beat grid. Remotion holds the timeline. The UI beats are the storyboard's
HTML scenes, animated in code. The opening camera move (frames 1–6: one dot → grille → display → whole app) is one 3D
shot from Blender and is cut into the timeline as a clip. A base pulse and a tick are made in code until André picks a
track. Output: 1080p MP4 for the page (under 8 MB), a 4K master, a captions file and a poster.

## Glossary

| Term          | Meaning                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Grille        | The app's microphone grille: rows of round holes curving round a cylinder, black anodised. The film's only material.         |
| Hole          | One hole of the grille. Lit = light shows through it.                                                                        |
| Display       | The black recording screen of the app. It is made of the grille.                                                             |
| Voice colours | Coral #F48A6E = you (and the pace). Call blue #9DB6EC = the other side of the call.                                          |
| Kickoff       | Frame 4: Record is hit at 0:06, coral arrives and the cut speeds up.                                                         |
| Rise          | Kickoff light: holes light from the bottom up, each with its own small random delay (analog), then all shut off on the beat. |
| Talking wave  | While someone talks only a masked wave at the bottom of the grille is lit, as in the app.                                    |
| Tick          | Each new second of the recording timer lands on a beat. The timer counts from the Record hit (00:01 at 0:07.5).              |
| Beat          | 0.5 s (120 BPM). Every frame lasts a whole number of beats.                                                                  |
| Card          | A 1 s chapter word (Transcripts, Speakers, Summaries) lit in the grille's own holes.                                         |
| Hard cut      | A cut with no transition, on a beat.                                                                                         |
| Loop seam     | Frame 15 dives into one hole; frame 1 starts in one hole. The last frame must match the first.                               |
| Animatic      | The images-only version: the 15 stills cut on the beat grid with the base and the tick.                                      |

## The film

| #   | Time   | Beats | Frame                                                                         | Pace    | Made in                    |
| --- | ------ | ----- | ----------------------------------------------------------------------------- | ------- | -------------------------- |
| 1   | 0:00   | 4     | One dot: one hole very close, blinks once in blue                             | Calm    | Blender                    |
| 2   | 0:02   | 4     | Hook: zoom out to the unlit grille, "Some meetings can't leave the room."     | Calm    | Blender + type in Remotion |
| 3   | 0:04   | 4     | A voice starts: middle rows light blue                                        | Calm    | Blender                    |
| 4   | 0:06   | 3     | Kickoff: pull back, the grille is the display, coral rise, all off            | Kickoff | Blender                    |
| 5   | 0:07.5 | 3     | It listens: talking wave, timer 00:01                                         | Fast    | Blender                    |
| 6   | 0:09   | 4     | The whole app: microphone, app, both voices, timer 00:03                      | Fast    | Blender                    |
| 7   | 0:11   | 2     | Card: Transcripts (coral)                                                     | Fast    | Remotion                   |
| 8   | 0:12   | 6     | Words arrive, a caret leads (weekly check-in)                                 | Fast    | Remotion                   |
| 9   | 0:15   | 2     | Card: Speakers (blue)                                                         | Fast    | Remotion                   |
| 10  | 0:16   | 4     | Who said what: labels become Lena, Marcus                                     | Fast    | Remotion                   |
| 11  | 0:18   | 5     | Anonymize: Person A / B, Company B                                            | Fast    | Remotion                   |
| 12  | 0:20.5 | 2     | Card: Summaries (coral)                                                       | Fast    | Remotion                   |
| 13  | 0:21.5 | 7     | Summary: three phrases light and become three lines                           | Slowing | Remotion                   |
| 14  | 0:25   | 6     | "Some meetings can't leave the room." dim, "Transcribe with local AI models." | Calm    | Remotion                   |
| 15  | 0:28   | 4     | Back to quiet: dark row by row, dive into one hole                            | Calm    | Blender (frame 1 reversed) |

Total 60 beats = 30 s. 30 fps, so one beat = 15 frames and the film is 900 frames.

## User stories

1. As a visitor on the Transcript page, I see in 30 s what the app does, without sound and without reading a paragraph.
2. As a visitor, the film loops with no visible seam, so it can sit at the top of the page.
3. As a visitor with reduced motion on, I see the poster (frame 2) and no motion.
4. As a visitor using a screen reader or with sound off, the captions file gives me the on-screen lines.
5. As André, I can see the cut early as an animatic, then as a 720p rough cut, before anything is final.
6. As André, I can swap the placeholder base and tick for a real track, and the cuts still land on the beats.
7. As André, I can change one frame (copy, colour, timing) in one place and re-render.
8. As someone sharing the film, I can use a 1080p MP4 under 8 MB, and a 4K master exists.

## Implementation decisions

- **Folder:** `~/Documents/transcript-footage/film/`, its own local git repo, outside the portfolio repo. Sub-sessions
  commit there. Nothing of the film goes in the portfolio repo until the MP4 goes to the R2 bucket (R7).
- **Remotion** (`film/remotion/`): one composition, 1920 × 1080, 30 fps, 900 frames; a 4K render of the same composition.
  The timeline is one data table (the frame table above), and every scene gets its start and length from it.
- **Scenes reuse the storyboard generator.** The helpers in `q1.mjs` (grille, `lightBy`, `rise`, `talk`, display,
  cards, transcript rows, summary) move into a module that returns HTML for a given time `t`. Scenes render that HTML;
  animation is the parameters changing with the frame. No new look: the stills on the board are the reference.
- **Blender** (`film/blender/`): one shot for frames 1–6 (11 s, 330 frames) and the reverse dive for frame 15. Base it on
  `compose/r3-board/blender-test/scene.py`. The grille and display get their light from texture sequences rendered from
  the same scene module; until those exist, use the stills. The background is the CSS mock's: fine, dim, blue, soft with
  depth of field. No disc (André removed it from the storyboard). EEVEE; renders go to `film/renders/`, not git.
- **Animatic first:** the 15 stills on the timeline with hard cuts, plus the base and tick. That is the 720p rough cut
  for Gate F.
- **Audio:** a base pulse (low, from the kickoff on) and a tick on each new timer second, generated in code. No downloads.
- **Captions:** a WebVTT file with the on-screen lines and their times. **Poster:** frame 2.
- **Encode:** H.264 with ffmpeg, `+faststart`; check size and duration.
- **Data:** made-up English only (Lena, Marcus, Northwind). Never André's library or recordings. No green.

## Testing decisions

Test behaviour, not pixels, where a test is possible:

- Timeline: lengths sum to 900 frames, each a whole number of beats (multiple of 15), no gaps or overlaps.
- Timer: the displayed value at a given frame equals whole seconds since the Record hit (frame 180).
- Scene module: `rise`, `talk`, cards and rows are deterministic (same input, same HTML) and `rise(0)` lights nothing.
- Loop seam: the last rendered frame and the first differ by less than a small threshold (ffmpeg or image diff).
- Encode: 1080p file under 8 MB, duration 30.0 s ± 1 frame; captions parse as WebVTT.
- Visual checks are stills at set frames (`npx remotion still`), compared by eye with the board stills.

Use `node:test` (or Remotion's own setup) with no extra framework unless the scaffold brings one.

## Sub-sessions

1. **Timeline and animatic:** scaffold `film/` and Remotion, the timeline table and its tests, the animatic from the
   stills, then the scene module and the animated Remotion scenes (frames 2 type, 7–14). Renders a 720p rough cut.
2. **Blender shot** (in parallel with 1): frames 1–6 as one camera move and the frame-15 dive, 1080p PNG sequence.
3. **Sound, captions, poster, encode** (after 1 and 2): base and tick, VTT, poster, the 1080p and 4K encodes, the checks.

Each session uses `tdd` where a test is possible, runs `code-review` on its diff, and commits in `film/`.

## Out of scope

- Embedding the film in the page, R2 upload and `PageVideo` changes (R7).
- Square and vertical cuts.
- A licensed music track (André picks one later).
- A call to action or "Download for Mac" end card (André: "no need for a cta").

## Further notes

- Gate F: André reviews the animatic and the 720p rough cut on the board before the 1080p and 4K renders.
- An images-only version later (André, round 1, Q5) is the animatic above, kept as its own render.
- Remotion's licence is free for individuals; check it still is before relying on it.

## Changed during execution

- 2026-12-17, André: "no caption in the video". The captions file is gone (`83c65ac`) and the poster is frame 110 (`6be040b`). Stories 3 and 4 and the Captions line above no longer hold. See `docs/decisions/2026-12-19-launch-film-without-captions.md`.
