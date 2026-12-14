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
