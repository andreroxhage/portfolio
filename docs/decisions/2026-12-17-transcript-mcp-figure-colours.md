# The Transcript MCP figure keeps the film's colours

Date: 2026-12-17 · Status: active

## Decided

The planned agent access (MCP) figure on the Transcript page uses the launch film's own palette: grey plates, call blue and coral, always in the film's dark look, on light and dark pages (André, 2026-12-17: "lets only use the dark mode ones"). Its CSS, `src/app/work/experiment/[slug]/content/transcript-mcp-path.css`, holds these as raw values. Its radii are in `em` and scale with the drawing. It is an allowed exception in `.claude/rules/tokens.md`. André chose this on 2026-12-17.

## Why

The figure is a still from the film, drawn in HTML so its text reads, reflows at 390 and stays dark like the film. Its colours carry meaning in the film: blue is the call to the agent, coral marks what Anonymize replaced, and green means clickable. Site tokens would change that meaning. This is the same reason the stills keep their baked colours.

## Rejected

- New `--transcript-*` tokens in `globals.css`: tokens for one page.
- The film's renders as images: the text would not be real and would not reflow.
