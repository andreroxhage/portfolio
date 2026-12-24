# Transcript landing page: the plan

Status: built, and going live on `transcript.andreroxhage.com`. What was decided and why: `docs/decisions/2026-12-23-transcript-landing-page.md`. How the light works: the comments at the top of the files in `src/app/transcript/light/`.

## Steps

1. Design rounds on canvas. André picked "Follow the light".
2. One page with plain scenes, then the sections side by side, then a pass that joins them.
3. Three review rounds on the finished page: film and light, app parts, titles and details.
4. Code review, merge to `main`, the domain in Vercel, a check of both host names.

## Rules that hold after launch

- Every claim on the page comes from the app's README or release notes.
- "No upload" always comes with the exception for online AI apps.
- Every rule in `next.config.mjs` for this page matches only the Transcript host.
- `film-start.webp` is the exact frame the film starts on. Make a new one if the film or its start changes.

## Later

- The redirects on the Transcript host are temporary (`permanent: false`). Make them permanent when the domain has worked for a while.
- Test in Safari and on a real iPhone.
