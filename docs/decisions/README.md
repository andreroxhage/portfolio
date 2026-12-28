# Decisions

One file per decision about the design system or the repo setup. A decision file says what was chosen and why, so a later session does not undo it by accident.

## Format

File name: `<date>-<slug>.md`, for example `2026-12-13-radius-scale-lives-in-the-map.md`.

```markdown
# <Title>

Date: <YYYY-MM-DD> · Status: active

## Decided

## Why

## Rejected
```

Keep it to about 150 words. A list of cases may make it longer.

## Rules

- Never edit an earlier decision to change what it says. Write a new file and set the old one's status to `superseded by <file>`.
- Fixing a typo or a dead link is fine.
- Only this folder of `docs/` is tracked in git. The rest of `docs/` is local.

## Index

| Date       | Decision                                                                  |
| ---------- | ------------------------------------------------------------------------- |
| 2026-12-13 | [DESIGN.md is a names-only map](2026-12-13-design-md-is-a-names-only-map.md) |
| 2026-12-13 | [The showcase page is dev only](2026-12-13-showcase-page-is-dev-only.md)  |
| 2026-12-13 | [Raw values are baselined, then fixed](2026-12-13-raw-values-baselined-then-fixed.md) |
| 2026-12-13 | [Decisions live in docs/decisions](2026-12-13-decisions-live-in-docs-decisions.md) |
| 2026-12-13 | [The radius scale lives in the map](2026-12-13-radius-scale-lives-in-the-map.md) |
| 2026-12-13 | [The code wins where the map had drifted](2026-12-13-code-wins-where-the-map-drifted.md) |
| 2026-12-13 | [Raw values left after sprint 06](2026-12-13-raw-values-left-after-sprint-06.md) |
| 2026-12-13 | [Content pages are free ground](2026-12-13-content-pages-are-free-ground.md) |
| 2026-12-13 | [Named Tailwind radii are refused](2026-12-13-named-radii-are-refused.md) |
| 2026-12-13 | [Contrast and focus fixes, batch A](2026-12-13-contrast-and-focus-fixes-batch-a.md) |
| 2026-12-13 | [Surface, type and motion fixes, batch B](2026-12-13-surface-type-and-motion-fixes-batch-b.md) |
| 2026-12-13 | [Owner review: footer headings and the card shadow](2026-12-13-owner-review-footer-headings-and-card-shadow.md) |
| 2026-12-14 | [The experiment download header and route](2026-12-14-experiment-download-header.md) |
| 2026-12-14 | [Transcript showcase: the app's grille as the background](2026-12-14-transcript-showcase-backgrounds.md) (replaced) |
| 2026-12-15 | [The launch film: Remotion timeline, HTML UI, one Blender shot](2026-12-15-launch-film-pipeline.md) |
| 2026-12-17 | [The Transcript MCP figure keeps the film's colours](2026-12-17-transcript-mcp-figure-colours.md) |
| 2026-12-17 | [Transcript showcase: the launch film's plate behind the app](2026-12-17-transcript-showcase-film-plate.md) |
| 2026-12-19 | [The launch film plays without captions, poster frame 110](2026-12-19-launch-film-without-captions.md) |
| 2026-12-23 | [The Transcript landing page on its own subdomain](2026-12-23-transcript-landing-page.md) |
| 2026-12-27 | [Dark neutrals are graphite](2026-12-27-dark-neutrals-are-graphite.md) |
| 2026-12-27 | [The action green differs per theme](2026-12-27-action-green-per-theme.md) |
| 2026-12-28 | [The varv page: one film and three pictures](2026-12-28-varv-film-and-three-pictures.md) |
| 2026-12-28 | [The varv film is in the R2 bucket](2026-12-28-varv-film-in-the-bucket.md) |
| 2026-12-28 | [Varv and Transcript are projects](2026-12-28-varv-and-transcript-are-projects.md) |
| 2026-12-28 | [Film controls sit in the corner, over a film that never dims](2026-12-28-film-controls-in-the-corner.md) |
