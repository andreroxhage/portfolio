# Transcript showcase: the app's grille as the background

Date: 2026-12-14 · Status: active (replaces the warm clay cards of the first version)

## Decided

- The cards behind the Transcript app shots use the app's own microphone grille as the surface: the grille's holes curve round the cylinder, and the rows a voice lights glow in the app's call blue, from the middle out. Nothing is pasted on top: no microphone cut-out and no separate wave.
- The grille is a port of `Grille` in TranscribeKit (`Drawings.swift`), so it moves the way the app does: loudness runs up and down the rows from the middle. Under reduced motion it is one still frame.
- Light theme: brushed metal. Dark theme: black anodised metal. Inks are graphite and stone plus the call blue. No green (green means clickable) and no coral (coral is the app's record colour and stays inside the window).
- Every image sits on a background, and the composition changes per shot, but each shot has one focus and a clear margin on all sides: a window high with the lit rows under it, or one panel alone. No window runs off the edges, and no shot shows a whole window full of content. There is also a 1600 × 800 full-screen card.
- The owner on the Grille summary card, with the window off the right and bottom edges: "too much content at once and why no padding?"
- The UI on the cards is rebuilt from the app's own design system (its inks, SF type, speaker pills), not cropped from the captures. Each shot shows only enough UI to explain one function and its purpose; icons, timestamps, sidebars and other detail are left out. This replaces the earlier rule of real crops only.
- The owner on the Grille summary card: "I dont like that we use the exact cropped screens of the product instead reuse the desim system and only inlcude enough UI to explain functionality and ourpose. all nitty gritty detials such as icons or time stamps etc are not needed."
- The generator lives outside the repo with the raw footage: `~/Documents/transcript-footage/compose/r3-board/` (`v4.mjs`, `gen4.mjs`). Whether the page bakes the grille into the media or draws it live is settled in R4 of the review round.
- `PageVideo` stays in `src/app/components/PageVideo.tsx`.

## Why

The owner picked it on the round-4 board: "lets use this background", and "I really like the background of this and it looks very realistic and cool." It is the most Transcript of the options: the grille is the app's hero material, and the lit rows are how the app already shows a voice, so the page and the app read as one product. It holds in light and dark. Content pages are free ground (`2026-12-13-content-pages-are-free-ground.md`), so a page-specific background does not need new shared tokens.

## Rejected

- Warm clay cards (the first version): calm, but nothing in them is about sound or the app.
- Photographic plates, grainy gradient, kinetic mesh (round 2): borrowed looks, not the app's own.
- Instrument or mesh with the microphone and its waves pasted on top (round 3): the owner did not want the two combined.
- Level meter, voice light, photo in the halftone (round 4): the meter reads as a chart, the voice light says little on its own, and the photos bring warm tones onto the page.
- A CSS gradient behind plain captures: needs colour literals or new tokens for one page.
- Exact crops of the captures: they show too much at once and carry detail (icons, timestamps) that does not tell the story.
