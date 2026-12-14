# Transcript, review round before launch (2026-12-14)

Follows `plans/2026-12-13-transcript-side-project/` (units 01–06, all on `feat/transcript-page` at `632fcc7`, not launched).
Owner asked on 2026-12-14 for a new round **with review checkpoints**: show options, ask, iterate on the answer.
This round replaces the autonomous mode of the first round: every gate below stops for André.

## Goal

The Transcript page and home card look finished at retina size, open with motion, carry the right tags, and get a
short launch video in Transcript's own design language. André's Mac runs the newest Transcript release.

## What André asked for (2026-12-14, his words, shortened)

- Replace the low-res images.
- The video is the first item in the Transcript gallery.
- The Transcript video plays in the project preview on the home page (About).
- "Interaction Design" and "System Design" may be the wrong tags: compare with the other projects, propose better.
- Explore a few treatments for the screenshot backgrounds to compare. References: the Bits site (glassy UI cards on
  photographic silk, dune and leaf-shadow plates) and "ElevenLabs UI elements and gradients that are grainy".
- Look into Higgsfield for a modern product video with zoom-ins. Motion reference: x.com/TROOVY/status/2130311295945650247.
  Keep Transcript's own design language. Second reference (added mid-planning): x.com/rajsinghfirst/status/2099047782841798790.
- Install the newest version on the Mac and uninstall the old ones.

## Facts found before planning

- **Low res:** the page media are 1920×1200 (`public/resource/projects/transcript/`), with the window about 1600 px
  wide. The raw window shots are 2560×1520 (`~/Documents/transcript-footage/raw/`). On a 2x screen a wide section
  needs about 2400–2900 px.
- **Home preview:** the hover panel (`src/app/components/projectHoverEffect/ProjectsGrid.tsx:109-130`) plays a
  video only through `useVideo(id)` → `/api/videos` (Neon row + R2 file). Transcript has neither, so its hover
  shows no panel today.
- **Tags in use** (`src/app/data/projects.ts`, `experiments.ts`): always [discipline, domain]. Disciplines: Design
  Engineering, System Design, UX Research, Interaction Design, iOS Engineering. Domains: SaaS, Investigative AI,
  Clinical AI, Spatial UX, Health Tech, Automation, Agentic AI, Consumer Product, Productivity Tools.
- **Motion reference** (53 s, 1080p): kinetic type beats on mesh gradients, UI cards rebuilt clean and large,
  fast zoom-ins with motion blur, one cursor, product name end card. The post says it was made with Claude, so it
  is code-driven, not AI-generated video.
- **Second motion reference** (x.com/rajsinghfirst/status/2099047782841798790, a breakdown of the ElevenLabs MCP
  launch video, 46 s): dark, quiet and minimal. Structure Hook → Integration → Demo → Outro. The UI is rebuilt clean
  and big. It uses huge zooms on one control (a "Browse connectors" button, a prompt being typed), typing in real
  time, a few soft colour orbs, and a name card at the end. This is closer to Transcript's calm tone than the
  first reference.
- **Higgsfield:** AI video models (Kling, Seedance, Wan) with camera moves, MCP server at `https://mcp.higgsfield.ai/mcp`,
  paid credit plans ($19–129/mo; free tier is limited). Not verified: whether it keeps real UI text sharp.
  AI image-to-video tends to redraw small text, so UI shots stay real; Higgsfield fits texture plates and b-roll.
- **Installed copies** (checked 2026-12-14):
  - `~/Applications/Transcript.app`: `com.andreroxhage.transcript`, version 0.1 (12 Dec). André's daily app.
  - `/Users/Shared/Transcript-test/Transcript/Transcript.app`: same bundle id, 1.0.0 (13 Dec). A test copy.
  - `~/Applications/Transcript Demo/Transcript.app`: `.demo.run`, 1.0.0. Footage copy from unit 02. Needed again in R3–R6.
  - Newest release: v1.0.0, `Transcript-1.0.0.zip`, 9.6 MB, published 2026-12-13.

## Units and review checkpoints

| #  | Unit | Skill / model | Depends on | Checkpoint (stops for André) |
|----|------|---------------|------------|------------------------------|
| R1 | Install newest Transcript on the Mac | conductor or `andre-run-backend`, Opus 5.5 medium | — | **A:** approve download and the list of copies to Trash |
| R2 | Tags | conductor, now | — | **B:** pick tags from options |
| R3 | Background treatments board | `andre-run-ui`, Opus 5.5 high | — | **C:** compare 5 treatments, pick; one more round on the pick |
| R4 | Retina media, video first | `andre-run-ui`, Opus 5.5 high | R3 | **D:** before/after at page size |
| R5 | Home preview video | `andre-run-ui`, Opus 5.5 medium | R4 (uses its first clip) | in D |
| R6 | Launch video | `andre-run-ui`, Opus 5.5 high | R3 | **E:** storyboard, **F:** rough cut |
| R7 | Assemble and launch | `andre-run-ui`, Opus 5.5 medium | R4, R5, R6 | **G:** preview, then "launch" |

R1 and R2 run now. R3 starts now. R6's storyboard can start as soon as C is picked, in parallel with R4.

## Rules for this round

- Each gate: a published artifact or screenshots at page size, light and dark, 2–5 clearly different options, one
  recommendation, one question. André's answer goes, dated and in his words, into the unit's "Changed during execution".
- All units merge into `feat/transcript-page`. Only R7 pushes to `main`, after André says "launch".
- Made-up English data only (unit 02's demo projects). Never André's library or recordings.
- `docs/decisions/` gets a file for the chosen background treatment and for the video approach.

## Changed during execution

- 2026-12-14, André's answers to the first gates:
  - Gate A (install): "Yes, keep Demo for now". R1 done by the conductor the same day: v1.0.0 (build 202612131254)
    is installed at `~/Applications/Transcript.app`, byte-identical to the release, and the signature verifies. The
    0.1 app and `/Users/Shared/Transcript-test/` are in the Trash. `~/Library/Application Support/Transcript/` was
    not touched. The Demo copy stays until R7.
  - Gate B (tags): "Design Engineering · On-device AI". Set in `src/app/data/experiments.ts`.
  - Higgsfield: "Code video, Higgsfield for plates". R6 uses Remotion over real footage. Higgsfield makes only
    texture plates and b-roll, once André adds its connector and a plan.
  - Home video: "Upload to R2 + Neon". R5 uploads the clip to the R2 bucket and adds a Neon row, the same path as the
    other projects. It shows André the exact row and object key before it writes.
