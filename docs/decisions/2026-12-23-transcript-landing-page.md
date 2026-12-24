# The Transcript landing page on its own subdomain

Date: 2026-12-23 · Status: active

## Decided

- **Job:** `transcript.andreroxhage.com` is where people get the app. The portfolio page tells how it was made.
- **First line:** "Turn meetings into transcripts, privately on your Mac." The line under it says what the app does.
- **Search:** both pages are indexed, each with its own canonical URL and its own text. They link to each other.
- **Code:** this repo, served by host name.
- **Look:** a pitch black speaker plate the whole way down, for light and dark systems. The metal only shows near a lit hole. Mostly warm white.
- **Light:** one light runs through the whole page. It starts in the film, splits in two voices, draws the project folders and a Mac, turns into lines that lose their names, and ends as one large download arrow. The film and the arrow play once; the rest follows the scroll.
- **Strength of the light (24 Dec):** it swells and dims on the way down, nearly out before the folders and strongest at the arrow. One curve, `src/app/transcript/light/level.ts`, driven by the scroll only. Text answers to it: titles reach 98% lightness as the light passes.
- **Film (24 Dec):** the launch film itself plays in the first screen, once and without sound, then rests on its first picture. No border: it fades into the plate, and the plate is as bright as the film. It starts at 6.3 seconds, because the seconds before it show the page's own headline. Full screen plays all of it, with sound. With reduced motion or data saver it waits for Play. The files are in this repo, so the page needs no video database.
- **App pictures:** no full screenshots. Only the part being explained, in the app's real look and close to its real size (text about 15 px), with made-up names.
- **Parts and light (24 Dec):** a part of the app is a smooth face in the plate's own metal, not a card on top of it. Whole holes stop 1.25 steps from it, it lies on the hole grid, and its edge is lit by the holes right outside it (`light/plate.ts`). In each section either the drawing or the part leads, never both.
- **Titles in the light (24 Dec):** the letters are cut from the same metal. `light/letters.ts` makes a picture of them, the plate lights their faces and edges from the holes nearby, and the page's own text adds to that with a blend mode. The shade behind text has the shape of its lines and fades out softly: no box, and the holes go on under it.
- **Details that arrive (24 Dec):** speaker names are typed over "Speaker 1", words light up as they are said, and in the anonymized page a bar covers each name and opens to its label. All of it follows the scroll.
- **The Mac (24 Dec):** no part of the app on its screen. The light draws the transcripts there as files, in the same paper as in the folders.
- **Colours:** the app's own palette in its own CSS: shared classes start with `tl-`, the values are set on `.tl`, and each section has a CSS module. The site's tokens and components would make it look like the portfolio.
- **Icons:** drawn in the code to match the app's own. No icon library here.
- **Canvas:** it moves with the page. A fixed one is drawn a frame late, and the light slides against the text.
- **Titles:** Special Gothic, slightly wide, self-hosted with its open licence in `src/app/transcript/fonts/`. André found the system font "a bit boring" for titles. Text and app parts keep the system font, since the parts show a Mac app.
- **Scenes:** one file per section behind one interface, `src/app/transcript/light/types.ts`, so the sections can be built apart.
- **Open Anyway:** no install steps. A click on Download shows one line with a "How to open it" link, and one question says why macOS warns.
- **Privacy text:** "no upload" always comes with the exception for online AI apps.
- **Ludwig Cederberg:** credited as on the portfolio page: helped by testing the app and trying out an iPhone version.
- **Counting:** no analytics script. GitHub's download count per version is enough.

## Why

André asked for "more like a one pager download" and a "more classic product landing page instead of portfolio display". After six drawn rounds André picked "Follow the light", with the folders, the Mac and the arrow drawn in the holes. The light only shows on a dark plate, so the page does not follow the system theme. The film, clips and download route already work in this repo.

For the film and the light, André asked for "the actual video in the hero", a light whose "lightness and dim should vary as we move", and text at "98% brightness" that feels "lighter at times".

## Rejected

- One large bordered card over the dots in every section, and "Show Library in Finder" floating on the Mac. File names as text on the Mac's screen, one small key at its foot, an empty lit screen and rows of dots were tried too: files as paper say it best.
- Other title fonts, tried on the page: Encode Sans, Archivo, Familjen Grotesk, Zalando Sans and Newsreader.
- A dark rectangle behind each title and text. André: its contrast with the background was too hard.
- Leading with the function or with AI apps; the portfolio's cream and green; a grey plate that follows the system theme.
- One page as canonical for both: the other would lose its search hits.
- A separate project: two copies of the media and the download route.
- The headline as lights, large voice waves near the machine or the film (small ones stay above "See who said what"), a wide pointer glow, and a large "Person A" in light: too much. The page should feel cinematic.
- Other scroll patterns, and the versions "One sentence" and "Close-ups".
- "Made by André Roxhage and Ludwig Cederberg", which the app's README says. The two differ on purpose for now.
- Visit statistics.
