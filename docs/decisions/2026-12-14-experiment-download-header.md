# The experiment download header and route

Date: 2026-12-14 · Status: active

## Decided

- An experiment with a `download` field (`label`, `note`) in `src/app/data/experiments.ts` shows a primary `DownloadLink` on a row under the title, the GitHub link next to it, and the requirements note under both. Without the field, the header is as before: GitHub on the title row.
- The button links to `/api/download/<slug>`. The route reads `repoUrl`, asks GitHub for the latest release, and answers 302 to its first `.zip` asset. The lookup is cached for 1 hour, with no token. On any failure it answers 302 to `<repo>/releases/latest`. A slug without `download` gets 404.
- Phones see the same button and label. "for Mac" in the label and the note say who it is for.
- The end-of-page `RepoCallout` and the "Open Anyway" step stay as they are.

## Why

Asset names carry the version (`Transcript-1.0.0.zip`), so GitHub's fixed `releases/latest/download/<name>` URL cannot follow new releases. The route does, with no site change per release. A new row keeps the title row of the other experiment pages unchanged.

## Rejected

- A hard-coded zip URL: breaks at the next release.
- Linking to the release page: the owner wants the button to download.
- Hiding or relabelling the button on phones: hides a fact the note already states.
- The `Button` primitive: no page uses it; the button is styled like `RepoCallout`'s.
