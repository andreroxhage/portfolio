# R3 · Background treatments board

**Goal:** André compares clearly different treatments for the cards behind the app screenshots and picks one.

Inputs: raw window shots `~/Documents/transcript-footage/raw/` (09 transcript, 12 summary, 14 anonymize-after as the
test set), current compose script `~/Documents/transcript-footage/compose/compose.sh`, `DESIGN.md`, the decision
`docs/decisions/2026-12-14-transcript-showcase-backgrounds.md`.

Five directions, each in light and dark, on the same three shots:
1. **Current warm clay** (baseline): cream to clay, glow, fine grain.
2. **Photographic plates** (Bits reference): silk, dune or leaf-shadow photo behind a glassy floating UI card cut from
   the real screenshot. Plates from a free-licence source (Unsplash) or generated (Higgsfield, if André adds it).
3. **Grainy gradient** (ElevenLabs reference): soft blurred colour fields with heavy film grain, small floating UI chips
   (a speaker pill, a "Starred" tag, a waveform) pulled from the real app.
4. **Mesh gradient, kinetic** (TROOVY reference): pastel mesh with a large crop and a zoom on one detail.
5. **Transcript's own Instrument**: the app's turntable and lacquer materials as the backdrop, dark and tactile.

Gate C:
- Publish one Claude design artifact with an overview and one board per direction. Each board shows the three shots
  at page size (1440 layout) in light and dark, with a note on the build cost.
- Recommend one direction and ask André to pick. After the pick, run one round of 2–3 variants of the chosen
  direction, and ask again.

**Verify:** every board image is made from the real shots; no text in the UI is redrawn. The board link works.
**Stop:** after the round-2 pick. Write the pick into `docs/decisions/` (update the backgrounds decision).

## Changed during execution

- 2026-12-14, after round 2 (photo plates): André approved the six Unsplash photos; four were saved (silk and dunes, light and dark), leaf stayed a stand-in.
- 2026-12-14, after round 2: "lets iterate on the kinetic mesh and the instrument versions. I do like the idea of included the microphone its sound waves effect as we animate it in th eplatform as well but maybe in combination with the background. Iterate". Round 3 combined the mesh or Instrument with the mic and its waves.
- 2026-12-14, after round 3: "I didnt mean combining htem. rethink and use a taste skill in a new session /design-taste-frontend as well as the inspuratino links i gave before". Asked what he meant, he chose "Waves ARE the background". Round 4 made four directions where one of the app's sound drawings is the backdrop.
- 2026-12-14, round 4 pick, in a comment on Grille: "lets use this background and now work on the product video." Decision updated: `docs/decisions/2026-12-14-transcript-showcase-backgrounds.md`. The same comment starts R6: a 3D film that opens on a single grille hole, pulls back to a grid that makes a sound wave, and turns into the app's microphone.
- The board ran four rounds instead of two, so Gate C stopped at the round-4 pick.
- 2026-12-14, two more comments on the Grille board: "too much content at once and why no padding?" and "I dont like that we use the exact cropped screens of the product instead reuse the desim system and only inlcude enough UI to explain functionality and ourpose. all nitty gritty detials such as icons or time stamps etc are not needed." The decision now asks for one focus per shot, a clear margin, and UI rebuilt from the app's design system instead of crops.
- 2026-12-15, coral pick for the launch film (Quiet room v2), relayed by the conductor: "coral A". The kickoff colour is the app's own coral, #F48A6E, the colour of its microphone waves and the Record button. Quiet room v2 and the Blender test frame use it.
