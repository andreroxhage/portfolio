# Content pages are free ground

Date: 2026-12-13 · Status: active

## Decided

Project, experiment and writing pages (`src/app/work/**/content/`) may invent new layouts, visuals and interactions. A piece used on one page stays with that page and is not listed in `DESIGN.md`. It becomes a shared component, with a map entry, when a second page uses it. Colour, radius, squircle and reduced motion stay strict on every page.

## Why

The site has few shared components, and each project page is a place to try a new way of showing work. "Find before you build" applied to every file would make a session refuse to invent. Colour and radius are what make the pages read as one site, so those stay strict and lint checks them.

## Rejected

- The same strictness everywhere: it would freeze how projects are shown.
- No rules on content pages: colours and radii would drift page by page.
