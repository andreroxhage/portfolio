# The varv film is in the R2 bucket

Date: 2026-12-28 · Status: active

## Decided

- The varv film streams from the R2 bucket, like the other videos. Its row in `project_videos` is `varv-film`, its file `varv-film-1080p.mp4`.
- `FilmPlayer` takes only a `videoIdentifier`. It no longer plays a file from `public/`.
- The poster and the three pictures stay in `public/resource/projects/varv/`.
- The preview on the home page plays the same film, like the Transcript card. `experiments.ts` names the film once, for the card and the page. The old phone clip `varv` is still in the bucket, but nothing uses it.
- The site's R2 key could not upload the film. New films go in through the Cloudflare dashboard, then get a row in `project_videos`.

## Why

The owner: "add the video to the cloudflare bucket instead as the others". Both films in `FilmPlayer` now come from one place, and the repo has no 6.7 MB file for it.

## Rejected

- Keeping it in `public/`: `FilmPlayer` then needs two kinds of source, for one film.
