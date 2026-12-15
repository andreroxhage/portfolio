# R6 · Launch video

**Goal:** a 30–45 s product video for the top of the page and for sharing, with fast zoom-ins on the real UI, in
Transcript's design language (warm, Instrument materials, not the reference's pastel palette).

References: TROOVY (kinetic type, mesh gradients, fast zooms) and rajsinghfirst / ElevenLabs MCP (dark, calm,
Hook → Integration → Demo → Outro, huge zooms on one control, typing in real time). The second is the closer match for
Transcript's tone. Frames from both are in `index` §Facts.

Approach (decision for `docs/decisions/`):

- **Recommended:** code-driven with Remotion (React video) from the real screen recordings and stills: kinetic type
  beats from the page's copy, zoom-ins with motion blur on the real window, one cursor, end card with "Download for Mac".
  UI text stays real and sharp. Remotion is a dev dependency in a separate folder, not in the site bundle.
- **HTML replicas for the close-ups (André, 2026-12-14):** rebuild a few parts of the UI in HTML/CSS (speaker
  pill and name field, the star, the Anonymize labels "Person A / Company B", the summary list, the progress %), so
  extreme zooms stay vector-sharp and every detail can animate (typing, a label swapping, a tick drawing in). Match
  the real app 1:1 against the raw shots; wide shots stay real footage.
- **Blender for 3D (André, 2026-12-14):** 3D shots in Transcript's Instrument language, e.g. the microphone and the
  turntable from the app turned into real objects, the Mac window floating in a lit scene. Rendered as clips or
  image sequences and cut into the Remotion timeline. Blender must be installed (`brew install --cask blender`, with
  André's yes).
- **Higgsfield, optional:** texture plates and short b-roll (paper, studio light, a turntable) only, never UI shots.
  Needs André's account and the Higgsfield connector; test one clip before relying on it.

Gate E: storyboard as an artifact, 8–12 frames with timing and type, in two directions (A: calm and dark like
the ElevenLabs cut, B: kinetic and warm like the TROOVY cut, both in Transcript's materials). André picks.
Script idea for the hook: "Some meetings can't leave the room." → record → named speakers → summary → Anonymize
→ "Everything stays on this Mac." → Download for Mac.
Gate F: rough cut (720p) with one question per open choice; then the final at 1080p and 4K master.

**Verify:** final MP4 under 8 MB at 1080p for the page; captions file; poster frame; reduced motion shows the poster.

## Changed during execution

- 2026-12-15: the approach above is replaced by `plans/2026-12-15-launch-film/spec.md` (grill rounds 1 and 2, André: "yes to all"). The UI is rebuilt in HTML, not filmed; Blender makes one opening shot; no end card or CTA. Decision: `docs/decisions/2026-12-15-launch-film-pipeline.md`. The Verify list above still holds.
